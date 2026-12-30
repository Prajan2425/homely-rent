"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { homelyApi } from "@/redux/api/homelyApi";
import { SaveButton, ContactOwner } from "./more";
import { setFilters, resetFilters, toQuery } from "@/redux/slices/filterSlice";

const field = "w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest";
const button = "px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label disabled:opacity-60";
const price = (n) => `Rs. ${n.toLocaleString("en-IN")}/month`;
const errorText = (e) => e?.data?.errors?.[0]?.message || e?.data?.message || "Could not reach the server. Is the backend running?";
const form = (e) => (e.preventDefault(), Object.fromEntries(new FormData(e.currentTarget)));

export function Search() {
  const dispatch = useDispatch();
  const router = useRouter();
  const filters = useSelector((s) => s.filters);
  const submit = (e) => {
    dispatch(setFilters(form(e)));
    router.push("/rooms");
  };
  return (
    <form onSubmit={submit} className="w-full grid gap-3 md:grid-cols-4 p-3 rounded-md bg-light-surface-container-lowest text-light-on-surface shadow-lg">
      <input name="location" aria-label="City or area" placeholder="City: Kathmandu, Pokhara..." defaultValue={filters.location} className={field} />
      <select name="type" aria-label="Property type" defaultValue={filters.type} className={field}>
        <option value="">Any type</option>
        {["ROOM", "FLAT", "HOUSE", "STUDIO"].map((t) => <option key={t} value={t}>{t[0] + t.slice(1).toLowerCase()}</option>)}
      </select>
      <input name="max" type="number" min="0" step="1000" aria-label="Maximum rent" placeholder="Max Rs. 35,000" defaultValue={filters.max} className={field} />
      <button className={button}>Search</button>
    </form>
  );
}

export function Listings({ all }) {
  const dispatch = useDispatch();
  const filters = useSelector((s) => s.filters);
  const { data, error, isLoading } = homelyApi.useSearchPropertiesQuery(all ? toQuery(filters) : { limit: 4 });
  if (isLoading) return <p className="col-span-full">Loading listings…</p>;
  if (error) return <p role="alert" className="col-span-full">{errorText(error)}</p>;
  if (!data.items.length)
    return (
      <p className="col-span-full">
        No listings match yet. <button className="underline" onClick={() => dispatch(resetFilters())}>Clear filters</button>
      </p>
    );
  return data.items.map((p) => (
    <Link key={p._id} href={`/rooms/${p._id}`} className="flex flex-col rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
      <div className="aspect-[4/3] bg-light-surface-container-low">
        {p.imageUrls[0] && <img src={p.imageUrls[0]} alt={p.title} className="w-full h-full object-cover" />}
      </div>
      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-headline text-title-lg">{p.title}</h3>
        <p className="text-body-md text-light-on-surface-variant">{p.area}, {p.city}</p>
        <p className="font-mono text-light-primary">{price(p.rent)}</p>
      </div>
    </Link>
  ));
}

export function Detail({ id }) {
  const { data: p, error } = homelyApi.useGetPropertyQuery(id);
  const [book, state] = homelyApi.useCreateBookingMutation();
  if (error) return <p role="alert">{errorText(error)}</p>;
  if (!p) return <p>Loading…</p>;
  const submit = (e) => {
    const { date, months } = form(e);
    book({ type: "PROPERTY", propertyId: id, date, durationMonths: Number(months) });
  };
  return (
    <article className="flex flex-col gap-4">
      {p.imageUrls[0] && <img src={p.imageUrls[0]} alt={p.title} className="w-full max-h-96 object-cover rounded-md" />}
      <h1 className="font-headline text-headline-sm">{p.title}</h1>
      <p>{p.area}, {p.city}</p>
      <p className="font-mono text-light-primary">{price(p.rent)}</p>
      <p>{p.description}</p>
      <div className="flex gap-3"><SaveButton id={id} />{p.owner && <ContactOwner ownerId={p.owner._id || p.owner} />}</div>
      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-3">
        <label>Move-in date<input name="date" type="date" required className={field} /></label>
        <label>Months<input name="months" type="number" min={p.minStayMonths} defaultValue={p.minStayMonths} required className={field} /></label>
        <button disabled={state.isLoading} className={`${button} self-end`}>Send booking request</button>
      </form>
      <p role="status">
        {state.isSuccess && "Request sent. You can pay after the owner accepts."}
        {state.error && (state.error.status === 401 ? <Link href="/login" className="underline">Log in to book</Link> : errorText(state.error))}
      </p>
    </article>
  );
}

export function AuthForm({ signup }) {
  const router = useRouter();
  const [login, l] = homelyApi.useLoginMutation();
  const [register, r] = homelyApi.useRegisterMutation();
  const [role, setRole] = useState("TENANT");
  const state = signup ? r : l;
  const submit = async (e) => {
    const body = form(e);
    const result = await (signup ? register({ ...body, role }) : login(body));
    if (!result.error) router.push("/");
  };
  const input = (name, label, type = "text") => (
    <label>{label}<input name={name} type={type} required className={field} /></label>
  );
  return (
    <form onSubmit={submit} className="w-full max-w-md mx-auto flex flex-col gap-3">
      <h1 className="font-headline text-headline-sm">{signup ? "Create account" : "Log in"}</h1>
      {signup && input("name", "Full name")}
      {input("email", "Email", "email")}
      {signup && input("phone", "Phone", "tel")}
      {input("password", signup ? "Password (8+ characters, with a number)" : "Password", "password")}
      {signup && (
        <label>I am a
          <select value={role} onChange={(e) => setRole(e.target.value)} className={field}>
            <option value="TENANT">Tenant</option><option value="OWNER">Property owner</option>
            <option value="TECHNICIAN">Technician</option><option value="MOVER">Mover</option>
          </select>
        </label>
      )}
      <button disabled={state.isLoading} className={button}>{signup ? "Create account" : "Log in"}</button>
      {state.error && <p role="alert">{errorText(state.error)}</p>}
      <Link className="underline" href={signup ? "/login" : "/register"}>{signup ? "I already have an account" : "Create an account"}</Link>
    </form>
  );
}
export { field, button, errorText, form, price };

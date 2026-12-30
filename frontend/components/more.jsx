"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { homelyApi } from "@/redux/api/homelyApi";
import { connectSocket } from "@/redux/socket";
import { field, button, errorText, form, price } from "./live";

const card = "rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-2";
const nameOf = (x) => x?.name || x?.user?.name || x?.title || "Unnamed";
const Msg = ({ s }) => (s.error ? <p role="alert" className="text-light-error">{errorText(s.error)}</p> : s.isSuccess ? <p role="status">Done.</p> : null);

export function Nav() {
  const path = usePathname();
  const dispatch = useDispatch();
  const router = useRouter();
  homelyApi.useGetMeQuery();
  const user = useSelector((s) => s.auth.user);
  const [logout] = homelyApi.useLogoutMutation();
  useEffect(() => (user ? connectSocket(dispatch) : undefined), [user?._id, dispatch]);
  const links = [["/rooms", "Rooms & Homes"], ["/technicians", "Technicians"], ["/transport", "Transport"], ["/roommates", "Roommates"], ["/blog", "Blog"]];
  const pill = "px-4 py-2 rounded font-label text-label-lg border border-light-outline-variant";
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="font-headline text-headline-sm text-light-on-surface">Homely</Link>
        <nav aria-label="Main navigation" className="hidden md:flex gap-6">
          {links.map(([h, t]) => (
            <Link key={h} href={h} className={`font-label text-label-lg py-1 ${path.startsWith(h) ? "text-light-primary border-b-2 border-light-primary" : "text-light-on-surface-variant hover:text-light-on-surface"}`}>{t}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (<>
            <Link href="/messages" className={pill}>Messages</Link>
            <Link href="/dashboard" className={`${pill} bg-light-primary text-light-on-primary`}>{user.name?.split(" ")[0] || "Account"}</Link>
            <button className={pill} onClick={async () => { await logout(); router.push("/"); }}>Log out</button>
          </>) : (<>
            <Link href="/login" className={pill}>Log in</Link>
            <Link href="/register" className={`${pill} bg-light-primary text-light-on-primary`}>Sign up</Link>
          </>)}
        </div>
      </div>
    </header>
  );
}

export function SaveButton({ id }) {
  const user = useSelector((s) => s.auth.user);
  const { data } = homelyApi.useGetSavedQuery(undefined, { skip: !user });
  const [save] = homelyApi.useSavePropertyMutation();
  const [unsave] = homelyApi.useUnsavePropertyMutation();
  const router = useRouter();
  const saved = (data?.items || data || []).some?.((p) => (p._id || p) === id);
  const toggle = () => (!user ? router.push("/login") : saved ? unsave({ id }) : save({ id }));
  return <button onClick={toggle} aria-pressed={saved} className="px-4 py-2 rounded border border-light-outline-variant font-label">{saved ? "♥ Saved" : "♡ Save"}</button>;
}

export function ContactOwner({ ownerId }) {
  const [start, s] = homelyApi.useStartConversationMutation();
  const router = useRouter();
  const go = async () => { const r = await start({ userId: ownerId }); if (!r.error) router.push("/messages"); else if (r.error.status === 401) router.push("/login"); };
  return <><button onClick={go} disabled={s.isLoading} className="px-4 py-2 rounded border border-light-outline-variant font-label">Message owner</button><Msg s={{ error: s.error && s.error.status !== 401 ? s.error : null }} /></>;
}

export function Services({ kind }) {
  const tech = kind === "technicians";
  const [q, setQ] = useState({});
  const [open, setOpen] = useState(null);
  const res = tech ? homelyApi.useGetTechniciansQuery(q) : homelyApi.useGetVehiclesQuery(q);
  const [book, s] = homelyApi.useCreateBookingMutation();
  const submit = (e, item) => { const { date, note } = form(e); book({ type: tech ? "TECHNICIAN" : "TRANSPORT", [tech ? "technicianId" : "vehicleId"]: item._id, date, note }); };
  const items = res.data?.items || res.data || [];
  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={(e) => setQ(Object.fromEntries(Object.entries(form(e)).filter(([, v]) => v)))} className="grid gap-3 md:grid-cols-3">
        <input name="city" placeholder="City" className={field} aria-label="City" />
        <input name={tech ? "skill" : "type"} placeholder={tech ? "Plumber, electrician…" : "Tempo, pickup…"} className={field} aria-label="Filter" />
        <button className={button}>Search</button>
      </form>
      {res.isLoading && <p>Loading…</p>}
      {res.error && <p role="alert">{errorText(res.error)}</p>}
      {res.data && !items.length && <p>Nothing matches yet.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <div key={it._id} className={card}>
            <h3 className="font-headline text-title-lg">{nameOf(it)}</h3>
            <p className="text-body-md text-light-on-surface-variant">{[it.skill || it.type, it.city].filter(Boolean).join(" · ")}</p>
            {(it.rate || it.pricePerKm || it.price) && <p className="font-mono text-light-primary">Rs. {(it.rate || it.pricePerKm || it.price).toLocaleString("en-IN")}</p>}
            <button className={button} onClick={() => setOpen(open === it._id ? null : it._id)}>{open === it._id ? "Cancel" : "Book"}</button>
            {open === it._id && (
              <form onSubmit={(e) => submit(e, it)} className="flex flex-col gap-2">
                <input name="date" type="datetime-local" required className={field} aria-label="When" />
                <input name="note" placeholder="Details (optional)" className={field} />
                <button disabled={s.isLoading} className={button}>Send request</button>
                {s.originalArgs?.[tech ? "technicianId" : "vehicleId"] === it._id && (s.error?.status === 401 ? <Link href="/login" className="underline">Log in to book</Link> : <Msg s={s} />)}
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Roommates() {
  const { data: matches, error } = homelyApi.useGetMatchesQuery();
  const { data: mine } = homelyApi.useGetRoommateProfileQuery();
  const [save, s] = homelyApi.useSaveRoommateProfileMutation();
  const [start] = homelyApi.useStartConversationMutation();
  const router = useRouter();
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <form key={mine?._id} onSubmit={(e) => { const b = form(e); save({ ...b, budget: Number(b.budget) }); }} className={`${card} self-start`}>
        <h2 className="font-headline text-title-lg">Your roommate profile</h2>
        <input name="city" placeholder="City" defaultValue={mine?.city} className={field} />
        <input name="budget" type="number" placeholder="Budget / month" defaultValue={mine?.budget} className={field} />
        <textarea name="bio" placeholder="About you" defaultValue={mine?.bio} className={field} />
        <button disabled={s.isLoading} className={button}>Save profile</button>
        <Msg s={s} />
      </form>
      <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2 content-start">
        {error && <p role="alert">{error.status === 401 ? <Link href="/login" className="underline">Log in to see matches</Link> : errorText(error)}</p>}
        {(matches?.items || matches || []).map((m) => (
          <div key={m._id} className={card}>
            <h3 className="font-headline text-title-lg">{nameOf(m)}</h3>
            <p className="text-body-md">{m.city} · {m.budget && `Rs. ${m.budget.toLocaleString("en-IN")}`} {m.score != null && `· ${m.score}% match`}</p>
            <p className="text-body-md text-light-on-surface-variant">{m.bio}</p>
            <button className={button} onClick={async () => { const r = await start({ userId: m.user?._id || m.user || m._id }); if (!r.error) router.push("/messages"); }}>Message</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Blog() {
  const [openId, setOpen] = useState(null);
  const { data, error, isLoading } = homelyApi.useGetPostsQuery({});
  if (isLoading) return <p>Loading…</p>;
  if (error) return <p role="alert">{errorText(error)}</p>;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {(data.items || data).map((p) => (
        <article key={p._id} className={card}>
          <h2 className="font-headline text-title-lg">{p.title}</h2>
          <p className="text-body-md text-light-on-surface-variant">{openId === p._id ? p.body || p.content : p.excerpt || (p.body || p.content || "").slice(0, 140) + "…"}</p>
          <button className="underline self-start" onClick={() => setOpen(openId === p._id ? null : p._id)}>{openId === p._id ? "Show less" : "Read more"}</button>
        </article>
      ))}
    </div>
  );
}

export function Chat() {
  const me = useSelector((s) => s.auth.user);
  const { data: convos, error } = homelyApi.useGetConversationsQuery();
  const [active, setActive] = useState(null);
  const { data: msgs } = homelyApi.useGetMessagesQuery(active, { skip: !active });
  const [send, s] = homelyApi.useSendMessageMutation();
  const list = convos?.items || convos || [];
  const label = (c) => c.title || c.participants?.find((p) => p._id !== me?._id)?.name || "Conversation";
  useEffect(() => { if (!active && list[0]) setActive(list[0]._id); }, [list.length]);
  if (error) return <p role="alert">{error.status === 401 ? <Link href="/login" className="underline">Log in to see your messages</Link> : errorText(error)}</p>;
  return (
    <div className="grid md:grid-cols-[280px_1fr] gap-4 min-h-[480px]">
      <ul className="flex flex-col gap-1">
        {!list.length && <li>No conversations yet. Message an owner or roommate to start one.</li>}
        {list.map((c) => <li key={c._id}><button onClick={() => setActive(c._id)} className={`w-full text-left p-3 rounded ${active === c._id ? "bg-light-primary-container text-light-on-primary" : "hover:bg-light-surface-container-low"}`}>{label(c)}</button></li>)}
      </ul>
      <div className={`${card} justify-between`}>
        <div className="flex flex-col gap-2 overflow-y-auto max-h-[420px]">
          {(msgs?.items || msgs || []).map((m) => {
            const mine = (m.sender?._id || m.sender) === me?._id;
            return <p key={m._id} className={`max-w-[75%] px-3 py-2 rounded-md ${mine ? "self-end bg-light-primary text-light-on-primary" : "bg-light-surface-container"}`}>{m.text || m.body}</p>;
          })}
        </div>
        {active && (
          <form onSubmit={async (e) => { const f = e.currentTarget; const { text } = form(e); if (!(await send({ id: active, body: { text } })).error) f.reset(); }} className="flex gap-2">
            <input name="text" required placeholder="Type a message…" aria-label="Message" className={field} />
            <button disabled={s.isLoading} className={button}>Send</button>
          </form>
        )}
      </div>
    </div>
  );
}

const next = { PENDING: [["ACCEPTED", "Accept"], ["REJECTED", "Decline"]], ACCEPTED: [["COMPLETED", "Mark done"]] };

export function Dashboard() {
  const me = useSelector((s) => s.auth.user);
  const { data, error } = homelyApi.useGetBookingsQuery({});
  const { data: mine } = homelyApi.useGetMyPropertiesQuery(undefined, { skip: me?.role !== "OWNER" });
  const [setStatus] = homelyApi.useSetBookingStatusMutation();
  const [pay, p] = homelyApi.useStartPaymentMutation();
  const goPay = async (id) => { const r = await pay({ bookingId: id }); const url = r.data?.payment_url || r.data?.url; if (url) window.location.href = url; };
  if (error) return <p role="alert">{error.status === 401 ? <Link href="/login" className="underline">Log in to open your dashboard</Link> : errorText(error)}</p>;
  const items = data?.items || data || [];
  const isOwner = me?.role !== "TENANT";
  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-headline text-headline-md">Welcome{me ? `, ${me.name}` : ""}</h1>
      {me?.role === "OWNER" && <section className="flex flex-col gap-3"><div className="flex justify-between"><h2 className="font-headline text-title-lg">Your properties</h2><Link href="/add-property" className={button}>Add property</Link></div>
        <div className="grid gap-3 sm:grid-cols-3">{(mine?.items || mine || []).map((x) => <Link key={x._id} href={`/rooms/${x._id}`} className={card}><b>{x.title}</b><span className="font-mono">{price(x.rent)}</span></Link>)}</div></section>}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-title-lg">Bookings</h2>
        {!items.length && <p>No bookings yet.</p>}
        {items.map((b) => (
          <div key={b._id} className={`${card} sm:flex-row sm:items-center sm:justify-between`}>
            <span><b>{b.type}</b> · {b.property?.title || nameOf(b.technician || b.vehicle || {})} · <span className="font-mono">{b.status}</span></span>
            <span className="flex gap-2">
              {isOwner && (next[b.status] || []).map(([st, t]) => <button key={st} className={button} onClick={() => setStatus({ id: b._id, body: { status: st } })}>{t}</button>)}
              {!isOwner && b.status === "ACCEPTED" && <button className={button} disabled={p.isLoading} onClick={() => goPay(b._id)}>Pay with Khalti</button>}
            </span>
          </div>
        ))}
        <Msg s={{ error: p.error }} />
      </section>
    </div>
  );
}

export function AddProperty() {
  const [create, s] = homelyApi.useCreatePropertyMutation();
  const router = useRouter();
  const submit = async (e) => {
    e.preventDefault();
    const r = await create({ body: new FormData(e.currentTarget) });
    if (r.data) router.push(`/rooms/${r.data._id}`);
  };
  return (
    <form onSubmit={submit} className="max-w-2xl mx-auto grid gap-3 sm:grid-cols-2">
      <h1 className="font-headline text-headline-md sm:col-span-2">List a property</h1>
      <input name="title" placeholder="Title" required className={`${field} sm:col-span-2`} />
      <input name="city" placeholder="City" required className={field} />
      <input name="area" placeholder="Area" required className={field} />
      <select name="type" className={field}>{["ROOM", "FLAT", "HOUSE", "STUDIO"].map((t) => <option key={t}>{t}</option>)}</select>
      <input name="rent" type="number" min="0" placeholder="Rent / month (Rs.)" required className={field} />
      <input name="minStayMonths" type="number" min="1" defaultValue="1" className={field} aria-label="Minimum stay (months)" />
      <input name="images" type="file" accept="image/*" multiple className={field} />
      <textarea name="description" placeholder="Description" required className={`${field} sm:col-span-2`} />
      <button disabled={s.isLoading} className={`${button} sm:col-span-2`}>{s.isLoading ? "Publishing…" : "Publish listing"}</button>
      <div className="sm:col-span-2"><Msg s={{ error: s.error }} /></div>
    </form>
  );
}

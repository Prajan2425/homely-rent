"use client";
import { homelyApi } from "@/redux/api/homelyApi";
import { field, button, errorText, form } from "./live";

const box = "flex flex-col gap-2 max-w-md";
const Result = ({ s }) => <p role="status">{s.error ? errorText(s.error) : s.isSuccess ? "Saved." : ""}</p>;

export function Account({ me }) {
  const [submitId, s] = homelyApi.useSubmitIdMutation();
  const admin = me.role === "ADMIN";
  const { data } = homelyApi.useGetUsersQuery({ verification: "PENDING" }, { skip: !admin });
  const [review] = homelyApi.useReviewUserMutation();
  if (admin)
    return (
      <section className={box}><h2 className="font-headline text-title-lg">Accounts waiting for approval</h2>
        {(data?.items || data || []).filter((u) => u.verification === "PENDING").map((u) => (
          <p key={u._id} className="flex gap-3">{u.name} ({u.role})
            <a className="underline" target="_blank" href={`/api/users/${u._id}/id-document`}>ID</a>
            <button className={button} onClick={() => review({ id: u._id, body: { status: "VERIFIED" } })}>Approve</button>
            <button className="underline" onClick={() => review({ id: u._id, body: { status: "REJECTED" } })}>Reject</button></p>
        ))}
      </section>
    );
  if (me.verification === "VERIFIED") return null;
  return (
    <form className={box} onSubmit={(e) => { e.preventDefault(); submitId({ body: new FormData(e.currentTarget) }); }}>
      <h2 className="font-headline text-title-lg">Verify your account ({me.verification})</h2>
      <input type="file" name="idDocument" required accept="image/*,application/pdf" className={field} />
      <button disabled={s.isLoading} className={button}>Upload ID</button>
      <Result s={s} />
    </form>
  );
}

export function ProviderSetup({ me }) {
  const tech = me.role === "TECHNICIAN";
  const { data: profile } = homelyApi.useGetMyTechnicianProfileQuery(undefined, { skip: !tech });
  const { data: fleet } = homelyApi.useGetFleetQuery(undefined, { skip: me.role !== "MOVER" });
  const [saveTech, t] = homelyApi.useSaveTechnicianProfileMutation();
  const [addVehicle, v] = homelyApi.useAddVehicleMutation();
  const input = (name, label, props) => <input name={name} required placeholder={label} aria-label={label} className={field} {...props} />;
  if (tech)
    return (
      <form key={profile?._id} className={box} onSubmit={(e) => {
        const d = form(e);
        const others = (profile?.services || []).slice(1).map(({ name, price }) => ({ name, price }));
        saveTech({ trade: d.trade, areas: d.areas.split(",").map((a) => a.trim()).filter(Boolean),
          services: [{ name: d.name, price: Number(d.price) }, ...others],
          schedule: [0, 1, 2, 3, 4, 5, 6].map((day) => ({ day, from: "09:00", to: "18:00", off: day === 6 })) });
      }}>
        <h2 className="font-headline text-title-lg">Your service (Sun–Fri, 9–6)</h2>
        <select name="trade" defaultValue={profile?.trade} className={field}><option>PLUMBER</option><option>ELECTRICIAN</option><option>REPAIR</option></select>
        {input("areas", "Areas, comma separated", { defaultValue: profile?.areas?.join(", ") })}
        {input("name", "Service name", { defaultValue: profile?.services?.[0]?.name })}
        {input("price", "Price (Rs.)", { type: "number", min: 1, defaultValue: profile?.services?.[0]?.price })}
        <button className={button}>Save service</button>
        <Result s={t} />
      </form>
    );
  if (me.role !== "MOVER") return null;
  return (
    <form className={box} onSubmit={(e) => { const d = form(e); addVehicle(d); }}>
      <h2 className="font-headline text-title-lg">Your vehicles</h2>
      {(fleet || []).map((x) => <p key={x._id}>{x.type} · {x.plateNumber} · Rs. {x.fare}</p>)}
      <select name="type" className={field}><option>TEMPO</option><option>PICKUP</option><option>LARGE_PICKUP</option></select>
      {input("plateNumber", "Plate number")}
      {input("capacityKg", "Capacity (kg)", { type: "number", min: 1 })}
      {input("fare", "Fare (Rs.)", { type: "number", min: 1 })}
      <button className={button}>Add vehicle</button>
      <Result s={v} />
    </form>
  );
}

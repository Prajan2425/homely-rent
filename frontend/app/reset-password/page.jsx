"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { field, button, errorText, form } from "@/components/live";
import { homelyApi } from "@/redux/api/homelyApi";

export default function Page() {
  const [link, setLink] = useState({});
  useEffect(() => setLink(Object.fromEntries(new URLSearchParams(window.location.search))), []);
  const [forgot, f] = homelyApi.useForgotPasswordMutation();
  const [reset, r] = homelyApi.useResetPasswordMutation();
  const s = link.token ? r : f;
  return (
    <>
      <Header />
      <main className="max-w-md mx-auto px-4 py-8">
        <form className="flex flex-col gap-3" onSubmit={(e) => { const d = form(e); link.token ? reset({ ...link, ...d }) : forgot(d); }}>
          <h1 className="font-headline text-headline-sm">Reset password</h1>
          {link.token ? <input key="p" name="password" type="password" required placeholder="New password" className={field} />
            : <input key="e" name="email" type="email" required placeholder="Email" className={field} />}
          <button className={button}>{link.token ? "Set password" : "Email me a link"}</button>
          <p role="status">{s.data?.message || (s.error && errorText(s.error))}</p>
        </form>
      </main>
    </>
  );
}

import Link from "next/link";

export default function Page() {
  return (
    <>
<div className={"bg-light-surface text-light-on-surface font-body min-h-[1024px] flex flex-col"}>
<header className={"sticky top-0 z-30 bg-light-surface/95 border-b border-light-outline-variant"}>
<div className={"max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6"}>
<Link href="/" className={"flex items-center gap-2.5 text-light-on-surface hover:text-light-primary transition-colors duration-state-change"}>
<span className={"inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary text-light-on-primary"}>
<span className={"material-symbols-outlined text-title-lg"} style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden={"true"}>
{"home"}
</span>
</span>
<span className={"font-headline text-headline-sm text-light-on-surface"}>
{"Homely"}
</span>
</Link>
<nav aria-label={"Main navigation"} className={"hidden md:flex items-center gap-6"}>
<Link href="/rooms" className={"font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
{"Rooms & Homes"}
</Link>
<Link href="/technicians" className={"font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
{"Technicians"}
</Link>
<Link href="/transport" className={"font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
{"Transport"}
</Link>
<Link href="/roommates" className={"font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
{"Roommates"}
</Link>
<Link href="/blog" className={"font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change"}>
{"Blog"}
</Link>
</nav>
<div className={"flex items-center gap-3"}>
<Link href="/messages" className={"inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"}>
<span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
{"chat_bubble_outline"}
</span>
<span >
{"Messages"}
</span>
</Link>
<Link href="/dashboard" className={"inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"}>
<span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
{"person"}
</span>
<span >
{"Account"}
</span>
</Link>
</div>
</div>
</header>
<main className={"flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-10 flex flex-col gap-6"}>
<h1 className={"font-headline text-headline-lg text-light-on-surface"}>
{"Checkout"}
</h1>
<div className={"grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"}>
<section aria-label={"Booking summary"} className={"lg:col-span-7 rounded-xl bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-6 shadow-md"}>
<div className={"flex flex-col gap-4"}>
<h2 className={"font-headline text-headline-sm text-light-on-surface"}>
{"Booking summary"}
</h2>
<dl className={"flex flex-col gap-3 pt-2 border-t border-light-outline-variant/60"}>
<div className={"flex items-center justify-between gap-4"}>
<dt className={"font-body text-body-md text-light-on-surface-variant"}>
{"Item"}
</dt>
<dd className={"font-title text-title-md text-light-on-surface"}>
{"Sunny 2BHK Flat, Jhamsikhel"}
</dd>
</div>
<div className={"flex items-center justify-between gap-4"}>
<dt className={"font-body text-body-md text-light-on-surface-variant"}>
{"Date and duration"}
</dt>
<dd className={"font-body text-body-md text-light-on-surface"}>
{"Jan 5, 2027 · 1st month deposit"}
</dd>
</div>
<div className={"flex items-center justify-between gap-4"}>
<dt className={"font-body text-body-md text-light-on-surface-variant"}>
{"Provider"}
</dt>
<dd className={"font-body text-body-md text-light-on-surface"}>
{"Suman Shrestha (Verified)"}
</dd>
</div>
<div className={"flex items-center justify-between gap-4"}>
<dt className={"font-body text-body-md text-light-on-surface-variant"}>
{"Amount (Rs.)"}
</dt>
<dd className={"font-mono text-mono-md text-light-on-surface tabular-nums"}>
{"Rs. 28,000"}
</dd>
</div>
</dl>
</div>
<div className={"flex items-center justify-between gap-4 pt-4 border-t border-light-outline-variant"}>
<span className={"font-headline text-title-lg text-light-on-surface"}>
{"Total (Rs.)"}
</span>
<span className={"font-mono text-headline-sm text-light-primary tabular-nums"}>
{"Rs. 28,000"}
</span>
</div>
</section>
<section aria-label={"Pay with Khalti"} className={"lg:col-span-5 rounded-xl bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-6 shadow-md"}>
<div className={"flex flex-col gap-3"}>
<div className={"flex items-center gap-2.5"}>
<span className={"inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary-container text-light-on-primary"}>
<span className={"material-symbols-outlined text-title-lg"} aria-hidden={"true"}>
{"account_balance_wallet"}
</span>
</span>
<div className={"flex flex-col"}>
<h2 className={"font-headline text-headline-sm text-light-on-surface"}>
{"Pay with Khalti"}
</h2>
<span className={"font-body text-body-sm text-light-tertiary"}>
{"Secure digital payment"}
</span>
</div>
</div>
<p className={"font-body text-body-md text-light-on-surface-variant text-pretty"}>
{" Your payment is held securely until move-in check-in is confirmed by both you and the owner. "}
</p>
</div>
<button id={"pay-now-btn"} type={"button"} className={"w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"}>
<span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
{"lock"}
</span>
<span id={"pay-now-label"}>
{"Pay now"}
</span>
</button>
</section>
</div>
<section aria-label={"Payment status"} className={"rounded-xl bg-light-surface-container-low p-5 flex flex-wrap items-center justify-between gap-4 shadow-md"}>
<div className={"flex items-center gap-3"}>
<span id={"status-icon"} className={"material-symbols-outlined text-headline-sm text-light-primary"} aria-hidden={"true"}>
{"schedule"}
</span>
<div className={"flex flex-col gap-0.5"}>
<p className={"font-title text-title-md text-light-on-surface"}>
{" Payment status: "}
<span id={"payment-status-text"} className={"text-light-primary"}>
{"Pending"}
</span>
</p>
<p className={"font-body text-body-md text-light-on-surface-variant"}>
{"Email confirmation is sent after verification"}
</p>
</div>
</div>
<span id={"status-badge"} className={"px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface-variant"}>
{"Pending / Verified / Failed"}
</span>
</section>
</main>
<footer className={"bg-light-surface-container-low border-t border-light-outline-variant mt-8"}>
<div className={"max-w-7xl mx-auto px-4 sm:px-8 py-10 flex flex-col gap-8"}>
<div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8"}>
<div className={"flex flex-col gap-3"}>
<span className={"font-headline text-headline-sm text-light-on-surface"}>
{"Homely"}
</span>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>
{"Find homes, technicians and shifting help across Nepal."}
</p>
<div className={"flex items-center gap-2 pt-1"}>
<Link href="/" aria-label={"Facebook"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
{"f"}
</Link>
<Link href="/" aria-label={"LinkedIn"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
{"in"}
</Link>
<Link href="/" aria-label={"Instagram"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
{"ig"}
</Link>
<Link href="/" aria-label={"YouTube"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
{"yt"}
</Link>
</div>
</div>
<div className={"flex flex-col gap-2"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>
{"Explore"}
</h3>
<Link href="/rooms" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Rooms & Homes"}
</Link>
<Link href="/technicians" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Technicians"}
</Link>
<Link href="/transport" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Transport"}
</Link>
<Link href="/roommates" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Roommates"}
</Link>
</div>
<div className={"flex flex-col gap-2"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>
{"Company"}
</h3>
<Link href="/" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"About us"}
</Link>
<Link href="/blog" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Blog"}
</Link>
<Link href="/messages" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Contact"}
</Link>
<Link href="/blog" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"FAQ"}
</Link>
</div>
<div className={"flex flex-col gap-2"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>
{"Support"}
</h3>
<Link href="/messages" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Help center"}
</Link>
<Link href="/blog" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Terms of service"}
</Link>
<Link href="/blog" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Privacy policy"}
</Link>
<Link href="/messages" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
{"Report a problem"}
</Link>
</div>
<div className={"flex flex-col gap-2"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>
{"Contact"}
</h3>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>
{"support@homely.com"}
</span>
<span className={"font-body text-body-sm text-light-on-surface-variant tabular-nums"}>
{"+977-10000000XX"}
</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>
{"Biratnagar, Koshi, Nepal"}
</span>
</div>
</div>
<div className={"pt-6 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4"}>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>
{"© 2026 Homely. All rights reserved."}
</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>
{"Terms · Privacy · Cookies"}
</span>
</div>
</div>
</footer>
</div>
    </>
  );
}

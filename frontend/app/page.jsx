import Link from "next/link";
import Header from "@/components/Header";
import { Search, Listings } from "@/components/live";

export default function Page() {
  return (
    <>
<div className={"bg-light-surface text-light-on-surface font-body min-h-[1024px] flex flex-col"}>
<Header />
<main id={"top"} className={"flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 flex flex-col gap-12"}>
<section aria-label={"Property search"} className={"relative rounded-lg overflow-hidden border border-light-outline-variant min-h-[380px] flex flex-col items-center justify-center px-4 sm:px-10 py-14"}>
<img src={"/screens/home_page/images/image_1.png"} alt={"Sunlit brick and timber home with courtyard garden in Kathmandu Valley, Nepal"} className={"absolute inset-0 w-full h-full object-cover"} />
<div className={"absolute inset-0 bg-gradient-to-b from-light-inverse-surface/75 via-light-inverse-surface/70 to-light-inverse-surface/80"} aria-hidden={"true"}>
</div>
<div className={"relative z-10 w-full max-w-4xl flex flex-col items-center text-center gap-8"}>
<div className={"flex flex-col items-center gap-2"}>
<h1 className={"font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance"}>
{"Find a room, flat or house in Nepal"}
</h1>
<p className={"font-body text-body-lg text-light-on-primary text-pretty max-w-prose"}>
{" Verified rentals across Kathmandu, Lalitpur, and Pokhara — with local help when you move in. "}
</p>
</div>
<Search />
</div>
</section>
<section id={"featured"} className={"flex flex-col gap-6"}>
<div className={"flex flex-wrap items-baseline justify-between gap-4"}>
<div className={"flex items-baseline gap-3"}>
<h2 className={"font-headline text-headline-md text-light-on-surface"}>
{"Featured listings"}
</h2>
<span id={"listing-count"} className={"font-body text-body-md text-light-on-surface-variant"}>
{"4 verified homes"}
</span>
</div>
<button id={"reset-filters-btn"} type={"button"} hidden className={"font-label text-label-lg text-light-primary hover:underline"}>
<span >
{"Show all listings"}
</span>
</button>
</div>
<div id={"listings-grid"} className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"}>
<Listings />
</div>
<p id={"empty-listings-state"} hidden className={"p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface-variant text-center"}>
{" No featured listings match those filters right now. Try broadening your city or budget. "}
</p>
</section>
<section id={"services"} aria-label={"Home services"} className={"grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"}>
<Link href="/technicians" className={"group rounded-xl bg-light-surface-container-lowest shadow-md p-8 hover:-translate-y-1 hover:shadow-xl transition-[transform,box-shadow] duration-state-change ease-state-change flex flex-col items-center text-center justify-between gap-6 h-full"}>
<div className={"flex flex-col items-center gap-4"}>
<span className={"inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-primary-container text-light-on-primary ring-8 ring-light-primary/15 shrink-0"}>
<span className={"material-symbols-outlined text-headline-md"} aria-hidden={"true"}>
{"handyman"}
</span>
</span>
<div className={"flex flex-col gap-1.5"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"}>
{"Find a plumber or electrician"}
</h3>
<p className={"font-body text-body-md text-light-on-surface-variant text-pretty max-w-xs"}>
{"Verified local technicians ready for same-day home repairs."}
</p>
</div>
</div>
<span className={"inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm group-hover:bg-light-primary-container transition-colors duration-state-change"}>
<span >
{"Get started"}
</span>
</span>
</Link>
<Link href="/transport" className={"group rounded-xl bg-light-surface-container-lowest shadow-md p-8 hover:-translate-y-1 hover:shadow-xl transition-[transform,box-shadow] duration-state-change ease-state-change flex flex-col items-center text-center justify-between gap-6 h-full"}>
<div className={"flex flex-col items-center gap-4"}>
<span className={"inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-tertiary text-light-on-tertiary ring-8 ring-light-tertiary/15 shrink-0"}>
<span className={"material-symbols-outlined text-headline-md"} aria-hidden={"true"}>
{"local_shipping"}
</span>
</span>
<div className={"flex flex-col gap-1.5"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"}>
{"Book a tempo or pickup"}
</h3>
<p className={"font-body text-body-md text-light-on-surface-variant text-pretty max-w-xs"}>
{"Transparent city rates for moving furniture and boxes."}
</p>
</div>
</div>
<span className={"inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm group-hover:bg-light-primary-container transition-colors duration-state-change"}>
<span >
{"Get started"}
</span>
</span>
</Link>
<Link href="/roommates" className={"group rounded-xl bg-light-surface-container-lowest shadow-md p-8 hover:-translate-y-1 hover:shadow-xl transition-[transform,box-shadow] duration-state-change ease-state-change flex flex-col items-center text-center justify-between gap-6 h-full"}>
<div className={"flex flex-col items-center gap-4"}>
<span className={"inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-secondary text-light-on-secondary ring-8 ring-light-secondary/15 shrink-0"}>
<span className={"material-symbols-outlined text-headline-md"} aria-hidden={"true"}>
{"group"}
</span>
</span>
<div className={"flex flex-col gap-1.5"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"}>
{"Find a roommate"}
</h3>
<p className={"font-body text-body-md text-light-on-surface-variant text-pretty max-w-xs"}>
{"Match with verified students and professionals in your neighborhood."}
</p>
</div>
</div>
<span className={"inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm group-hover:bg-light-primary-container transition-colors duration-state-change"}>
<span >
{"Get started"}
</span>
</span>
</Link>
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
<Link href="#" aria-label={"Facebook"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
{"f"}
</Link>
<Link href="#" aria-label={"LinkedIn"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
{"in"}
</Link>
<Link href="#" aria-label={"Instagram"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
{"ig"}
</Link>
<Link href="#" aria-label={"YouTube"} className={"w-8 h-8 rounded-full bg-light-surface-container-highest text-light-on-surface flex items-center justify-center font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"}>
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
<Link href="#" className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"}>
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

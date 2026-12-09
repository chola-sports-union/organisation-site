import { Link } from "react-router";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";

const programs = [
  { title: "Grass Roots", age: "U4–U12", description: "Ball control, coordination, and teamwork through games." },
  { title: "Youth", age: "U13–U18", description: "Technical skills and tactical awareness for competitive football." },
  { title: "Elite", age: "U19–U21", description: "Intensive training for players pursuing higher-level competition." },
  { title: "Senior", age: "U22–U24", description: "Match preparation, conditioning, and advanced tactics." },
  { title: "Super Senior", age: "Above 24", description: "Competitive fitness and tactical play for experienced players." },
  { title: "Parents Program", age: "All ages", description: "Recreational football and fitness sessions for parents." },
];

const reviews = [
  "/reviews/image.png",
  "/reviews/image copy 2.png",
  "/reviews/image copy.png",
];

const pageWidth = "mx-auto max-w-7xl px-5 sm:px-8";
const primaryLink = "inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#ff914d] px-5 py-3 font-bold text-[#101723] hover:bg-[#ffad78]";
const secondaryLink = "inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-current px-5 py-3 font-semibold hover:underline";

export function Home() {
  return (
    <main className="bg-[#101723] pt-16 text-white lg:pt-20">
      <SEO
        title="Chola FC | Football Training in Chennai"
        description="Explore Chola FC football training in Chennai, from Grass Roots to competitive programs. Find your age group and apply to join."
        canonicalUrl="https://www.cholafc.com/"
      />

      <section className={`${pageWidth} grid items-center gap-8 pb-10 pt-10 sm:gap-10 sm:py-14 lg:grid-cols-[0.88fr_1.12fr] lg:py-16`}>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#ff995d] sm:text-sm">Football academy · Chennai</p>
          <h1 className="mb-5 max-w-[12ch] text-[clamp(2.65rem,6vw,5.5rem)] font-black leading-[0.96] tracking-[-0.065em]">
            Your game <span className="text-[#ff995d]">starts here.</span>
          </h1>
          <p className="mb-7 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
            Train with Chola FC, from your first touch to competitive football. Find a program for your age and level.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/join" className={primaryLink}>Apply to join <ArrowDownRight size={19} aria-hidden="true" /></Link>
            <Link to="/programs" className={secondaryLink}>Explore programs</Link>
          </div>
        </div>
        <figure className="relative overflow-hidden rounded-xl bg-[#242e3f]">
          <img
            src="/home/match.webp"
            alt="Chola FC players in orange competing on the football pitch"
            fetchPriority="high"
            className="aspect-[5/3] w-full object-cover lg:aspect-[6/5]"
          />
        </figure>
      </section>

      <section aria-labelledby="programs-title" className="bg-[#f3efe6] py-14 text-[#101723] sm:py-20">
        <div className={pageWidth}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <h2 id="programs-title" className="mb-2 text-4xl font-black tracking-tight sm:text-5xl">Find your program</h2>
              <p className="text-slate-700">Compare training by age group and experience.</p>
            </div>
            <Link to="/programs" className="inline-flex items-center gap-2 rounded-sm py-2 font-bold text-[#96350d] hover:underline">
              View schedules and fees <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-[#d4ccbf] bg-[#d4ccbf] sm:grid-cols-2 lg:grid-cols-3">
            {programs.map(({ title, age, description }) => (
              <li key={title}>
                <Link
                  to="/programs"
                  aria-label={`Explore programs: ${title}, ${age}`}
                  className="group flex h-full flex-col bg-[#fbf8f1] p-5 hover:bg-[#fff1e2] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#96350d] sm:p-7"
                >
                  <span className="mb-3 text-sm font-bold text-[#96350d]">{age}</span>
                  <h3 className="mb-2 flex items-center justify-between gap-3 text-2xl font-bold tracking-tight">
                    {title}
                    <ArrowRight aria-hidden="true" size={19} className="shrink-0 text-[#96350d]" />
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${pageWidth} grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16`}>
        <img
          src="/home/team.webp"
          alt="Chola FC players and coaches together on the pitch"
          loading="lazy"
          className="aspect-[5/3] w-full rounded-xl object-cover"
        />
        <div>
          <h2 className="mb-4 text-4xl font-black tracking-tight sm:text-5xl">Meet Chola FC</h2>
          <p className="mb-6 max-w-md leading-relaxed text-slate-300">
            We coach football in Chennai and give players the chance to build skills, play as a team, and prepare for competition.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-[#ff995d] hover:underline">
              About the club <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/gallery" className="inline-flex items-center gap-2 font-semibold text-[#ff995d] hover:underline">
              View gallery <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#172131] py-14 sm:py-20">
        <div className={pageWidth}>
          <h2 className="mb-7 text-4xl font-black tracking-tight sm:text-5xl">Club reviews</h2>
          <div className="grid items-start gap-5 md:grid-cols-3">
            {reviews.map((src, index) => (
              <img key={src} src={src} alt={`Chola FC review ${index + 1}`} loading="lazy" className="w-full rounded-lg" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ff914d] py-12 text-[#101723] sm:py-16">
        <div className={`${pageWidth} flex flex-wrap items-center justify-between gap-6`}>
          <div>
            <h2 className="mb-2 text-4xl font-black tracking-tight sm:text-5xl">Ready to train?</h2>
            <p>Apply online or ask us about the right program for you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/join" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[#101723] px-5 py-3 font-bold text-white hover:bg-[#263247]">
              Apply to join <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/contact" className={secondaryLink}>Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

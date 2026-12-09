import { Link, NavLink, useParams } from "react-router";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { isPortalRole, portalRoles } from "./portalPreview";

const roleEntries = Object.entries(portalRoles);
const actionClass = "inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FFB800] px-4 py-2 font-bold text-[#0A0E27] hover:bg-[#ffc940] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB800]";
const backClass = "inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[#FFB800] hover:underline";

export function ClubPortal() {
  const { role = "", section } = useParams();

  return (
    <main className="min-h-screen bg-[#0A0E27] px-5 pb-16 pt-24 text-white sm:px-8 md:pt-32">
      <Helmet>
        <title>Club Portal | Chola FC</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="mx-auto max-w-5xl">
        {isPortalRole(role) ? (
          <PortalPreview role={role} section={section} />
        ) : (
          <PortalEntry />
        )}
      </div>
    </main>
  );
}

function PortalEntry() {
  return (
    <>
      <div className="mb-8 max-w-2xl">
        <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">Chola FC club portal</h1>
        <p className="text-lg text-slate-300">One sign-in for students, parents, coaches, and club administrators.</p>
      </div>
      <section aria-labelledby="sign-in-heading" className="mb-10 rounded-xl border border-white/15 bg-[#12172E] p-5 sm:p-7">
        <h2 id="sign-in-heading" className="mb-2 text-xl font-bold">Sign in</h2>
        <p className="text-slate-300">Account sign-in is unavailable until the portal is connected to Sports Engine. Explore the sample screens below.</p>
      </section>
      <section aria-labelledby="preview-heading">
        <h2 id="preview-heading" className="mb-4 text-2xl font-bold">Preview by role</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {roleEntries.map(([role, details]) => (
            <li key={role}>
              <Link to={`/portal/preview/${role}`} className="flex h-full flex-col rounded-xl border border-white/15 bg-[#12172E] p-5 hover:border-[#FFB800] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB800]">
                <h3 className="mb-2 flex items-center justify-between gap-3 text-xl font-bold">
                  {details.title}<ArrowRight size={19} aria-hidden="true" className="shrink-0 text-[#FFB800]" />
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">{details.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function PortalPreview({ role, section }: { role: keyof typeof portalRoles; section?: string }) {
  const profile = portalRoles[role];
  const tabs = Object.entries(profile.tabs);
  const [activeKey, activeTab] = tabs.find(([key]) => key === section) ?? tabs[0];
  const defaultKey = tabs[0][0];
  const route = `/portal/preview/${role}`;

  return (
    <>
      <Link to="/portal" className={backClass}><ChevronLeft size={18} aria-hidden="true" /> Portal home</Link>
      <div className="mb-7 mt-3">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">{profile.title} preview</h1>
        <p className="mb-1 text-slate-300">{profile.description}</p>
        <p className="text-sm text-[#FFB800]">Sample data for demonstration.</p>
      </div>
      <nav aria-label="Preview sections" className="mb-5 flex flex-wrap gap-2">
        {tabs.map(([key, { title }]) => (
          <Link
            key={key}
            to={key === defaultKey ? route : `${route}/${key}`}
            aria-current={key === activeKey ? "page" : undefined}
            className={key === activeKey ? actionClass : "inline-flex min-h-11 items-center rounded-lg border border-white/20 px-4 py-2 font-semibold hover:border-[#FFB800]"}
          >
            {title}
          </Link>
        ))}
      </nav>
      <section aria-labelledby="section-title" className="rounded-xl border border-white/15 bg-[#12172E] p-4 sm:p-6">
        <h2 id="section-title" className="mb-4 text-xl font-bold">{activeTab.title}</h2>
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/20 text-[#FFB800]">
              {activeTab.columns.map((column) => <th scope="col" key={column} className="break-words p-2 font-semibold">{column}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {activeTab.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, index) => <td key={activeTab.columns[index]} className="break-words p-2 text-slate-200">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <nav aria-label="Switch preview role" className="mt-8 flex flex-wrap gap-x-4 gap-y-1">
        {roleEntries.map(([key, details]) => (
          <NavLink key={key} to={`/portal/preview/${key}`} className={({ isActive }) => `py-2 text-sm font-semibold hover:underline ${isActive ? "text-[#FFB800]" : "text-slate-300"}`}>
            {details.title}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

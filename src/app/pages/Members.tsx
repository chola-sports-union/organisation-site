import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { ArrowRight, CalendarDays, Check, MapPin, Users } from "lucide-react";
import "./members.css";

const demoAccounts = { "CFC-104": "player", "CFC-201": "coach" } as const;
type Mark = "Present" | "Absent";
const roster = ["Arun S.", "Dev R.", "Ishan M.", "Kavin T.", "Aditya V.", "Naveen K.", "Pranav S.", "Surya P."];
const sessions = [
  { id: "saturday", day: "Saturday", date: "12", title: "Passing & possession", time: "8:00–9:30 AM", venue: "Nehru Stadium, Chennai" },
  { id: "tuesday", day: "Tuesday", date: "15", title: "Finishing practice", time: "5:00–6:30 PM", venue: "Nehru Stadium, Chennai" },
];
const key = "chola.demo.attendance.v1";
function readMarks(session: string): Record<string, Mark> {
  try {
    const data = JSON.parse(localStorage.getItem(key + session) || "{}");
    return Object.fromEntries(roster.filter(name => ["Present", "Absent"].includes(data?.[name])).map(name => [name, data[name]]));
  } catch { return {}; }
}

export function Members() {
  const { screen = "login" } = useParams();
  const navigate = useNavigate();
  const [memberId, setMemberId] = useState("");
  const [error, setError] = useState("");
  const [account, setAccount] = useState(() => sessionStorage.getItem("chola.demo.account"));
  const coach = account === "coach";
  const signedIn = coach || account === "player";
  const home = coach ? "sessions" : "schedule";
  if (!signedIn && screen !== "login") return <Navigate to="/members" replace />;
  if (signedIn && ![home, coach ? "roster" : "attendance"].includes(screen))
    return <Navigate to={'/members/' + home} replace />;
  function signIn(event: React.FormEvent) {
    event.preventDefault();
    const id = memberId.trim().toUpperCase();
    if (id !== "CFC-104" && id !== "CFC-201") { setError("Use one of the sample member IDs below."); return; }
    const role = demoAccounts[id];
    setError("");
    setMemberId("");
    sessionStorage.setItem("chola.demo.account", role);
    setAccount(role);
    navigate("/members/" + (role === "coach" ? "sessions" : "schedule"));
  }
  return <div className="member-app">
    <header className="member-bar"><Link to="/"><img src="/logo.png" alt="" />Chola FC</Link>
      {signedIn ? <button onClick={() => { sessionStorage.removeItem("chola.demo.account"); setAccount(null); navigate("/members"); }}>Sign out</button> : <Link to="/">Club website ↗</Link>}
    </header>
    {!signedIn ? <main className="member-login">
      <div className="member-photo"><img src="/gallery/13.png" alt="Chola FC football team in a huddle" /><div><span>CHOLA FOOTBALL CLUB</span><strong>Member access</strong></div></div>
      <section><p className="member-kicker">CLUBHOUSE</p><h1>Member sign-in</h1><p>Open your personal training workspace.</p>
        <form onSubmit={signIn}><label className="id-label" htmlFor="member-id">Member ID</label>
          <input id="member-id" className="id-input" value={memberId} placeholder="CFC-104" required autoComplete="off" onChange={event => {setMemberId(event.target.value); setError("");}} />
          {error && <p role="alert">{error}</p>}
          <button className="member-primary" type="submit">Continue <ArrowRight size={18}/></button>
        </form>
        <aside className="preview-ids"><strong>Try the prototype</strong><small>Select a sample ID to fill the form.</small>
          <div>{Object.entries(demoAccounts).map(([id, role]) => <button type="button" key={id} onClick={() => {setMemberId(id); setError("");}}>{role === "coach" ? "Coach" : "Player"} · {id}</button>)}</div>
        </aside>
      </section></main> : <main className="member-work">
      <p className="member-kicker">{coach ? "COACH" : "PLAYER"} WORKSPACE · SAMPLE DATA</p>
      <h1>{coach ? "Training centre" : "Welcome, Arun"}</h1><p>Chola FC Youth · Under 16</p>
      <nav>{[[home,coach ? "Training sessions" : "My schedule"],[coach ? "roster" : "attendance",coach ? "Team roster" : "My attendance"]].map(([path,title]) => <Link key={path} aria-current={screen === path ? "page" : undefined} to={'/members/'+path}>{title}</Link>)}</nav>
      {screen === home ? <>{sessions.map((s, index) => <div key={s.id}><h2>{index === 0 ? (coach ? "Next team session" : "Your next session") : "Later this week"}</h2><Session session={s} coach={coach} featured={index === 0} /></div>)}</> :
      screen === "roster" ? <><h2>Team roster</h2><ul className="member-list">{roster.map(name => <li key={name}><Users size={18}/>{name}</li>)}</ul></> :
      <><h2>Attendance record</h2><ul className="member-list">{sessions.map(s => <li key={s.id}><span>{s.date} Dec · {s.title}</span><strong>{readMarks(s.id)[roster[0]] || "Awaiting register"}</strong></li>)}<li><span>8 Dec · Ball control</span><strong>Present</strong></li></ul></>}
    </main>}
  </div>;
}

function Session({session:s, coach, featured}: { session: typeof sessions[number]; coach:boolean; featured:boolean }) {
  const [open,setOpen] = useState(false);
  const [marks,setMarks] = useState(() => readMarks(s.id));
  const [status,setStatus] = useState("");
  return <article className={featured ? "member-session featured-session" : "member-session"}><div className="member-date"><strong>{s.date}</strong>DEC</div>
    <div><small>{s.day} · December 2026</small><h3>{s.title}</h3><p><CalendarDays size={16}/>{s.time}</p><p><MapPin size={16}/>{s.venue}</p>{!coach && <a className="directions" href={"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(s.venue)} target="_blank" rel="noreferrer">Get directions ↗</a>}</div>
    {coach && <button className="member-secondary" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close register" : "Take attendance"}</button>}
    {coach && open && <div className="member-register"><h3>Attendance register</h3><button className="bulk-mark" onClick={() => {setMarks(Object.fromEntries(roster.map(name => [name, "Present" as const]))); setStatus("Unsaved changes");}}>Mark all present</button><small>{Object.keys(marks).length} of {roster.length} marked</small>
      {roster.map(name => <fieldset key={name}><legend>{name}</legend>{(["Present","Absent"] as const).map(mark => <label key={mark}><input type="radio" name={s.id+name} checked={marks[name] === mark} onChange={() => {setMarks({...marks,[name]:mark}); setStatus("Unsaved changes");}}/>{mark}</label>)}</fieldset>)}
      <button className="member-primary" disabled={Object.keys(marks).length !== roster.length} onClick={() => {try {localStorage.setItem(key+s.id,JSON.stringify(marks)); const present = Object.values(marks).filter(mark => mark === "Present").length; setStatus(`${present} present · ${roster.length-present} absent · Saved`);} catch {setStatus("Could not save. Check browser storage and retry.");}}}><Check size={16}/>Save attendance</button><p role="status">{status}</p></div>}
  </article>;
}

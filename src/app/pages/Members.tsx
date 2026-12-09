import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { ArrowRight, CalendarDays, Check, MapPin, Users } from "lucide-react";
import "./members.css";

type Role = "player" | "coach";
type Mark = "Present" | "Absent";
const roster = ["Arun S.", "Dev R.", "Ishan M.", "Kavin T."];
const sessions = [
  { id: "saturday", day: "Saturday", date: "12", title: "Passing & possession", time: "8:00–9:30 AM", venue: "Academy ground · Pitch 1" },
  { id: "tuesday", day: "Tuesday", date: "15", title: "Finishing practice", time: "5:00–6:30 PM", venue: "Academy ground · Pitch 2" },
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
  const [role, setRole] = useState<Role>("player");
  const [account, setAccount] = useState(() => sessionStorage.getItem("chola.demo.account"));
  const coach = account === "coach";
  const signedIn = coach || account === "player";
  const home = coach ? "sessions" : "schedule";
  if (!signedIn && screen !== "login") return <Navigate to="/members" replace />;
  if (signedIn && ![home, coach ? "roster" : "attendance"].includes(screen))
    return <Navigate to={'/members/' + home} replace />;
  function signIn() {
    sessionStorage.setItem("chola.demo.account", role);
    setAccount(role);
    navigate("/members/" + (role === "coach" ? "sessions" : "schedule"));
  }
  return <div className="member-app">
    <header className="member-bar"><Link to="/"><img src="/logo.png" alt="" />Chola FC</Link>
      {signedIn ? <button onClick={() => { sessionStorage.removeItem("chola.demo.account"); setAccount(null); navigate("/members"); }}>Sign out</button> : <Link to="/">Club website ↗</Link>}
    </header>
    {!signedIn ? <main className="member-login">
      <div className="member-photo"><img src="/gallery/13.png" alt="Chola FC players gathering before training" /></div>
      <section><p className="member-kicker">MEMBER ACCESS</p><h1>Welcome back.</h1><p>Choose your demo account to enter the clubhouse.</p>
        <fieldset><legend>Account</legend>{(["player","coach"] as const).map(r => <label key={r}><input type="radio" checked={r === role} onChange={() => setRole(r)} name="account" /><span><strong>{r === "player" ? "Player" : "Coach"}</strong><small>{r === "player" ? "Schedule and personal attendance" : "Team sessions and attendance register"}</small></span></label>)}</fieldset>
        <button className="member-primary" onClick={signIn}>Enter {role} demo <ArrowRight size={18}/></button>
        <small>Sample accounts. Attendance changes are saved in this browser.</small>
      </section></main> : <main className="member-work">
      <p className="member-kicker">{coach ? "COACH" : "PLAYER"} WORKSPACE · DEMO</p>
      <h1>{coach ? "Team training" : "Arun’s training"}</h1><p>Chola FC Youth · Under 16</p>
      <nav>{[[home,coach ? "Training sessions" : "My schedule"],[coach ? "roster" : "attendance",coach ? "Team roster" : "My attendance"]].map(([path,title]) => <Link key={path} aria-current={screen === path ? "page" : undefined} to={'/members/'+path}>{title}</Link>)}</nav>
      {screen === home ? <><h2>Upcoming sessions</h2>{sessions.map(s => <Session key={s.id} session={s} coach={coach} />)}</> :
      screen === "roster" ? <><h2>Team roster</h2><ul className="member-list">{roster.map(name => <li key={name}><Users size={18}/>{name}</li>)}</ul></> :
      <><h2>Attendance record</h2><ul className="member-list">{sessions.map(s => <li key={s.id}><span>{s.date} Dec · {s.title}</span><strong>{readMarks(s.id)[roster[0]] || "Awaiting register"}</strong></li>)}<li><span>8 Dec · Ball control</span><strong>Present</strong></li></ul></>}
    </main>}
  </div>;
}

function Session({session:s, coach}: { session: typeof sessions[number]; coach:boolean }) {
  const [open,setOpen] = useState(false);
  const [marks,setMarks] = useState(() => readMarks(s.id));
  const [status,setStatus] = useState("");
  return <article className="member-session"><div className="member-date"><strong>{s.date}</strong>DEC</div>
    <div><small>{s.day} · December 2026</small><h3>{s.title}</h3><p><CalendarDays size={16}/>{s.time}</p><p><MapPin size={16}/>{s.venue}</p></div>
    {coach && <button className="member-secondary" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close register" : "Open register"}</button>}
    {coach && open && <div className="member-register"><h3>Attendance register</h3><small>{Object.keys(marks).length} of {roster.length} marked</small>
      {roster.map(name => <fieldset key={name}><legend>{name}</legend>{(["Present","Absent"] as const).map(mark => <label key={mark}><input type="radio" name={s.id+name} checked={marks[name] === mark} onChange={() => {setMarks({...marks,[name]:mark}); setStatus("Unsaved changes");}}/>{mark}</label>)}</fieldset>)}
      <button className="member-primary" disabled={Object.keys(marks).length !== roster.length} onClick={() => {try {localStorage.setItem(key+s.id,JSON.stringify(marks)); setStatus("Attendance saved on this device.");} catch {setStatus("Could not save. Check browser storage and retry.");}}}><Check size={16}/>Save attendance</button><p role="status">{status}</p></div>}
  </article>;
}

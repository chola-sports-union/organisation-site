import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import logoImage from "figma:asset/c99ae1da33620770f0b3857576d2e7512ef1ce15.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Programs", path: "/programs" },
  { name: "Gallery", path: "/gallery" },
  { name: "Order Kit", path: "/order-kit" },
  { name: "Contact", path: "/contact" },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-sm px-2 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff995d] ${
    isActive ? "text-[#ff995d]" : "text-slate-200 hover:text-white"
  }`;

export function Navbar() {
  const location = useLocation();
  const [openLocation, setOpenLocation] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuOpen = openLocation === location.key;
  const closeMenu = () => setOpenLocation(null);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#101723]/98 print:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:px-6 lg:h-20 lg:gap-8 lg:px-8">
        <Link to="/" onClick={closeMenu} className="mr-auto flex shrink-0 items-center gap-2 font-bold text-white">
          <img src={logoImage} alt="" className="size-9 object-contain lg:size-12" />
          <span className="text-lg tracking-tight">Chola FC</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex xl:gap-4">
          {navLinks.map(({ name, path }) => (
            <NavLink key={path} to={path} end className={navLinkClass}>{name}</NavLink>
          ))}
        </nav>

        <Link
          to="/join"
          onClick={closeMenu}
          className="inline-flex min-h-11 items-center rounded-md bg-[#ff914d] px-4 text-sm font-bold text-[#101723] hover:bg-[#ffad78] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff995d]"
        >
          Join Chola FC
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setOpenLocation(menuOpen ? null : location.key)}
          className="grid size-11 shrink-0 place-items-center rounded-md border border-white/20 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff995d] lg:hidden"
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={menuOpen ? "grid max-h-[calc(100dvh-4rem)] gap-1 overflow-y-auto border-t border-white/10 px-4 py-3 lg:hidden" : "hidden"}
      >
        {navLinks.map(({ name, path }) => (
          <NavLink key={path} to={path} end onClick={closeMenu} className={navLinkClass}>{name}</NavLink>
        ))}
      </nav>
    </header>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "@/assets/logo.svg";
import { isGerman } from "@/i18n";
import { BOOK_A_PILOT_PATH } from "@/data/company";

const navLinks = [
  { label: "Products", to: "/platform" },
  { label: "Flexible parts", to: "/flexible-parts" },
  { label: "Pilots", to: "/pilots" },
  { label: "Investors", to: "/investors" },
  { label: "Team", to: "/team" },
  { label: "Careers", to: "/careers" },
  { label: "Blog", to: "/blog" },
];

export const BOOK_A_PILOT = BOOK_A_PILOT_PATH;

/** Same page in the other language. A full page load, because each language has its own entry point. */
function LanguageSwitch({ className = "" }: { className?: string }) {
  const { pathname, search, hash } = useLocation();
  const rest = `${pathname}${search}${hash}`;
  return (
    <span className={`inline-flex items-center rounded-full border border-border p-0.5 text-[13px] font-semibold ${className}`}>
      {[
        { code: "DE", lang: "de", name: "Deutsch", href: `/de${rest}`, on: isGerman() },
        { code: "EN", lang: "en", name: "English", href: rest, on: !isGerman() },
      ].map((l) => (
        <a
          key={l.code}
          href={l.href}
          hrefLang={l.lang}
          lang={l.lang}
          data-language
          aria-label={l.name}
          aria-current={l.on ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 ${l.on ? "bg-secondary text-primary" : "text-muted-foreground hover:text-primary"}`}
        >
          {l.code}
        </a>
      ))}
    </span>
  );
}

/** The logo is drawn for light backgrounds. */
export function Logo({ className = "h-12" }: { className?: string }) {
  return <img src={logo} alt="CloudBee Robotics" width={18432} height={6108} className={`${className} w-auto`} />;
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setIsOpen(false), [location.pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="section-container">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link to="/" aria-label="CloudBee Robotics home">
            <Logo className="h-12 lg:h-14" />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-primary"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitch />
            <Link to={BOOK_A_PILOT} className="btn-pilot">
              Book a pilot
            </Link>
          </div>

          <LanguageSwitch className="ml-auto mr-2 lg:hidden" />
          <button className="p-2 text-foreground lg:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" aria-expanded={isOpen}>
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-border bg-white lg:hidden"
          >
            <div className="section-container flex flex-col gap-1 py-5">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-3 text-sm font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to={BOOK_A_PILOT} className="btn-pilot mt-2 w-full" onClick={() => setIsOpen(false)}>
                Book a pilot
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

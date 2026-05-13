import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#020617] text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm font-semibold text-white">Skolaris AI</p>
        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <Link to="/" className="hover:text-sky-300">
            Home
          </Link>
          <Link to="/dashboard" className="hover:text-sky-300">
            Check eligibility
          </Link>
          <Link to="/scholarships" className="hover:text-sky-300">
            Scholarship library
          </Link>
          <Link to="/admin" className="hover:text-sky-300">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

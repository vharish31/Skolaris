import { Link } from "react-router-dom";

export function BrandLogo({
  className = "",
  textClassName = "text-white",
}: {
  className?: string;
  textClassName?: string;
}) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/skolaris-logo.png"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 shrink-0 rounded-full object-contain ring-1 ring-white/15 sm:h-10 sm:w-10"
        decoding="async"
      />
      <span className={`text-base font-semibold tracking-tight ${textClassName}`}>Skolaris AI</span>
    </Link>
  );
}

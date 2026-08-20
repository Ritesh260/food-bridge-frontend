import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Button({
  children,
  href,
  variant = "primary",
  size = "medium",
  showArrow = false,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}) {
  const baseStyles =
    "group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary:
      "bg-[#166534] text-white shadow-[0_7px_18px_rgba(22,101,52,0.15)] hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_10px_24px_rgba(22,101,52,0.22)]",

    secondary:
      "bg-[#22C55E] text-white shadow-[0_7px_18px_rgba(34,197,94,0.15)] hover:-translate-y-0.5 hover:bg-[#16A34A] hover:shadow-[0_10px_24px_rgba(34,197,94,0.22)]",

    outline:
      "border border-[#C9D8CC] bg-white text-[#166534] hover:-translate-y-0.5 hover:border-[#166534] hover:bg-[#F3FAF4]",

    light:
      "bg-white text-[#166534] shadow-[0_7px_18px_rgba(20,50,28,0.08)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(20,50,28,0.12)]",

    soft:
      "bg-[#DCFCE7] text-[#166534] hover:bg-[#BBF7D0]",
  };

  const sizes = {
    small: "min-h-10 px-4 text-xs",
    medium: "min-h-12 px-5 text-sm",
    large: "min-h-14 px-7 text-[15px]",
  };

  const buttonClassName = [
    baseStyles,
    variants[variant] || variants.primary,
    sizes[size] || sizes.medium,
    className,
  ].join(" ");

  const content = (
    <>
      <span>{children}</span>

      {showArrow && (
        <ArrowRight
          size={17}
          strokeWidth={2.2}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={buttonClassName}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClassName}
    >
      {content}
    </button>
  );
}
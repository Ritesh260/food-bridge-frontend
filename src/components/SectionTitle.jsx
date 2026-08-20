export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  const isLeft = align === "left";

  return (
    <div
      className={`max-w-[760px] ${
        isLeft
          ? "text-left"
          : "mx-auto text-center"
      }`}
    >

      {/* Eyebrow */}

      {eyebrow && (
        <div className="mb-3 flex items-center gap-2.5">
          
          <span className="h-[2px] w-6 rounded-full bg-[#22C55E]" />

          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
            {eyebrow}
          </span>

        </div>
      )}

      {/* Title */}

      <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.035em] text-[#17221B] sm:text-[36px] md:text-[42px]">
        {title}
      </h2>

      {/* Description */}

      {description && (
        <p className="mt-4 max-w-[650px] text-[14px] leading-7 text-[#69756D] sm:text-[15px] md:text-[16px]">
          {description}
        </p>
      )}

    </div>
  );
}
type IconProps = {
  name: string;
  className?: string;
  filled?: boolean;
  weight?: number;
  opticalSize?: number;
  /** Explicit pixel font-size; wins over Material Symbols CSS default */
  size?: number;
  "aria-hidden"?: boolean | "true" | "false";
  "aria-label"?: string;
};

export default function Icon({
  name,
  className = "",
  filled = false,
  weight = 400,
  opticalSize = 24,
  size,
  "aria-hidden": ariaHidden = true,
  "aria-label": ariaLabel,
}: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontSize: size,
        lineHeight: size ? 1 : undefined,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${opticalSize}`,
      }}
      aria-hidden={ariaHidden}
      aria-label={ariaLabel}
    >
      {name}
    </span>
  );
}

import Icon from "@/components/Icon";

export default function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-md bg-primary text-on-primary shadow-sm ${className}`}
      aria-hidden
    >
      <Icon name="layers" className="text-[22px]" />
    </span>
  );
}

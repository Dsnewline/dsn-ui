import Image from "next/image";
import { cn } from "@dsnewline/utils";

export function Logo({
  className,
  showWordmark = true,
  size = 28,
}: {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}) {
  return (
    <span className={cn("inline-flex h-7 items-center gap-2.5 leading-none", className)}>
      <Image
        src="/logo.png"
        alt="DSN UI"
        width={size}
        height={size}
        className="block size-[28px] rounded-[7px] object-cover"
        style={{ width: size, height: size }}
        priority
      />
      {showWordmark ? (
        <span className="text-[15px] font-semibold leading-none tracking-tight text-foreground">
          DSN <span className="font-medium text-muted-foreground">UI</span>
        </span>
      ) : null}
    </span>
  );
}

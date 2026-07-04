import { cn } from "@/lib/utils";
import { AVATAR_STYLES } from "@/lib/constants";
import type { AvatarStyle } from "@/types";

interface AvatarProps {
  style: AvatarStyle;
  size?: number;
  className?: string;
  ring?: boolean;
}

// 头像渲染：渐变底 + 风格 emoji
export default function Avatar({
  style,
  size = 40,
  className,
  ring = false,
}: AvatarProps) {
  const meta = AVATAR_STYLES.find((s) => s.key === style) ?? AVATAR_STYLES[0];
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-medium text-white shadow-md",
        ring && "ring-2 ring-white/70",
        className
      )}
      style={{
        width: size,
        height: size,
        background: meta.gradient,
        fontSize: size * 0.5,
        lineHeight: 1,
      }}
      aria-label={meta.label}
    >
      <span style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.25))" }}>
        {meta.emoji}
      </span>
    </div>
  );
}

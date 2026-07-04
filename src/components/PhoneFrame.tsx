import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
  width?: number;
}

// 手机外框，用于包裹聊天预览界面
const PhoneFrame = forwardRef<HTMLDivElement, PhoneFrameProps>(
  ({ children, className, width = 300 }, ref) => {
    const height = Math.round(width * (19.5 / 9));
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-[2.2rem] border-[7px] border-[#0a0a14] bg-[#0a0a14] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.06)]",
          className
        )}
        style={{ width, height }}
      >
        {/* 听筒 */}
        <div className="absolute left-1/2 top-2 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/15" />
        <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
          {children}
        </div>
      </div>
    );
  }
);

PhoneFrame.displayName = "PhoneFrame";
export default PhoneFrame;

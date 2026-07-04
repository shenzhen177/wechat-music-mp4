import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import Avatar from "@/components/Avatar";
import type { AvatarStyle, BubbleAlign } from "@/types";

interface ChatBubbleProps {
  content: string;
  align: BubbleAlign;
  avatarStyle: AvatarStyle;
  roleName?: string;
  // 是否在气泡外包裹外层（用于截图捕获时保持纯净）
  showName?: boolean;
}

// 微信原生风格聊天气泡
const ChatBubble = forwardRef<HTMLDivElement, ChatBubbleProps>(
  ({ content, align, avatarStyle, roleName, showName = false }, ref) => {
    const isRight = align === "right";
    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full items-start gap-2 px-3 py-1.5",
          isRight ? "flex-row-reverse" : "flex-row"
        )}
      >
        <Avatar style={avatarStyle} size={38} />
        <div
          className={cn(
            "flex max-w-[68%] flex-col",
            isRight ? "items-end" : "items-start"
          )}
        >
          {showName && roleName && (
            <span className="mb-0.5 px-1 text-[10px] text-gray-400">
              {roleName}
            </span>
          )}
          <div className="relative">
            {/* 气泡小尖角 */}
            <span
              className={cn(
                "absolute top-3 h-0 w-0 border-y-[6px] border-y-transparent",
                isRight
                  ? "right-[-5px] border-l-[6px] border-l-[#95EC69]"
                  : "left-[-5px] border-r-[6px] border-r-white"
              )}
            />
            <div
              className={cn(
                "relative whitespace-pre-wrap break-words rounded-md px-3 py-2 text-[15px] leading-[1.45]",
                isRight
                  ? "bg-[#95EC69] text-black"
                  : "bg-white text-black"
              )}
            >
              {content}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ChatBubble.displayName = "ChatBubble";
export default ChatBubble;

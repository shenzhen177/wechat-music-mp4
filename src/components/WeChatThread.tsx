import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, MoreHorizontal } from "lucide-react";
import type { Message, Role } from "@/types";
import ChatBubble from "@/components/ChatBubble";

interface WeChatThreadProps {
  messages: Message[];
  roles: Role[];
  // 高亮某条消息（素材导出用）
  highlightId?: string;
  // 仅渲染单条消息（截图模式）
  singleMessageId?: string;
  className?: string;
}

// 微信原生聊天界面容器
const WeChatThread = forwardRef<HTMLDivElement, WeChatThreadProps>(
  ({ messages, roles, highlightId, singleMessageId, className }, ref) => {
    const roleMap = new Map(roles.map((r) => [r.id, r]));
    const visible = singleMessageId
      ? messages.filter((m) => m.id === singleMessageId)
      : messages;

    return (
      <div
        ref={ref}
        className={cn(
          "flex h-full w-full flex-col bg-[#EDEDED] text-black",
          className
        )}
      >
        {/* 顶部导航栏 */}
        <div className="flex items-center justify-between border-b border-black/5 bg-[#EDEDED] px-3 py-2.5">
          <ChevronLeft className="h-5 w-5 text-black" />
          <span className="text-[15px] font-medium text-black">
            {singleMessageId ? "单条截图" : "聊天"}
          </span>
          <MoreHorizontal className="h-5 w-5 text-black" />
        </div>

        {/* 消息列表 */}
        <div className="flex-1 space-y-1 overflow-y-auto px-1 py-3">
          {visible.map((m) => {
            const role = roleMap.get(m.roleId);
            if (!role) return null;
            const isHighlight = highlightId === m.id;
            return (
              <div
                key={m.id}
                className={cn(
                  "transition-all duration-300",
                  isHighlight && "ring-2 ring-wechat-500 ring-offset-1",
                  highlightId && !isHighlight && "opacity-40"
                )}
              >
                <ChatBubble
                  content={m.content}
                  align={role.align}
                  avatarStyle={role.avatarStyle}
                  roleName={role.name}
                  showName
                />
              </div>
            );
          })}
          {visible.length === 0 && (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              暂无对话内容
            </div>
          )}
        </div>
      </div>
    );
  }
);

WeChatThread.displayName = "WeChatThread";
export default WeChatThread;

import { forwardRef } from "react";
import ChatBubble from "@/components/ChatBubble";
import type { Message, Role } from "@/types";

interface SingleBubbleShotProps {
  message: Message;
  role: Role;
  // 裁剪边距（px）
  padding: number;
}

// 单条聊天气泡截图：白底微信聊天背景 + 可调边距
// 该节点用于 html2canvas 捕获，需保持纯净渲染
const SingleBubbleShot = forwardRef<HTMLDivElement, SingleBubbleShotProps>(
  ({ message, role, padding }, ref) => {
    return (
      <div
        ref={ref}
        style={{
          background: "#EDEDED",
          padding: `${padding}px`,
          width: 360,
          display: "inline-block",
        }}
      >
        <ChatBubble
          content={message.content}
          align={role.align}
          avatarStyle={role.avatarStyle}
          roleName={role.name}
          showName
        />
      </div>
    );
  }
);

SingleBubbleShot.displayName = "SingleBubbleShot";
export default SingleBubbleShot;

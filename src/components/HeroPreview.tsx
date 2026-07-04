import { motion } from "framer-motion";
import { Music2, Sparkles } from "lucide-react";
import PhoneFrame from "@/components/PhoneFrame";
import WeChatThread from "@/components/WeChatThread";
import { useProjectStore } from "@/store/useProjectStore";

// Hero 区动画手机预览：聊天界面 + 浮动音符 + 卡点波纹
export default function HeroPreview() {
  const messages = useProjectStore((s) => s.project.messages);
  const roles = useProjectStore((s) => s.project.roles);
  const previewMessages = messages.slice(0, 4);

  return (
    <div className="relative">
      {/* 辉光底盘 */}
      <div className="absolute -inset-8 -z-10 rounded-full bg-wechat-500/20 blur-3xl" />
      <div className="absolute -right-10 top-10 -z-10 h-40 w-40 rounded-full bg-ember-500/20 blur-3xl" />

      {/* 浮动音符装饰 */}
      <motion.div
        className="absolute -left-6 top-16 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-wechat-500/90 text-white shadow-glow"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Music2 className="h-5 w-5" />
      </motion.div>
      <motion.div
        className="absolute -right-4 top-40 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-ember-500/90 text-white shadow-lg"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      >
        <Sparkles className="h-4 w-4" />
      </motion.div>
      <motion.div
        className="absolute -left-2 bottom-20 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-wechat-400 backdrop-blur"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        <Music2 className="h-4 w-4" />
      </motion.div>

      {/* 手机框 */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <PhoneFrame width={280}>
          <WeChatThread messages={previewMessages} roles={roles} />
        </PhoneFrame>
      </motion.div>

      {/* 卡点节拍波纹 */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
        <div className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wechat-400 opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-wechat-500" />
        </div>
      </div>
    </div>
  );
}

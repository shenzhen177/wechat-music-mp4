import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { TRANSITIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useProjectStore } from "@/store/useProjectStore";
import type { TransitionType } from "@/types";

// 过渡动画选择器：每张卡片含动画演示
export default function TransitionSelector() {
  const current = useProjectStore((s) => s.project.config.transition);
  const setTransition = useProjectStore((s) => s.setTransition);

  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-white">过渡动画</h3>
        <span className="text-xs text-white/40">点击选择</span>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {TRANSITIONS.map((t) => {
          const active = current === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTransition(t.key as TransitionType)}
              className={cn(
                "group relative overflow-hidden rounded-xl border p-3 text-left transition",
                active
                  ? "border-wechat-400 bg-wechat-500/10"
                  : "border-white/8 bg-ink-950/40 hover:border-white/20"
              )}
            >
              {/* 动画演示块 */}
              <div className="mb-3 flex h-14 items-center justify-center overflow-hidden rounded-lg bg-ink-950/60">
                <TransitionDemo type={t.key as TransitionType} active={active} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white">{t.label}</span>
                {active && (
                  <Check className="h-3.5 w-3.5 text-wechat-400" />
                )}
              </div>
              <p className="mt-0.5 text-[10px] text-white/40">{t.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 动画演示：根据类型循环播放一个小方块动画
function TransitionDemo({
  type,
  active,
}: {
  type: TransitionType;
  active: boolean;
}) {
  const demos: Record<
    TransitionType,
    { animate: Record<string, number[]>; transition: Record<string, unknown> }
  > = {
    fade: {
      animate: { opacity: [0, 1, 1, 0] },
      transition: { duration: 1.6, repeat: Infinity, times: [0, 0.3, 0.7, 1] },
    },
    slide: {
      animate: { x: [-20, 0, 0, 20] },
      transition: { duration: 1.6, repeat: Infinity, times: [0, 0.3, 0.7, 1] },
    },
    zoom: {
      animate: { scale: [0.4, 1, 1, 0.4] },
      transition: { duration: 1.6, repeat: Infinity, times: [0, 0.3, 0.7, 1] },
    },
    flip: {
      animate: { rotateY: [90, 0, 0, 90] },
      transition: { duration: 1.6, repeat: Infinity, times: [0, 0.3, 0.7, 1] },
    },
    none: {
      animate: { opacity: [0.3, 1, 1, 0.3] },
      transition: { duration: 0.8, repeat: Infinity },
    },
  };

  const v = demos[type];
  return (
    <motion.div
      animate={active ? v.animate : { opacity: 0.5 }}
      transition={active ? (v.transition as never) : { duration: 0.3 }}
      className="h-7 w-7 rounded-md bg-gradient-to-br from-wechat-400 to-wechat-600"
      style={{ transformStyle: "preserve-3d" }}
    />
  );
}

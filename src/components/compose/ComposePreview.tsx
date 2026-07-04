import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, Music2 } from "lucide-react";
import ChatBubble from "@/components/ChatBubble";
import { useProjectStore } from "@/store/useProjectStore";
import type { TransitionType } from "@/types";

// 合成预览：循环播放气泡序列 + 卡点时间轴
export default function ComposePreview() {
  const messages = useProjectStore((s) => s.project.messages);
  const roles = useProjectStore((s) => s.project.roles);
  const transition = useProjectStore((s) => s.project.config.transition);
  const bpm = useProjectStore((s) => s.project.config.audioConfig.bpm);

  const [playing, setPlaying] = useState(true);
  const [index, setIndex] = useState(0);

  // 卡点间隔（基于 BPM）
  const interval = Math.round(60000 / bpm);

  useEffect(() => {
    if (!playing || messages.length === 0) return;
    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % messages.length);
    }, interval);
    return () => clearTimeout(timer);
  }, [playing, index, messages.length, interval]);

  useEffect(() => {
    if (index >= messages.length) setIndex(0);
  }, [messages.length, index]);

  const roleMap = new Map(roles.map((r) => [r.id, r]));
  const current = messages[index];
  const role = current ? roleMap.get(current.roleId) : undefined;

  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-white">合成预览</h3>
        <span className="chip">
          <Music2 className="h-3 w-3" />
          {bpm} BPM
        </span>
      </div>

      {/* 预览舞台 */}
      <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-xl bg-[#EDEDED]">
        {/* 节拍波纹 */}
        {playing && (
          <span
            key={index}
            className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-full bg-wechat-500/30"
          />
        )}

        <AnimatePresence mode="wait">
          {current && role && (
            <motion.div
              key={current.id}
              initial={getInitial(transition)}
              animate={getAnimate(transition)}
              exit={getExit(transition)}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{ transformStyle: "preserve-3d", width: 360 }}
              className="relative z-10"
            >
              <ChatBubble
                content={current.content}
                align={role.align}
                avatarStyle={role.avatarStyle}
                roleName={role.name}
                showName
              />
            </motion.div>
          )}
        </AnimatePresence>

        {!current && (
          <div className="text-sm text-gray-400">暂无可预览的对话</div>
        )}

        {/* 进度序号 */}
        <div className="absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          {index + 1} / {messages.length}
        </div>
      </div>

      {/* 时间轴 */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-[11px] text-white/40">
          <span>时间轴 · 卡点对齐</span>
          <span>
            {((index + 1) * (interval / 1000)).toFixed(1)}s /{" "}
            {(messages.length * (interval / 1000)).toFixed(1)}s
          </span>
        </div>
        <div className="flex gap-1">
          {messages.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setIndex(i)}
              className="group relative h-8 flex-1 overflow-hidden rounded-md bg-white/5"
            >
              <div
                className={`absolute inset-0 transition-all ${
                  i <= index
                    ? "bg-gradient-to-t from-wechat-600 to-wechat-400"
                    : "bg-white/5"
                }`}
              />
              {/* 卡点标记 */}
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-ember-500" />
              {i === index && (
                <motion.span
                  layoutId="playhead"
                  className="absolute inset-0 ring-2 ring-inset ring-white/60"
                />
              )}
            </button>
          ))}
        </div>

        {/* 控制条 */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            onClick={() => setIndex((i) => (i - 1 + messages.length) % messages.length)}
            className="rounded-full border border-white/10 p-2 text-white/60 transition hover:text-white"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-wechat-500 text-white shadow-glow-sm transition hover:bg-wechat-400"
          >
            {playing ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="h-5 w-5 translate-x-0.5" />
            )}
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % messages.length)}
            className="rounded-full border border-white/10 p-2 text-white/60 transition hover:text-white"
          >
            <SkipBack className="h-4 w-4 rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}

// 各过渡动画的进出场参数
function getInitial(t: TransitionType) {
  switch (t) {
    case "fade":
      return { opacity: 0 };
    case "slide":
      return { opacity: 0, x: 80 };
    case "zoom":
      return { opacity: 0, scale: 0.4 };
    case "flip":
      return { opacity: 0, rotateY: 90 };
    case "none":
    default:
      return { opacity: 0 };
  }
}
function getAnimate(t: TransitionType) {
  return t === "none"
    ? { opacity: 1 }
    : { opacity: 1, x: 0, scale: 1, rotateY: 0 };
}
function getExit(t: TransitionType) {
  switch (t) {
    case "fade":
      return { opacity: 0 };
    case "slide":
      return { opacity: 0, x: -80 };
    case "zoom":
      return { opacity: 0, scale: 1.6 };
    case "flip":
      return { opacity: 0, rotateY: -90 };
    case "none":
    default:
      return { opacity: 0 };
  }
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Loader2,
  Film,
  Gauge,
  Monitor,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import TransitionSelector from "@/components/compose/TransitionSelector";
import AudioConfigForm from "@/components/compose/AudioConfigForm";
import ComposePreview from "@/components/compose/ComposePreview";
import { useProjectStore } from "@/store/useProjectStore";
import { RESOLUTION_PRESETS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Compose() {
  const navigate = useNavigate();
  const config = useProjectStore((s) => s.project.config);
  const setResolution = useProjectStore((s) => s.setResolution);
  const setFps = useProjectStore((s) => s.setFps);
  const messages = useProjectStore((s) => s.project.messages);

  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"idle" | "composing" | "done">("idle");

  // 模拟视频合成（预留接口 Mock）
  const handleCompose = () => {
    setPhase("composing");
    setProgress(0);
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setPhase("done");
          return 100;
        }
        return p + 4;
      });
    }, 90);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
      <PageHeader
        eyebrow="STEP 03 · 视频合成"
        title={
          <>
            合成<span className="text-wechat-400">卡点短视频</span>
          </>
        }
        description="选择过渡动画，配置卡点音频接口（预留），设置视频参数，预览后一键合成导出完整短视频。"
        actions={
          phase === "done" ? (
            <button className="btn-primary">
              <Download className="h-4 w-4" />
              下载视频
            </button>
          ) : (
            <button
              onClick={() => navigate("/")}
              className="btn-ghost"
            >
              返回工作台
            </button>
          )
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* 左栏：配置 */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <TransitionSelector />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <AudioConfigForm />
          </motion.div>

          {/* 视频参数 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="rounded-2xl border border-white/8 bg-white/[0.03] p-5"
          >
            <div className="mb-4 flex items-center gap-2">
              <Film className="h-4 w-4 text-wechat-400" />
              <h3 className="font-semibold text-white">视频参数</h3>
            </div>

            <div className="space-y-4">
              {/* 分辨率 */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-white/45">
                  <Monitor className="h-3 w-3" />
                  分辨率
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {RESOLUTION_PRESETS.map((p) => {
                    const active =
                      config.resolution.width === p.width &&
                      config.resolution.height === p.height;
                    return (
                      <button
                        key={p.label}
                        onClick={() => setResolution(p.width, p.height)}
                        className={cn(
                          "rounded-lg border px-2 py-2 text-[11px] font-medium transition",
                          active
                            ? "border-wechat-400 bg-wechat-500/15 text-wechat-400"
                            : "border-white/8 text-white/50 hover:border-white/20"
                        )}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 帧率 */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-white/45">
                  <Gauge className="h-3 w-3" />
                  帧率 FPS
                </label>
                <div className="flex gap-2">
                  {[24, 30, 60].map((fps) => (
                    <button
                      key={fps}
                      onClick={() => setFps(fps)}
                      className={cn(
                        "flex-1 rounded-lg border py-2 text-sm font-medium transition",
                        config.fps === fps
                          ? "border-wechat-400 bg-wechat-500/15 text-wechat-400"
                          : "border-white/8 text-white/50 hover:border-white/20"
                      )}
                    >
                      {fps}
                    </button>
                  ))}
                </div>
              </div>

              {/* 合成摘要 */}
              <div className="rounded-xl border border-white/8 bg-ink-950/40 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/45">预计时长</span>
                  <span className="font-mono text-white">
                    {(messages.length * (60000 / config.audioConfig.bpm) / 1000).toFixed(1)}s
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className="text-white/45">分辨率</span>
                  <span className="font-mono text-white">
                    {config.resolution.width}×{config.resolution.height}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className="text-white/45">截图数</span>
                  <span className="font-mono text-white">{messages.length}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 右栏：预览 + 合成 */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ComposePreview />
          </motion.div>

          {/* 合成控制 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-white/8 bg-gradient-to-br from-ink-800/60 to-ink-950 p-6"
          >
            {phase === "idle" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-wechat-500/15">
                    <Sparkles className="h-5 w-5 text-wechat-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">准备合成</h3>
                    <p className="text-xs text-white/45">
                      点击下方按钮，将截图与卡点音频合成为完整短视频
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleCompose}
                  disabled={messages.length === 0}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Film className="h-4 w-4" />
                  开始合成视频
                </button>
                {messages.length === 0 && (
                  <p className="text-center text-[11px] text-ember-400">
                    请先在对话编辑页添加对话内容
                  </p>
                )}
              </div>
            )}

            {phase === "composing" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-wechat-400" />
                    <span className="text-sm font-medium text-white">
                      正在合成视频…
                    </span>
                  </div>
                  <span className="font-mono text-sm text-wechat-400">
                    {progress}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-wechat-500 to-wechat-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-[11px] text-white/40">
                  渲染帧序列 · 对齐音频节拍 · 编码输出
                </p>
              </div>
            )}

            {phase === "done" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-wechat-500/20">
                    <CheckCircle2 className="h-5 w-5 text-wechat-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">合成完成</h3>
                    <p className="text-xs text-white/45">
                      视频已生成，可下载或重新合成
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-primary flex-1">
                    <Download className="h-4 w-4" />
                    下载 MP4
                  </button>
                  <button
                    onClick={() => setPhase("idle")}
                    className="btn-ghost"
                  >
                    重新合成
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

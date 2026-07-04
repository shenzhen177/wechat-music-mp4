import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Music2,
  Plug,
  Eye,
  EyeOff,
  Radio,
  Loader2,
  Check,
  AlertCircle,
} from "lucide-react";
import { useProjectStore } from "@/store/useProjectStore";
import { MUSIC_STYLES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Status = "idle" | "testing" | "ok" | "warn";

// 音频 API 配置表单（预留接口）
export default function AudioConfigForm() {
  const config = useProjectStore((s) => s.project.config.audioConfig);
  const setAudioConfig = useProjectStore((s) => s.setAudioConfig);
  const messageCount = useProjectStore((s) => s.project.messages.length);

  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [statusMsg, setStatusMsg] = useState("");

  // 模拟接口连通性测试（预留接口 Mock）
  const testConnection = () => {
    if (!config.endpoint) {
      setStatus("warn");
      setStatusMsg("尚未配置 API 地址，当前使用本地 Mock 节拍");
      return;
    }
    setStatus("testing");
    setStatusMsg("");
    setTimeout(() => {
      setStatus("ok");
      setStatusMsg(
        `连接成功，已对齐 ${messageCount} 个卡点到 ${config.bpm} BPM 节拍`
      );
    }, 1100);
  };

  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Music2 className="h-4 w-4 text-wechat-400" />
          <h3 className="font-semibold text-white">音频预留接口</h3>
        </div>
        <span className="chip">
          <Radio className="h-3 w-3" />
          预留 API
        </span>
      </div>

      <div className="space-y-3">
        {/* 接口地址 */}
        <Field label="API 地址 (Endpoint)">
          <input
            value={config.endpoint}
            onChange={(e) => setAudioConfig({ endpoint: e.target.value })}
            placeholder="https://api.example.com/v1/beat-audio"
            className="input"
          />
        </Field>

        {/* 密钥 */}
        <Field label="API Key">
          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={config.apiKey}
              onChange={(e) => setAudioConfig({ apiKey: e.target.value })}
              placeholder="sk-..."
              className="input pr-10"
            />
            <button
              onClick={() => setShowKey((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
            >
              {showKey ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </Field>

        {/* BPM + 时长 */}
        <div className="grid grid-cols-2 gap-3">
          <Field label="节拍 BPM">
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={60}
                max={180}
                step={5}
                value={config.bpm}
                onChange={(e) =>
                  setAudioConfig({ bpm: Number(e.target.value) })
                }
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/10 accent-wechat-500"
              />
              <span className="w-10 text-right font-mono text-sm text-wechat-400">
                {config.bpm}
              </span>
            </div>
          </Field>
          <Field label="时长 (秒)">
            <input
              type="number"
              min={1}
              max={120}
              value={config.duration}
              onChange={(e) =>
                setAudioConfig({ duration: Number(e.target.value) })
              }
              className="input"
            />
          </Field>
        </div>

        {/* 音乐风格 */}
        <Field label="音乐风格">
          <div className="flex flex-wrap gap-2">
            {MUSIC_STYLES.map((s) => (
              <button
                key={s}
                onClick={() => setAudioConfig({ style: s })}
                className={cn(
                  "rounded-pill border px-3 py-1 text-xs transition",
                  config.style === s
                    ? "border-wechat-400 bg-wechat-500/15 text-wechat-400"
                    : "border-white/10 text-white/50 hover:border-white/25 hover:text-white"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </Field>

        {/* 测试连接 */}
        <button
          onClick={testConnection}
          disabled={status === "testing"}
          className="btn-ghost w-full"
        >
          {status === "testing" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plug className="h-4 w-4" />
          )}
          测试接口连通性
        </button>

        {/* 状态提示 */}
        <AnimatePresence>
          {status !== "idle" && statusMsg && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={cn(
                "flex items-start gap-2 rounded-lg border p-3 text-xs",
                status === "ok" &&
                  "border-wechat-400/30 bg-wechat-500/10 text-wechat-300",
                status === "warn" &&
                  "border-ember-400/30 bg-ember-500/10 text-ember-300"
              )}
            >
              {status === "ok" ? (
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              )}
              <span>{statusMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.6rem;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(7,13,31,0.6);
          padding: 0.5rem 0.75rem;
          font-size: 0.85rem;
          color: #e8edf7;
          outline: none;
          transition: border-color .15s, box-shadow .15s;
        }
        .input:focus {
          border-color: rgba(61,217,136,0.5);
          box-shadow: 0 0 0 2px rgba(7,193,96,0.18);
        }
        .input::placeholder { color: rgba(255,255,255,0.25); }
      `}</style>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-white/45">
        {label}
      </span>
      {children}
    </label>
  );
}

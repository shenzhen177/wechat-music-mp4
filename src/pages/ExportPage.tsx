import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Package,
  Image as ImageIcon,
  Sliders,
  Loader2,
  Layers,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SingleBubbleShot from "@/components/SingleBubbleShot";
import ChatBubble from "@/components/ChatBubble";
import { useProjectStore } from "@/store/useProjectStore";
import { captureNode, downloadDataUrl, downloadAsZip } from "@/lib/capture";

export default function ExportPage() {
  const navigate = useNavigate();
  const messages = useProjectStore((s) => s.project.messages);
  const roles = useProjectStore((s) => s.project.roles);

  const [padding, setPadding] = useState(24);
  const [busy, setBusy] = useState<number | "all" | null>(null);
  // 隐藏捕获节点 refs
  const shotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const roleMap = new Map(roles.map((r) => [r.id, r]));

  const handleSingle = async (index: number) => {
    const node = shotRefs.current[index];
    if (!node) return;
    setBusy(index);
    try {
      const url = await captureNode(node, 2);
      downloadDataUrl(url, `chat_${String(index + 1).padStart(2, "0")}.png`);
    } finally {
      setBusy(null);
    }
  };

  const handleAll = async () => {
    setBusy("all");
    try {
      const items = [];
      for (let i = 0; i < messages.length; i++) {
        const node = shotRefs.current[i];
        if (!node) continue;
        const url = await captureNode(node, 2);
        items.push({
          filename: `chat_${String(i + 1).padStart(2, "0")}.png`,
          dataUrl: url,
        });
      }
      await downloadAsZip(items, "wechat-chat-shots.zip");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
      <PageHeader
        eyebrow="STEP 02 · 素材导出"
        title={
          <>
            裁剪并<span className="text-wechat-400">导出气泡截图</span>
          </>
        }
        description="每条对话按边界自动裁剪为独立气泡截图，可调整边距，单张下载或批量打包导出，用于后续视频拼接。"
        actions={
          <button
            onClick={() => navigate("/compose")}
            className="btn-primary group"
          >
            下一步：视频合成
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        }
      />

      {/* 工具栏 */}
      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
        <div className="flex items-center gap-3">
          <Sliders className="h-4 w-4 text-wechat-400" />
          <span className="text-sm text-white/70">裁剪边距</span>
          <input
            type="range"
            min={8}
            max={64}
            step={4}
            value={padding}
            onChange={(e) => setPadding(Number(e.target.value))}
            className="h-1.5 w-40 cursor-pointer appearance-none rounded-full bg-white/10 accent-wechat-500"
          />
          <span className="w-12 font-mono text-sm text-wechat-400">
            {padding}px
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className="chip">
            <Layers className="h-3 w-3" />
            {messages.length} 张截图
          </span>
          <button
            onClick={handleAll}
            disabled={busy !== null || messages.length === 0}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy === "all" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Package className="h-4 w-4" />
            )}
            批量打包下载
          </button>
        </div>
      </div>

      {/* 截图网格 */}
      {messages.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 py-20 text-center">
          <ImageIcon className="mb-3 h-10 w-10 text-white/20" />
          <p className="text-white/40">暂无对话内容</p>
          <button
            onClick={() => navigate("/editor")}
            className="btn-ghost mt-4"
          >
            去编辑对话
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {messages.map((m, i) => {
            const role = roleMap.get(m.roleId);
            if (!role) return null;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-xl border border-white/8 bg-ink-950/40 transition hover:border-wechat-400/40"
              >
                {/* 序号角标 */}
                <span className="absolute left-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-black/50 text-[11px] font-bold text-wechat-400 backdrop-blur">
                  {i + 1}
                </span>

                {/* 预览（缩小版） */}
                <div className="flex h-44 items-center justify-center overflow-hidden bg-[#EDEDED] p-2">
                  <div
                    className="origin-top scale-[0.5]"
                    style={{ width: 360 }}
                  >
                    <ChatBubble
                      content={m.content}
                      align={role.align}
                      avatarStyle={role.avatarStyle}
                      roleName={role.name}
                      showName
                    />
                  </div>
                </div>

                {/* 下载按钮 */}
                <div className="flex items-center justify-between border-t border-white/8 px-3 py-2">
                  <span className="truncate text-[11px] text-white/40">
                    {m.content.slice(0, 14)}
                    {m.content.length > 14 ? "…" : ""}
                  </span>
                  <button
                    onClick={() => handleSingle(i)}
                    disabled={busy !== null}
                    className="rounded-lg p-1.5 text-white/50 transition hover:bg-wechat-500/15 hover:text-wechat-400 disabled:opacity-40"
                    title="下载此截图"
                  >
                    {busy === i ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 隐藏的全分辨率捕获区（离屏渲染） */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-[-9999px] top-0 opacity-0"
      >
        {messages.map((m, i) => {
          const role = roleMap.get(m.roleId);
          if (!role) return null;
          return (
            <SingleBubbleShot
              key={m.id}
              ref={(el) => {
                shotRefs.current[i] = el;
              }}
              message={m}
              role={role}
              padding={padding}
            />
          );
        })}
      </div>
    </div>
  );
}

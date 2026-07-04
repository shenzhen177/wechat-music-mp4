import { useState, useEffect } from "react";
import { Wand2, Eraser, FileText } from "lucide-react";
import { useProjectStore } from "@/store/useProjectStore";
import { cn } from "@/lib/utils";

const SAMPLE = `小喵:在吗？今晚的演唱会还去吗 🎵
阿熊:必须去！票我早就抢到了
小喵:太棒了，那我们卡点集合？
阿熊:七点半地铁站见，不见不散！`;

// 把当前消息序列化回 角色:内容 文本
function serializeMessages(): string {
  const { project } = useProjectStore.getState();
  const roleMap = new Map(project.roles.map((r) => [r.id, r]));
  return project.messages
    .map((m) => {
      const role = roleMap.get(m.roleId);
      return role ? `${role.name}:${m.content}` : "";
    })
    .filter(Boolean)
    .join("\n");
}

export default function DialogInput() {
  const parseDialog = useProjectStore((s) => s.parseDialog);
  const clearMessages = useProjectStore((s) => s.clearMessages);
  const messages = useProjectStore((s) => s.project.messages);
  const [text, setText] = useState("");
  const [parsed, setParsed] = useState(false);

  // 首次进入或消息变化时同步文本（仅当未手动编辑时）
  useEffect(() => {
    if (!parsed) {
      setText(serializeMessages());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length, parsed]);

  const handleParse = () => {
    parseDialog(text);
    setParsed(true);
    setTimeout(() => setParsed(false), 1500);
  };

  const handleClear = () => {
    setText("");
    clearMessages();
  };

  const handleSample = () => {
    setText(SAMPLE);
    parseDialog(SAMPLE);
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-wechat-400" />
          <h3 className="font-semibold text-white">对话输入</h3>
        </div>
        <span className="text-xs text-white/40">
          {text.split("\n").filter((l) => l.trim()).length} 行
        </span>
      </div>

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setParsed(false);
        }}
        placeholder={
          "按「角色:内容」格式输入，每行一条：\n小喵:今晚去看电影吗？\n阿熊:好啊，看哪部？"
        }
        className="min-h-[260px] flex-1 resize-none rounded-xl border border-white/8 bg-ink-950/60 p-4 font-mono text-sm leading-relaxed text-mist-50 outline-none transition placeholder:text-white/25 focus:border-wechat-400/50 focus:ring-2 focus:ring-wechat-500/20"
        spellCheck={false}
      />

      <div className="mt-3 flex items-center gap-2">
        <button onClick={handleParse} className="btn-primary flex-1">
          <Wand2 className="h-4 w-4" />
          {parsed ? "已解析" : "解析并预览"}
        </button>
        <button onClick={handleSample} className="btn-ghost">
          示例
        </button>
        <button
          onClick={handleClear}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-pill border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/60 transition hover:border-rose-400/50 hover:text-rose-300"
          )}
        >
          <Eraser className="h-4 w-4" />
          清空
        </button>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-white/35">
        提示：支持中英文冒号，新角色会自动创建并分配默认头像与对齐方向。
      </p>
    </div>
  );
}

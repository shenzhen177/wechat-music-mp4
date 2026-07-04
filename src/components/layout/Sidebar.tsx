import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  MessageSquareText,
  Images,
  Clapperboard,
  Sparkles,
  Download,
} from "lucide-react";

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  step: number;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "工作台", icon: LayoutDashboard, step: 0 },
  { to: "/editor", label: "对话编辑", icon: MessageSquareText, step: 1 },
  { to: "/export", label: "素材导出", icon: Images, step: 2 },
  { to: "/compose", label: "视频合成", icon: Clapperboard, step: 3 },
  { to: "/download", label: "下载源码", icon: Download, step: 0 },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="flex h-full w-[244px] shrink-0 flex-col border-r border-white/8 bg-ink-950/60 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-wechat-500 to-wechat-700 shadow-glow-sm">
          <Sparkles className="h-5 w-5 text-white" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-ember-500 ring-2 ring-ink-950" />
        </div>
        <div className="leading-tight">
          <div className="font-display text-base font-bold tracking-wide text-white">
            ChatBeat
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-wechat-400">
            聊天卡点工具
          </div>
        </div>
      </div>

      {/* 导航 */}
      <nav className="flex-1 space-y-1 px-3 py-3">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
          创作流程
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-wechat-500/15 text-white"
                  : "text-white/55 hover:bg-white/5 hover:text-white"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-wechat-500" />
              )}
              <Icon
                className={cn(
                  "h-[18px] w-[18px] transition-transform group-hover:scale-110",
                  active && "text-wechat-400"
                )}
              />
              <span className="font-medium">{item.label}</span>
              {item.step > 0 && (
                <span
                  className={cn(
                    "ml-auto flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                    active
                      ? "bg-wechat-500 text-white"
                      : "bg-white/8 text-white/40"
                  )}
                >
                  {item.step}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* 底部信息 */}
      <div className="border-t border-white/8 px-5 py-4">
        <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wechat-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-wechat-500" />
            </span>
            <span className="text-xs font-medium text-white/70">
              本地运行中
            </span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-white/40">
            所有数据保存在浏览器本地，断网可用。
          </p>
        </div>
      </div>
    </aside>
  );
}

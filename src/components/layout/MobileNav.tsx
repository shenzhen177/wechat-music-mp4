import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  MessageSquareText,
  Images,
  Clapperboard,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "工作台", icon: LayoutDashboard },
  { to: "/editor", label: "编辑", icon: MessageSquareText },
  { to: "/export", label: "导出", icon: Images },
  { to: "/compose", label: "合成", icon: Clapperboard },
];

// 移动端底部导航
export default function MobileNav() {
  const location = useLocation();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-white/10 bg-ink-950/90 px-2 py-2 backdrop-blur-xl md:hidden">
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
              "flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] transition",
              active ? "text-wechat-400" : "text-white/45"
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trash2, Check, ArrowLeftRight } from "lucide-react";
import { useProjectStore } from "@/store/useProjectStore";
import { AVATAR_STYLES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Avatar from "@/components/Avatar";
import type { AvatarStyle, BubbleAlign, Role } from "@/types";

export default function RoleList() {
  const roles = useProjectStore((s) => s.project.roles);
  const messages = useProjectStore((s) => s.project.messages);
  const addRole = useProjectStore((s) => s.addRole);
  const updateRole = useProjectStore((s) => s.updateRole);
  const removeRole = useProjectStore((s) => s.removeRole);

  const [pickerFor, setPickerFor] = useState<string | null>(null);

  const msgCount = (roleId: string) =>
    messages.filter((m) => m.roleId === roleId).length;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-white">角色管理</h3>
        <span className="text-xs text-white/40">{roles.length} 个角色</span>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {roles.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              count={msgCount(role.id)}
              onPickAvatar={() => setPickerFor(role.id)}
              onUpdate={(patch) => updateRole(role.id, patch)}
              onRemove={() => removeRole(role.id)}
            />
          ))}
        </AnimatePresence>

        {roles.length === 0 && (
          <div className="flex h-32 items-center justify-center text-sm text-white/30">
            暂无角色，点击下方添加
          </div>
        )}
      </div>

      <button
        onClick={() =>
          addRole(`角色${roles.length + 1}`, "robot", roles.length % 2 ? "left" : "right")
        }
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 py-2.5 text-sm text-white/50 transition hover:border-wechat-400/50 hover:text-wechat-400"
      >
        <Plus className="h-4 w-4" />
        添加角色
      </button>

      {/* 头像风格选择弹层 */}
      <AnimatePresence>
        {pickerFor && (
          <AvatarPicker
            current={
              roles.find((r) => r.id === pickerFor)?.avatarStyle ?? "robot"
            }
            onSelect={(style) => {
              updateRole(pickerFor, { avatarStyle: style });
              setPickerFor(null);
            }}
            onClose={() => setPickerFor(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function RoleCard({
  role,
  count,
  onPickAvatar,
  onUpdate,
  onRemove,
}: {
  role: Role;
  count: number;
  onPickAvatar: () => void;
  onUpdate: (patch: Partial<Omit<Role, "id">>) => void;
  onRemove: () => void;
}) {
  const isRight = role.align === "right";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 8 }}
      className="group rounded-xl border border-white/8 bg-ink-950/40 p-3 transition hover:border-white/15"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onPickAvatar}
          className="relative shrink-0 transition hover:scale-105"
          title="点击更换头像风格"
        >
          <Avatar style={role.avatarStyle} size={42} />
          <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-wechat-500 text-[8px] text-white ring-2 ring-ink-950">
            <Check className="h-2.5 w-2.5" />
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <input
            value={role.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className="w-full bg-transparent text-sm font-medium text-white outline-none"
          />
          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-white/40">
            <span>{count} 条消息</span>
            <span className="text-white/20">·</span>
            <span className={isRight ? "text-sky-400" : "text-ember-400"}>
              {isRight ? "靠右（自己）" : "靠左（对方）"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() =>
              onUpdate({ align: isRight ? "left" : "right" })
            }
            className="rounded-lg p-1.5 text-white/40 transition hover:bg-white/5 hover:text-white"
            title="切换对齐方向"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={onRemove}
            className="rounded-lg p-1.5 text-white/40 transition hover:bg-rose-500/10 hover:text-rose-400"
            title="删除角色"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function AvatarPicker({
  current,
  onSelect,
  onClose,
}: {
  current: AvatarStyle;
  onSelect: (style: AvatarStyle) => void;
  onClose: () => void;
}) {
  const aligns: BubbleAlign[] = ["left", "right"];
  const currentAlign = useProjectStore.getState().project.roles.find(
    (r) => r.avatarStyle === current
  )?.align;
  void currentAlign;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.95, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 10 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-ink-900 p-5 shadow-card"
      >
        <h3 className="mb-1 font-display text-lg font-bold text-white">
          选择头像风格
        </h3>
        <p className="mb-4 text-xs text-white/45">
          点击下方任一风格即可应用到此角色
        </p>
        <div className="grid grid-cols-3 gap-3">
          {AVATAR_STYLES.map((s) => (
            <button
              key={s.key}
              onClick={() => onSelect(s.key)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border p-3 transition",
                current === s.key
                  ? "border-wechat-400 bg-wechat-500/10"
                  : "border-white/8 bg-white/[0.02] hover:border-white/20"
              )}
            >
              <Avatar style={s.key} size={48} ring={current === s.key} />
              <span className="text-xs font-medium text-white">{s.label}</span>
              <span className="text-[10px] text-white/40">{s.desc}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

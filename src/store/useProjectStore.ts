import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Project,
  Role,
  Message,
  AvatarStyle,
  BubbleAlign,
  ComposeConfig,
  TransitionType,
  AudioAPIConfig,
} from "@/types";
import {
  createDefaultProject,
  uid,
  AVATAR_STYLES,
} from "@/lib/constants";

interface ProjectState {
  project: Project;
  // 解析"角色名:内容"格式的批量文本
  parseDialog: (raw: string) => void;
  // 角色操作
  addRole: (name: string, avatarStyle: AvatarStyle, align: BubbleAlign) => void;
  updateRole: (id: string, patch: Partial<Omit<Role, "id">>) => void;
  removeRole: (id: string) => void;
  // 消息操作
  addMessage: (roleId: string, content: string) => void;
  updateMessage: (id: string, patch: Partial<Omit<Message, "id">>) => void;
  removeMessage: (id: string) => void;
  clearMessages: () => void;
  // 项目元信息
  setTitle: (title: string) => void;
  resetProject: () => void;
  // 合成配置
  setTransition: (t: TransitionType) => void;
  setResolution: (w: number, h: number) => void;
  setFps: (fps: number) => void;
  setAudioConfig: (patch: Partial<AudioAPIConfig>) => void;
  setComposeConfig: (patch: Partial<ComposeConfig>) => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      project: createDefaultProject(),

      parseDialog: (raw) => {
        const { project } = get();
        const lines = raw
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);

        const roleMap = new Map<string, Role>();
        project.roles.forEach((r) => roleMap.set(r.name, r));

        const messages: Message[] = [];
        let order = 0;

        lines.forEach((line) => {
          const idx = line.indexOf(":");
          const colonIdx = line.indexOf("：");
          // 兼容中英文冒号，取最先出现者
          const splitIdx =
            idx === -1 ? colonIdx : colonIdx === -1 ? idx : Math.min(idx, colonIdx);
          if (splitIdx === -1) return;

          const name = line.slice(0, splitIdx).trim();
          const content = line.slice(splitIdx + 1).trim();
          if (!name || !content) return;

          let role = roleMap.get(name);
          if (!role) {
            // 新角色：根据现有角色数量决定对齐方向与默认头像
            const existingRight = project.roles.some((r) => r.align === "right");
            const align: BubbleAlign = existingRight ? "left" : "right";
            const usedStyles = new Set(project.roles.map((r) => r.avatarStyle));
            const fallbackStyle =
              AVATAR_STYLES.find((s) => !usedStyles.has(s.key))?.key ??
              "robot";
            role = {
              id: uid("role"),
              name,
              avatarStyle: fallbackStyle,
              align,
            };
            roleMap.set(name, role);
          }

          messages.push({
            id: uid("msg"),
            roleId: role.id,
            content,
            order: order++,
          });
        });

        const roles = Array.from(roleMap.values());
        set({
          project: {
            ...project,
            roles: roles.length ? roles : project.roles,
            messages,
          },
        });
      },

      addRole: (name, avatarStyle, align) =>
        set((s) => ({
          project: {
            ...s.project,
            roles: [
              ...s.project.roles,
              { id: uid("role"), name, avatarStyle, align },
            ],
          },
        })),

      updateRole: (id, patch) =>
        set((s) => ({
          project: {
            ...s.project,
            roles: s.project.roles.map((r) =>
              r.id === id ? { ...r, ...patch } : r
            ),
          },
        })),

      removeRole: (id) =>
        set((s) => ({
          project: {
            ...s.project,
            roles: s.project.roles.filter((r) => r.id !== id),
            messages: s.project.messages.filter((m) => m.roleId !== id),
          },
        })),

      addMessage: (roleId, content) =>
        set((s) => ({
          project: {
            ...s.project,
            messages: [
              ...s.project.messages,
              {
                id: uid("msg"),
                roleId,
                content,
                order: s.project.messages.length,
              },
            ],
          },
        })),

      updateMessage: (id, patch) =>
        set((s) => ({
          project: {
            ...s.project,
            messages: s.project.messages.map((m) =>
              m.id === id ? { ...m, ...patch } : m
            ),
          },
        })),

      removeMessage: (id) =>
        set((s) => ({
          project: {
            ...s.project,
            messages: s.project.messages
              .filter((m) => m.id !== id)
              .map((m, i) => ({ ...m, order: i })),
          },
        })),

      clearMessages: () =>
        set((s) => ({ project: { ...s.project, messages: [] } })),

      setTitle: (title) =>
        set((s) => ({ project: { ...s.project, title } })),

      resetProject: () =>
        set({ project: createDefaultProject() }),

      setTransition: (t) =>
        set((s) => ({
          project: {
            ...s.project,
            config: { ...s.project.config, transition: t },
          },
        })),

      setResolution: (w, h) =>
        set((s) => ({
          project: {
            ...s.project,
            config: {
              ...s.project.config,
              resolution: { width: w, height: h },
            },
          },
        })),

      setFps: (fps) =>
        set((s) => ({
          project: { ...s.project, config: { ...s.project.config, fps } },
        })),

      setAudioConfig: (patch) =>
        set((s) => ({
          project: {
            ...s.project,
            config: {
              ...s.project.config,
              audioConfig: { ...s.project.config.audioConfig, ...patch },
            },
          },
        })),

      setComposeConfig: (patch) =>
        set((s) => ({
          project: {
            ...s.project,
            config: { ...s.project.config, ...patch },
          },
        })),
    }),
    {
      name: "wechat-video-project",
      partialize: (s) => ({ project: s.project }),
    }
  )
);

// 微信聊天卡点视频生成工具 - 类型定义

// 头像风格
export type AvatarStyle =
  | "basketball"
  | "cat"
  | "robot"
  | "flower"
  | "star"
  | "panda";

// 气泡对齐方向：left 为对方（女生），right 为自己（男生）
export type BubbleAlign = "left" | "right";

// 过渡动画类型
export type TransitionType = "fade" | "slide" | "zoom" | "flip" | "none";

// 角色
export interface Role {
  id: string;
  name: string;
  avatarStyle: AvatarStyle;
  align: BubbleAlign;
}

// 单条消息
export interface Message {
  id: string;
  roleId: string;
  content: string;
  order: number;
}

// 音频 API 配置（预留接口）
export interface AudioAPIConfig {
  endpoint: string;
  apiKey: string;
  bpm: number;
  style: string;
  duration: number;
}

// 视频合成配置
export interface ComposeConfig {
  transition: TransitionType;
  resolution: { width: number; height: number };
  fps: number;
  audioConfig: AudioAPIConfig;
}

// 项目
export interface Project {
  id: string;
  title: string;
  roles: Role[];
  messages: Message[];
  config: ComposeConfig;
  createdAt: string;
}

// 头像风格元信息
export interface AvatarStyleMeta {
  key: AvatarStyle;
  label: string;
  desc: string;
  gradient: string; // 头像背景渐变
  emoji: string; // 占位图形字符
}

// 过渡动画元信息
export interface TransitionMeta {
  key: TransitionType;
  label: string;
  desc: string;
}

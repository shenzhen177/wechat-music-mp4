import type {
  AvatarStyleMeta,
  Role,
  TransitionMeta,
  Project,
} from "@/types";

// 头像风格清单
export const AVATAR_STYLES: AvatarStyleMeta[] = [
  {
    key: "basketball",
    label: "卡通篮球",
    desc: "活力橙红，男生运动风",
    gradient: "linear-gradient(135deg, #FF8C42 0%, #E63946 100%)",
    emoji: "🏀",
  },
  {
    key: "cat",
    label: "可爱猫咪",
    desc: "柔粉奶油，女生萌系",
    gradient: "linear-gradient(135deg, #FFB6C1 0%, #FF8FAB 100%)",
    emoji: "🐱",
  },
  {
    key: "robot",
    label: "科技机甲",
    desc: "电光蓝紫，极客风",
    gradient: "linear-gradient(135deg, #4361EE 0%, #7209B7 100%)",
    emoji: "🤖",
  },
  {
    key: "flower",
    label: "小雏菊",
    desc: "清新黄绿，治愈系",
    gradient: "linear-gradient(135deg, #80ED99 0%, #38A169 100%)",
    emoji: "🌼",
  },
  {
    key: "star",
    label: "闪耀星辰",
    desc: "深空金，神秘氛围",
    gradient: "linear-gradient(135deg, #FFD166 0%, #F77F00 100%)",
    emoji: "⭐",
  },
  {
    key: "panda",
    label: "黑白熊猫",
    desc: "经典可爱，百搭",
    gradient: "linear-gradient(135deg, #E5E7EB 0%, #374151 100%)",
    emoji: "🐼",
  },
];

// 过渡动画清单
export const TRANSITIONS: TransitionMeta[] = [
  { key: "fade", label: "淡入淡出", desc: "柔和过渡，经典自然" },
  { key: "slide", label: "横向滑动", desc: "向左推进，节奏明快" },
  { key: "zoom", label: "缩放聚焦", desc: "由远及近，强调重点" },
  { key: "flip", label: "3D 翻转", desc: "立体翻转，炫酷动感" },
  { key: "none", label: "无过渡", desc: "硬切卡点，冲击力强" },
];

// 视频分辨率预设
export const RESOLUTION_PRESETS = [
  { label: "竖屏 1080×1920", width: 1080, height: 1920 },
  { label: "方形 1080×1080", width: 1080, height: 1080 },
  { label: "横屏 1920×1080", width: 1920, height: 1080 },
];

// 音乐风格清单
export const MUSIC_STYLES = [
  "电子节拍",
  "流行卡点",
  "古风节奏",
  "Lo-Fi 舒缓",
  "嘻哈律动",
  "动漫热血",
];

// 生成简易 id
export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

// 默认角色
export function createDefaultRoles(): Role[] {
  return [
    {
      id: uid("role"),
      name: "小喵",
      avatarStyle: "cat",
      align: "left",
    },
    {
      id: uid("role"),
      name: "阿熊",
      avatarStyle: "basketball",
      align: "right",
    },
  ];
}

// 默认项目
export function createDefaultProject(): Project {
  const roles = createDefaultRoles();
  return {
    id: uid("proj"),
    title: "未命名项目",
    roles,
    messages: [
      {
        id: uid("msg"),
        roleId: roles[0].id,
        content: "在吗？今晚的演唱会还去吗 🎵",
        order: 0,
      },
      {
        id: uid("msg"),
        roleId: roles[1].id,
        content: "必须去！票我早就抢到了",
        order: 1,
      },
      {
        id: uid("msg"),
        roleId: roles[0].id,
        content: "太棒了，那我们卡点集合？",
        order: 2,
      },
      {
        id: uid("msg"),
        roleId: roles[1].id,
        content: "七点半地铁站见，不见不散！",
        order: 3,
      },
    ],
    config: {
      transition: "fade",
      resolution: { width: 1080, height: 1920 },
      fps: 30,
      audioConfig: {
        endpoint: "",
        apiKey: "",
        bpm: 120,
        style: "电子节拍",
        duration: 15,
      },
    },
    createdAt: new Date().toISOString(),
  };
}

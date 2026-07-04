## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层 (React + Vite)"]
        UI["页面与组件"]
        State["状态管理 (Zustand)"]
        Canvas["Canvas 渲染引擎"]
    end
    subgraph RenderLib["渲染库"]
        Html2Canvas["html2canvas 截图"]
        Lib["动画库 (Framer Motion)"]
    end
    subgraph AudioInterface["音频接口层 (预留)"]
        APIConfig["API 配置存储"]
        AudioMock["音频服务 Mock"]
    end
    subgraph Export["导出层"]
        ImgExport["图片导出 (JSZip)"]
        VideoMock["视频合成 Mock"]
    end

    UI --> State
    State --> Canvas
    Canvas --> Html2Canvas
    UI --> Lib
    State --> APIConfig
    APIConfig --> AudioMock
    Canvas --> ImgExport
    ImgExport --> VideoMock
```

应用为纯前端单页应用，所有对话编辑、聊天气泡渲染、图片裁剪导出均在浏览器端完成。音频 API 与视频合成采用预留接口设计，提供配置 UI 与 Mock 实现，便于后续对接真实服务。

## 2. 技术说明
- **前端框架**：React@18 + Vite@5
- **样式方案**：TailwindCSS@3 + 自定义 CSS 变量主题
- **状态管理**：Zustand（轻量，适合单页工具）
- **截图渲染**：html2canvas（DOM 转图片）
- **图片打包**：JSZip（批量下载为 zip）
- **动画库**：Framer Motion（页面过渡与微交互）
- **图标库**：lucide-react
- **字体**：Sora（标题）+ Noto Sans SC（正文），通过 Google Fonts 引入
- **初始化工具**：vite-init（`npm create vite@latest`）
- **后端**：无（纯前端应用，本地可直接运行）
- **数据库**：无（使用浏览器 localStorage 持久化项目配置）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| `/` | 工作台首页：项目概览、流程引导、功能特性 |
| `/editor` | 对话编辑页：对话输入、角色管理、头像风格、实时预览 |
| `/export` | 素材导出页：气泡截图预览、裁剪调整、批量导出 |
| `/compose` | 视频合成页：过渡动画、音频配置、合成预览与导出 |

## 4. API 定义（预留接口）

### 4.1 音频生成 API 接口（预留）
```typescript
// 音频服务配置
interface AudioAPIConfig {
  endpoint: string;        // API 地址
  apiKey: string;          // 密钥
  bpm: number;             // 节拍 BPM
  style: string;           // 音乐风格
  duration: number;        // 时长（秒）
}

// 卡点音频请求
interface BeatAudioRequest {
  config: AudioAPIConfig;
  messageCount: number;    // 对话条数，用于卡点对齐
}

// 卡点音频响应（Mock）
interface BeatAudioResponse {
  audioUrl: string;        // 音频文件 URL
  beatTimes: number[];     // 卡点时间戳数组
  duration: number;        // 总时长
}
```

### 4.2 视频合成接口（预留）
```typescript
interface VideoComposeRequest {
  images: string[];        // 截图 base64 数组
  audioUrl: string;        // 音频 URL
  beatTimes: number[];     // 卡点时间戳
  transition: TransitionType; // 过渡动画类型
  resolution: { width: number; height: number };
  fps: number;
}

type TransitionType = 'fade' | 'slide' | 'zoom' | 'flip' | 'none';

interface VideoComposeResponse {
  videoUrl: string;        // 合成视频 URL
  duration: number;
  size: number;            // 文件大小
}
```

## 5. 服务端架构
本项目为纯前端应用，无后端服务。音频与视频合成通过预留接口层实现，当前提供 Mock 数据，后续可替换为真实 API 调用。

## 6. 数据模型

### 6.1 数据模型定义
```mermaid
erDiagram
    Project ||--o{ Message : contains
    Project ||--o{ Role : defines
    Role ||--o{ Message : speaks
    Message {
        string id
        string roleId
        string content
        number order
    }
    Role {
        string id
        string name
        AvatarStyle style
        string align
    }
    Project {
        string id
        string title
        string createdAt
        ComposeConfig config
    }
```

### 6.2 数据定义（TypeScript 类型）
```typescript
type AvatarStyle = 'basketball' | 'cat' | 'robot' | 'flower' | 'star' | 'panda';

interface Role {
  id: string;
  name: string;
  avatarStyle: AvatarStyle;
  align: 'left' | 'right';  // left: 女生/对方，right: 男生/自己
}

interface Message {
  id: string;
  roleId: string;
  content: string;
  order: number;
}

interface ComposeConfig {
  transition: TransitionType;
  resolution: { width: number; height: number };
  fps: number;
  audioConfig: AudioAPIConfig;
}

interface Project {
  id: string;
  title: string;
  roles: Role[];
  messages: Message[];
  config: ComposeConfig;
  createdAt: string;
}
```

项目数据通过 Zustand 管理并持久化到 localStorage，键名 `wechat-video-project`。

import { motion } from "framer-motion";
import {
  Download,
  Package,
  Terminal,
  FolderTree,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

// 源码下载引导页
export default function DownloadSource() {
  const steps = [
    {
      icon: Download,
      title: "下载源码包",
      desc: "点击下方按钮下载 chatbeat-source.zip（约 81KB，含全部源码与配置）",
    },
    {
      icon: FolderTree,
      title: "解压到本地",
      desc: "将 zip 解压到你电脑上的任意目录，如 D:/projects/chatbeat",
    },
    {
      icon: Terminal,
      title: "安装依赖",
      desc: "在解压目录打开终端，执行 pnpm install（需先安装 Node.js 与 pnpm）",
    },
    {
      icon: Terminal,
      title: "启动开发",
      desc: "执行 pnpm run dev，浏览器打开 http://localhost:5173/ 即可继续优化",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          返回工作台
        </Link>

        <div className="section-title mb-2">DOWNLOAD SOURCE</div>
        <h1 className="font-display text-4xl font-bold text-white">
          同步项目到<span className="text-wechat-400">本地电脑</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">
          下载完整项目源码到本地，在 VS Code 等 IDE 中继续开发优化。
          源码包已排除 node_modules、构建产物与缓存，体积小巧。
        </p>

        {/* 下载按钮 */}
        <motion.a
          href="/chatbeat-source.zip"
          download="chatbeat-source.zip"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-8 inline-flex items-center gap-3 rounded-pill bg-wechat-500 px-8 py-4 text-base font-semibold text-white shadow-glow transition hover:bg-wechat-400"
        >
          <Download className="h-5 w-5" />
          下载源码包 (chatbeat-source.zip)
        </motion.a>

        <div className="mt-3 flex items-center gap-2 text-xs text-white/40">
          <Package className="h-3.5 w-3.5" />
          <span>81 KB · 含全部源码与配置文件</span>
        </div>

        {/* 操作步骤 */}
        <div className="mt-12">
          <h2 className="mb-5 font-display text-xl font-bold text-white">
            本地运行步骤
          </h2>
          <div className="space-y-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-4 rounded-xl border border-white/8 bg-white/[0.03] p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-wechat-500/15">
                    <Icon className="h-4 w-4 text-wechat-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-wechat-400">
                        0{i + 1}
                      </span>
                      <h3 className="font-semibold text-white">{s.title}</h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/50">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* 环境要求 */}
          <div className="mt-6 rounded-xl border border-white/8 bg-ink-950/40 p-4">
            <div className="mb-2 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-wechat-400" />
              <span className="text-sm font-semibold text-white">环境要求</span>
            </div>
            <ul className="space-y-1.5 text-xs text-white/55">
              <li>
                · <span className="font-mono text-wechat-400">Node.js</span> ≥
                18（推荐 20+）
              </li>
              <li>
                · <span className="font-mono text-wechat-400">pnpm</span> 包管理器（可通过{" "}
                <span className="font-mono">npm i -g pnpm</span> 安装）
              </li>
              <li>
                · 现代浏览器（Chrome / Edge / Firefox）
              </li>
            </ul>
          </div>

          {/* 常用命令 */}
          <div className="mt-4 rounded-xl border border-white/8 bg-ink-950/60 p-4 font-mono text-xs leading-relaxed">
            <div className="mb-2 text-white/40"># 安装依赖</div>
            <div className="text-wechat-400">pnpm install</div>
            <div className="mt-3 mb-2 text-white/40"># 启动开发服务器</div>
            <div className="text-wechat-400">pnpm run dev</div>
            <div className="mt-3 mb-2 text-white/40"># 构建生产版本</div>
            <div className="text-wechat-400">pnpm run build</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

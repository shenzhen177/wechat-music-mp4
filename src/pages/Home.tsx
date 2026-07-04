import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  MessageSquareText,
  Images,
  Clapperboard,
  Sparkles,
  Music2,
  Wand2,
  LayoutGrid,
  Play,
} from "lucide-react";
import HeroPreview from "@/components/HeroPreview";

const STEPS = [
  {
    icon: MessageSquareText,
    title: "输入对话",
    desc: "按 角色:内容 格式批量粘贴聊天记录",
    color: "from-wechat-500 to-wechat-700",
  },
  {
    icon: LayoutGrid,
    title: "生成气泡",
    desc: "微信原生布局，自动渲染聊天气泡",
    color: "from-sky-500 to-indigo-600",
  },
  {
    icon: Images,
    title: "裁剪导出",
    desc: "按单条边界裁剪，批量导出截图",
    color: "from-ember-500 to-rose-600",
  },
  {
    icon: Clapperboard,
    title: "卡点合成",
    desc: "叠加音乐节拍，生成卡点短视频",
    color: "from-fuchsia-500 to-purple-600",
  },
];

const FEATURES = [
  {
    icon: MessageSquareText,
    title: "对话输入模块",
    desc: "支持 角色:内容 格式批量输入，自定义发言角色与头像风格。",
  },
  {
    icon: LayoutGrid,
    title: "聊天框生成模块",
    desc: "原生微信布局，男生靠右、女生靠左，匹配经典气泡配色。",
  },
  {
    icon: Images,
    title: "素材裁剪模块",
    desc: "按单条对话边界自动裁剪，导出每张独立气泡截图。",
  },
  {
    icon: Music2,
    title: "音频预留接口",
    desc: "通用 API 接入端口，对接音乐生成实现节拍精准对齐。",
  },
  {
    icon: Clapperboard,
    title: "视频合成模块",
    desc: "截图按序拼接，结合卡点音频与动画过渡生成完整短视频。",
  },
  {
    icon: Wand2,
    title: "本地即用",
    desc: "纯浏览器运行，数据本地保存，断网可用，无需部署。",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:px-12 md:py-14">
      {/* Hero */}
      <section className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="chip">
            <Sparkles className="h-3.5 w-3.5 text-wechat-400" />
            <span>本地运行的微信聊天卡点视频工具</span>
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
            把聊天记录
            <br />
            变成
            <span className="bg-gradient-to-r from-wechat-400 via-wechat-500 to-ember-500 bg-clip-text text-transparent">
              卡点短视频
            </span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-white/55">
            粘贴微信对话，自动生成原生聊天气泡截图，叠加卡点音乐与动画过渡，
            几分钟产出可直接发布的短视频。创作者、博主、营销人员的效率利器。
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => navigate("/editor")}
              className="btn-primary group"
            >
              开始创作
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigate("/compose")}
              className="btn-ghost group"
            >
              <Play className="h-4 w-4" />
              查看合成
            </button>
          </div>
          <div className="flex items-center gap-6 pt-4">
            <Stat value="4" label="核心模块" />
            <div className="h-8 w-px bg-white/10" />
            <Stat value="6+" label="头像风格" />
            <div className="h-8 w-px bg-white/10" />
            <Stat value="100%" label="本地运行" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center py-6"
        >
          <HeroPreview />
        </motion.div>
      </section>

      {/* 流程引导 */}
      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="section-title mb-2">WORKFLOW</div>
            <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
              四步完成卡点视频
            </h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-all hover:-translate-y-1 hover:border-wechat-400/40 hover:shadow-card-hover"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} shadow-lg`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-display text-3xl font-bold text-white/8 transition-colors group-hover:text-wechat-500/30">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mb-1 font-semibold text-white">{step.title}</h3>
                <p className="text-xs leading-relaxed text-white/50">
                  {step.desc}
                </p>
                {/* 连接线 */}
                {i < STEPS.length - 1 && (
                  <div className="absolute right-0 top-1/2 hidden h-px w-4 -translate-y-1/2 translate-x-full bg-gradient-to-r from-white/20 to-transparent lg:block" />
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 功能特性 */}
      <section className="mt-20">
        <div className="mb-8">
          <div className="section-title mb-2">FEATURES</div>
          <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
            五大核心模块，一站式搞定
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="group rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-all hover:border-white/15 hover:bg-white/[0.05]"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-wechat-500/15 transition-transform group-hover:rotate-6">
                  <Icon className="h-5 w-5 text-wechat-400" />
                </div>
                <h3 className="mb-1.5 font-semibold text-white">{f.title}</h3>
                <p className="text-xs leading-relaxed text-white/50">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 底部 CTA */}
      <section className="mt-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800/80 to-ink-950 p-10 text-center">
          <div className="absolute inset-0 bg-radial-glow opacity-60" />
          <div className="relative space-y-5">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              准备好让你的对话「动」起来了吗？
            </h2>
            <p className="mx-auto max-w-lg text-sm text-white/55">
              无需安装、无需注册，打开即用。所有创作数据保存在本地浏览器。
            </p>
            <button
              onClick={() => navigate("/editor")}
              className="btn-primary group"
            >
              立即开始
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold text-white">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-white/40">
        {label}
      </div>
    </div>
  );
}

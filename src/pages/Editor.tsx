import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Smartphone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import DialogInput from "@/components/editor/DialogInput";
import RoleList from "@/components/editor/RoleList";
import PhoneFrame from "@/components/PhoneFrame";
import WeChatThread from "@/components/WeChatThread";
import { useProjectStore } from "@/store/useProjectStore";

export default function Editor() {
  const navigate = useNavigate();
  const messages = useProjectStore((s) => s.project.messages);
  const roles = useProjectStore((s) => s.project.roles);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
      <PageHeader
        eyebrow="STEP 01 · 对话编辑"
        title={
          <>
            编辑你的<span className="text-wechat-400">聊天对话</span>
          </>
        }
        description="按「角色:内容」格式批量输入聊天记录，自定义角色头像风格，右侧实时预览微信原生聊天布局。"
        actions={
          <button
            onClick={() => navigate("/export")}
            className="btn-primary group"
          >
            下一步：素材导出
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr_0.9fr]">
        {/* 对话输入 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <DialogInput />
        </motion.div>

        {/* 角色管理 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          <RoleList />
        </motion.div>

        {/* 实时预览 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="flex flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-5"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-wechat-400" />
              <h3 className="font-semibold text-white">实时预览</h3>
            </div>
            <span className="chip">
              <Smartphone className="h-3 w-3" />
              微信原生
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center py-2">
            <PhoneFrame width={260}>
              <WeChatThread messages={messages} roles={roles} />
            </PhoneFrame>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg border border-white/8 bg-ink-950/40 py-2">
              <div className="font-display text-lg font-bold text-white">
                {messages.length}
              </div>
              <div className="text-[10px] text-white/40">对话条数</div>
            </div>
            <div className="rounded-lg border border-white/8 bg-ink-950/40 py-2">
              <div className="font-display text-lg font-bold text-white">
                {roles.length}
              </div>
              <div className="text-[10px] text-white/40">角色数量</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

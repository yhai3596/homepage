import PageShell from "../components/PageShell";
import TitleWithIcon from "../components/TitleWithIcon";
import HoverCard from "../components/HoverCard";

export default function AboutPage() {
  const positioning = [
    { title: "AI深度实践者", desc: "推动 AI 与工程融合，强调可落地的端到端方案与评估" },
    { title: "GEO实施教练", desc: "面向企业的 GEO 生成式搜索实施与方法论指导" },
    { title: "作者与分享者", desc: "长期输出实操内容，沉淀经验与案例，持续分享" },
  ];

  const highlights = [
    { title: "世界500强背景", desc: "20年产研销跨职能经验，理解业务到技术的闭环" },
    { title: "营销与增长", desc: "7年内外销营销与管理经历，数据驱动增长与转化" },
    { title: "AI应用落地", desc: "自 2023 年起专注企业 AI 应用与治理实践" },
    { title: "体系搭建", desc: "智能体客服与获客闭环、AI内容生产流水线等建设" },
  ];

  const skills = [
    { title: "AI数字化营销", desc: "数字人短视频、内容生成与分发、线索转化闭环" },
    { title: "智能体与工作流", desc: "LLM/Agent、工具链编排、数据接入与评估" },
    { title: "企业AI实施", desc: "业务流程再造、指标体系、合规与治理" },
    { title: "GEO生成式搜索", desc: "面向企业的 GEO 方案规划、实施与效果度量" },
  ];

  const outputs = [
    { title: "公众号与博客", desc: "分享实践方法与案例解析，持续更新" },
    { title: "知乎与社区", desc: "与从业者交流经验、答疑与共建生态" },
    { title: "企业内训与辅导", desc: "面向团队的培训、陪跑与实施教练服务" },
  ];

  return (
    <PageShell>
      <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">关于我</h1>
        <p className="text-gray-300 mb-6">
          Alan｜AI深度实践者 · GEO实施教练 · 作者。
          20年世界500强产研销背景，7年内外销营销经历；自 2023 年起探索并推进 AI 在企业的应用与治理落地，
          专注 AI 企业数字营销与增长，包括数字人短视频、智能体客服与获客闭环，以及 GEO 生成式搜索的规划与实施。
        </p>

        {/* 核心定位 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-6">
          {positioning.map((c, i) => (
            <HoverCard key={i}>
              <TitleWithIcon
                title={c.title}
                gradient={
                  i === 0 ? 'from-purple-500 to-violet-600' :
                  i === 1 ? 'from-indigo-500 to-violet-600' :
                  'from-fuchsia-500 to-pink-600'
                }
                icon={
                  i === 0 ? (
                    // 机器人/面板
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="7" width="12" height="10" rx="2" strokeWidth={1.5} />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M9 10h6M9 13h6" />
                      <circle cx="12" cy="5" r="2" />
                    </svg>
                  ) : i === 1 ? (
                    // 放大镜（GEO）
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="10" cy="10" r="6" />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M14.5 14.5L20 20" />
                    </svg>
                  ) : (
                    // 铅笔（作者）
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 17l11-11 4 4-11 11H3v-4z" />
                    </svg>
                  )
                }
              />
              <p className="text-gray-400 text-sm">{c.desc}</p>
            </HoverCard>
          ))}
        </div>

        {/* 经历亮点 */}
        <h2 className="text-xl md:text-2xl font-semibold text-white mb-3">经历亮点</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6">
          {highlights.map((c, i) => (
            <HoverCard key={i}>
              <TitleWithIcon
                title={c.title}
                gradient={
                  i === 0 ? 'from-indigo-500 to-violet-600' :
                  i === 1 ? 'from-fuchsia-500 to-pink-600' :
                  i === 2 ? 'from-purple-500 to-violet-600' :
                  'from-violet-500 to-purple-600'
                }
                icon={
                  i === 0 ? (
                    // 地球/全球
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M3 12h18M12 3v18" />
                    </svg>
                  ) : i === 1 ? (
                    // 趋势箭头/增长
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l6-6 4 4 6-6" />
                    </svg>
                  ) : i === 2 ? (
                    // 盾牌（落地与治理）
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6l8-4z" />
                    </svg>
                  ) : (
                    // 连通方块（体系搭建）
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="3" y="3" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                      <rect x="15" y="3" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                      <rect x="3" y="15" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                      <rect x="15" y="15" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M9 6h6M6 9v6M18 9v6M9 18h6" />
                    </svg>
                  )
                }
              />
              <p className="text-gray-400 text-sm">{c.desc}</p>
            </HoverCard>
          ))}
        </div>

        {/* 擅长领域 */}
        <h2 className="text-xl md:text-2xl font-semibold text-white mb-3">擅长领域</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6">
          {skills.map((c, i) => (
            <HoverCard key={i}>
              <TitleWithIcon
                title={c.title}
                gradient={
                  i === 0 ? 'from-violet-500 to-purple-600' :
                  i === 1 ? 'from-indigo-500 to-violet-600' :
                  i === 2 ? 'from-purple-500 to-violet-600' :
                  'from-fuchsia-500 to-pink-600'
                }
                icon={
                  i === 0 ? (
                    // 扩音喇叭（营销）
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13V9a2 2 0 0 1 2-2h7l5-3v14l-5-3H5a2 2 0 0 1-2-2z" />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M6 13v4" />
                    </svg>
                  ) : i === 1 ? (
                    // 工作流节点
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="6" cy="12" r="2" />
                      <circle cx="12" cy="12" r="2" />
                      <circle cx="18" cy="12" r="2" />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M8 12h4M14 12h4" />
                    </svg>
                  ) : i === 2 ? (
                    // 盾牌（治理）
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6l8-4z" />
                    </svg>
                  ) : (
                    // 放大镜（GEO）
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="10" cy="10" r="6" />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M14.5 14.5L20 20" />
                    </svg>
                  )
                }
              />
              <p className="text-gray-400 text-sm">{c.desc}</p>
            </HoverCard>
          ))}
        </div>

        {/* 代表输出与合作 */}
        <h2 className="text-xl md:text-2xl font-semibold text-white mb-3">代表输出与合作</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {outputs.map((c, i) => (
            <HoverCard key={i}>
              <TitleWithIcon
                title={c.title}
                gradient={
                  i === 0 ? 'from-purple-500 to-violet-600' :
                  i === 1 ? 'from-indigo-500 to-violet-600' :
                  'from-fuchsia-500 to-pink-600'
                }
                icon={
                  i === 0 ? (
                    // 文章/窗口
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="4" y="5" width="16" height="14" rx="2" />
                      <path strokeLinecap="round" strokeWidth={1.5} d="M8 9h8M8 12h6" />
                    </svg>
                  ) : i === 1 ? (
                    // 社区/聊天
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 4v-4H6a2 2 0 0 1-2-2V6z" />
                    </svg>
                  ) : (
                    // 书本/培训
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5h12a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5z" />
                    </svg>
                  )
                }
              />
              <p className="text-gray-400 text-sm">{c.desc}</p>
            </HoverCard>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/contact" className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm md:text-base shadow hover:opacity-90 transition-opacity" aria-label="联系我，跳转到联系方式">联系我</a>
          <a href="/blog" className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm md:text-base hover:bg-white/15 transition-colors" aria-label="查看博客文章">查看博客</a>
        </div>
      </section>
    </PageShell>
  );
}
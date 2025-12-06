import PageShell from "../components/PageShell";
import TitleWithIcon from "../components/TitleWithIcon";
import HoverCard from "../components/HoverCard";

export default function ProjectsPage() {
  const items = [
    {title: '智能体客服与获客', desc: '搭建企业智能体客服与营销获客闭环，显著提升转化'},
    {title: 'AI内容生产流水线', desc: '从选题、脚本、拍摄到分发的自动化与半自动化体系'},
    {title: '业务流程再造与指标体系', desc: '以AI驱动的流程优化与指标看板建设，提升运营效率'},
    {title: '私域和公众号增长', desc: '构建私域矩阵，打通公众号与视频号，实现拉新与转化'}
  ];
  return (
    <PageShell>
      <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">项目经验</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {items.map((p, i) => (
            <HoverCard key={i} accent="purple" scale="md">
              <div className="flex items-start gap-3">
                <TitleWithIcon
                  title={p.title}
                  gradient={
                    i === 0 ? 'from-violet-500 to-purple-600' :
                    i === 1 ? 'from-fuchsia-500 to-pink-600' :
                    i === 2 ? 'from-indigo-500 to-violet-600' :
                    'from-purple-500 to-pink-500'
                  }
                  icon={
                    i === 0 ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 4v-4H6a2 2 0 0 1-2-2V6z" />
                        <path strokeLinecap="round" strokeWidth={1.5} d="M8 9h8M8 12h6" />
                      </svg>
                    ) : i === 1 ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <rect x="3" y="3" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                        <rect x="15" y="3" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                        <rect x="3" y="15" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                        <rect x="15" y="15" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                        <path strokeLinecap="round" strokeWidth={1.5} d="M9 6h6M6 9v6M18 9v6M9 18h6" />
                      </svg>
                    ) : i === 2 ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeWidth={1.5} d="M4 20h16" />
                        <path strokeLinecap="round" strokeWidth={1.5} d="M7 16V8M12 16V6M17 16v-4" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13V9a2 2 0 0 1 2-2h7l5-3v14l-5-3H5a2 2 0 0 1-2-2z" />
                        <path strokeLinecap="round" strokeWidth={1.5} d="M6 13v4" />
                      </svg>
                    )
                  }
                />
                <p className="text-gray-400 text-sm mt-2">{p.desc}</p>
              </div>
            </HoverCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
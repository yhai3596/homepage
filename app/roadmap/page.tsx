import PageShell from "../components/PageShell";
import TitleWithIcon from "../components/TitleWithIcon";
import HoverCard from "../components/HoverCard";

export default function RoadmapPage() {
  const steps = [
    {title: '认知与工具', desc: 'LLM 基础、提示工程、常用工具链'},
    {title: '应用与集成', desc: '智能体、工作流、数据接入与评估'},
    {title: '落地与治理', desc: '合规、安全、监控与ROI度量'},
    {title: '增长与迭代', desc: '业务融合、指标看板、增长飞轮的持续优化'}
  ];
  return (
    <PageShell>
      <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">AI路线图</h1>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {steps.map((s, i) => (
            <HoverCard as="li" key={i} accent="purple" scale="md">
              <div className="flex items-start gap-3">
                <TitleWithIcon
                  title={`${i + 1}. ${s.title}`}
                  gradient={
                    i === 0 ? 'from-indigo-500 to-violet-600' :
                    i === 1 ? 'from-violet-500 to-purple-600' :
                    'from-fuchsia-500 to-pink-600'
                  }
                  icon={
                    i === 0 ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5h12a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5z" />
                        <path strokeLinecap="round" strokeWidth={1.5} d="M6 7h10" />
                      </svg>
                    ) : i === 1 ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <rect x="4" y="4" width="8" height="8" rx="2" strokeWidth={1.5} />
                        <rect x="12" y="12" width="8" height="8" rx="2" strokeWidth={1.5} />
                        <path strokeLinecap="round" strokeWidth={1.5} d="M12 8h4M8 12h4" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6l8-4z" />
                      </svg>
                    )
                  }
                />
                <div className="text-gray-400 text-sm mt-2">{s.desc}</div>
              </div>
            </HoverCard>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}
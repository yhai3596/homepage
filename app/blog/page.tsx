import PageShell from "../components/PageShell";
import TitleWithIcon from "../components/TitleWithIcon";
import HoverCard from "../components/HoverCard";

export default function BlogPage() {
  const posts = [
    {title: '从0到1搭建企业智能体体系', date: '2024-09'},
    {title: '视频号与私域增长的AI方法', date: '2024-08'},
    {title: '提示工程到工作流编排的迁移', date: '2024-07'},
    {title: 'DeepSeek实践：从入门到应用', date: '2024-06'}
  ];
  return (
    <PageShell>
      <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">博客文章</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {posts.map((b, i) => (
            <HoverCard as="article" key={i} accent="purple" scale="md">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                
                  <TitleWithIcon
                    title={b.title}
                    gradient={
                      i === 0 ? 'from-purple-500 to-violet-600' :
                      i === 1 ? 'from-pink-500 to-fuchsia-600' :
                      i === 2 ? 'from-indigo-500 to-violet-600' :
                      'from-violet-500 to-purple-600'
                    }
                    icon={
                      i === 0 ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <rect x="5" y="7" width="14" height="10" rx="3" strokeWidth={1.5} />
                          <circle cx="10" cy="12" r="1" />
                          <circle cx="14" cy="12" r="1" />
                        </svg>
                      ) : i === 1 ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <rect x="4" y="7" width="10" height="10" rx="2" strokeWidth={1.5} />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l6-3v10l-6-3v-4z" />
                        </svg>
                      ) : i === 2 ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="6" cy="12" r="2" />
                          <circle cx="12" cy="12" r="2" />
                          <circle cx="18" cy="12" r="2" />
                          <path strokeLinecap="round" strokeWidth={1.5} d="M8 12h4M14 12h4" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="10" cy="10" r="6" />
                          <path strokeLinecap="round" strokeWidth={1.5} d="M14.5 14.5L20 20" />
                        </svg>
                      )
                    }
                  />
                </div>
                <span className="text-gray-500 text-xs">{b.date}</span>
              </div>
              <p className="text-gray-400 text-sm">来自主页的精选摘要，后续补充完整内容与外链。</p>
            </HoverCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
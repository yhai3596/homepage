import PageShell from "../components/PageShell";
import HoverCard from "../components/HoverCard";

export default function ContactPage() {
  const contacts = [
    {label: '邮箱', value: 'alan@example.com'},
    {label: '微信', value: '扫码或私信获取'},
    {label: 'Github', value: 'github.com/yhai3596'},
    {label: '公众号', value: 'Alan GEO实施教练'}
  ];
  return (
    <PageShell>
      <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">联系方式</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {contacts.map((c, i) => (
            <HoverCard key={i} accent="purple" scale="md">
              <h3 className="text-white font-semibold mb-2">{c.label}</h3>
              <p className="text-gray-400 text-sm">{c.value}</p>
            </HoverCard>
          ))}
        </div>
        <p className="text-gray-400 text-sm mt-4">更多社交入口请在主页底部进入。</p>
      </section>
    </PageShell>
  );
}
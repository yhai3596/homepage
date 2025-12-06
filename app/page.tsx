'use client';

import Image from "next/image";
import TitleWithIcon from "./components/TitleWithIcon";
import HoverCard from "./components/HoverCard";
import { useState, useEffect, useMemo, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  id: number;
}

export default function Home() {
  const [showWechat, setShowWechat] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const update = () => setPrefersReducedMotion(mq.matches);
      update();
      mq.addEventListener?.('change', update);
      return () => mq.removeEventListener?.('change', update);
    }
  }, []);

  // 标记已在客户端挂载，避免服务器和客户端随机值不一致导致的水合警告
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 微信二维码弹窗可访问性：ESC关闭、焦点管理与焦点圈定
  useEffect(() => {
    if (!showWechat) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const dialogEl = dialogRef.current;
    dialogEl?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowWechat(false);
        return;
      }
      if (e.key === 'Tab' && dialogEl) {
        const focusables = dialogEl.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const list = Array.from(focusables).filter(el => !el.hasAttribute('disabled'));
        if (list.length === 0) {
          e.preventDefault();
          dialogEl.focus();
          return;
        }
        const first = list[0];
        const last = list[list.length - 1];
        const current = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (current === first || !dialogEl.contains(current)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (current === last || !dialogEl.contains(current)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      prevActive?.focus();
    };
  }, [showWechat]);

  // 已移除滚动高亮逻辑：统一由全局导航管理，避免未定义状态错误

  const createRipple = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    let x: number, y: number;

    if ('touches' in e) {
      // 触摸事件
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    } else {
      // 鼠标事件
      x = e.clientX;
      y = e.clientY;
    }

    const newRipple = {
      x,
      y,
      id: Date.now()
    };

    setRipples(prev => [...prev, newRipple]);

    // 1.2秒后移除涟漪
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 1200);
  };

  const socialLinks = [
    {
      name: 'CSDN',
      url: 'https://blog.csdn.net/weixin_42579452?spm=1011.2124.3001.5343',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
          <circle cx="12" cy="12" r="4"/>
        </svg>
      ),
      gradient: 'from-red-500 to-orange-500'
    },
    {
      name: '稀土掘金',
      url: 'https://juejin.cn/user/881181143345676',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      ),
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Github',
      url: 'https://github.com/yhai3596',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      gradient: 'from-gray-700 to-gray-900'
    },
    {
      name: '知乎',
      url: 'https://www.zhihu.com/people/alan-13-41',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.721 0C4.42 0 3.352 1.068 3.352 2.369v15.278a.17.17 0 0 0 .17.17h4.818V2.539H5.89c-.094 0-.17.077-.17.17V.17A.17.17 0 0 0 5.55 0h-.83zm7.854 4.817h2.367v12.33h-2.367zm-.033-2.369a1.482 1.482 0 1 0 2.964 0 1.482 1.482 0 0 0-2.964 0zm5.744 7.794c0 3.284-1.44 5.546-3.583 5.546-1.47 0-2.395-1.14-2.395-2.395 0-1.485 1.063-2.503 2.503-2.503.486 0 .927.13 1.285.357v-.195c0-1.24-.616-1.985-1.632-1.985-.811 0-1.534.454-1.956 1.224l-.097.178-1.534-.811.097-.178c.73-1.339 2.062-2.17 3.56-2.17 2.142 0 3.752 1.534 3.752 3.932zm-2.395 2.062c-.681 0-1.224-.551-1.224-1.224s.543-1.223 1.224-1.223c.681 0 1.223.55 1.223 1.223 0 .673-.542 1.224-1.223 1.224z"/>
        </svg>
      ),
      gradient: 'from-blue-600 to-blue-800'
    },
    {
      name: '公众号',
      url: 'https://mp.weixin.qq.com/s/YBpiFjc0uO26ciaxg8o_CA',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
        </svg>
      ),
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      name: '微信',
      url: '#',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
        </svg>
      ),
      gradient: 'from-green-400 to-green-600',
      isWechat: true
    }
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden"
      onClick={createRipple}
      onTouchStart={createRipple}
    >
      {/* 顶部导航由全局 Navbar 组件提供 */}
      {/* 动态背景粒子效果（仅在客户端生成，避免 SSR 水合不一致）*/}
      {!prefersReducedMotion && isClient && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -inset-[10px] opacity-50">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute bg-white rounded-full animate-pulse"
                style={{
                  width: Math.random() * 3 + 1 + 'px',
                  height: Math.random() * 3 + 1 + 'px',
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                  animationDelay: Math.random() * 3 + 's',
                  animationDuration: Math.random() * 3 + 2 + 's'
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* 水纹涟漪效果 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            className="absolute rounded-full animate-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: '0px',
              height: '0px',
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.2)',
              animation: 'ripple 1.2s ease-out forwards'
            }}
          />
        ))}
      </div>

      {/* 主内容区 */}
      <main id="home" className="relative z-10 max-w-4xl w-full pointer-events-auto scroll-mt-24">
        {/* 个人信息卡片 */}
        <div id="about" className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl transform transition-all duration-500 hover:scale-[1.02] scroll-mt-24">
          {/* 头像和基本信息 */}
          <div className="flex flex-row items-center gap-4 md:gap-6 lg:gap-8 mb-10">
            <div className="relative group flex-shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
              <div className="relative w-[100px] h-[100px] md:w-[140px] md:h-[140px] lg:w-[180px] lg:h-[180px] rounded-full overflow-hidden shadow-xl">
                <Image
                  src="/avatar.png"
                  alt="Alan的头像"
                  width={180}
                  height={180}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-2 md:mb-3 lg:mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">Alan</span>
                | AI深度实践者·GEO实施教练·作者
              </h1>
              <p className="text-xs md:text-sm lg:text-base text-gray-400 leading-relaxed">20年世界500强产研销，7年内外销营销经历。推动 AI 与工程融合，23年开始探索AI在企业的应用落地，专注AI企业数字营销，包含数字人短视频，GEO生成式搜索落地等AI应用。</p>

              <div className="mt-4 flex gap-3">
                <a href="/about" className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm md:text-base shadow hover:opacity-90 transition-opacity" aria-label="了解更多，跳转到关于我">了解更多</a>
                <a href="/contact" className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm md:text-base hover:bg-white/15 transition-colors" aria-label="联系我，跳转到联系方式">联系我</a>
              </div>
            </div>
          </div>

          {/* 技能专长 */}
          <div className="mb-10">
            <h2 className="text-xl md:text-2xl font-semibold text-white mb-5 md:mb-6 text-center md:text-left">技能专长</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <HoverCard accent="purple" scale="md">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">AI数字化营销</h3>
                    <p className="text-gray-400 text-sm">精通AI数字化营销工具、短视频获客、AI数字人等营销工具</p>
                  </div>
                </div>
              </HoverCard>

              <HoverCard accent="purple" scale="md">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">GEO方法与实施</h3>
                    <p className="text-gray-400 text-sm">精通GEO方法和工具，擅长企业品牌和产品GEO布局实施</p>
                  </div>
                </div>
              </HoverCard>

              <HoverCard accent="purple" scale="md">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">智能体搭建</h3>
                    <p className="text-gray-400 text-sm">精通智能体搭建，传统业务拆解，用智能体优化实施</p>
                  </div>
                </div>
              </HoverCard>

              <HoverCard accent="purple" scale="md">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">企业AI应用实施</h3>
                    <p className="text-gray-400 text-sm">企业AI应用实施，业务流程再造，组织优化指导</p>
                  </div>
                </div>
              </HoverCard>
            </div>
          </div>

          {/* 分隔线 */}
          <div className="my-8 md:my-10">
            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          </div>

          {/* 项目经验 */}
          <section id="projects" className="mb-10 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-semibold text-white mb-5 md:mb-6">项目经验</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {[
                {title: '智能体客服与获客', desc: '搭建企业智能体客服与营销获客闭环，显著提升转化'},
                {title: 'AI内容生产流水线', desc: '从选题、脚本、拍摄到分发的自动化与半自动化体系'},
                {title: '业务流程再造与指标体系', desc: '以AI驱动的流程优化与指标看板建设，提升运营效率'},
                {title: '私域和公众号增长', desc: '构建私域矩阵，打通公众号与视频号，实现拉新与转化'}
              ].map((p, i) => (
                <HoverCard key={i} accent="purple" scale="md">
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
                </HoverCard>
              ))}
            </div>
          </section>

          {/* AI路线图 */}
          <section id="roadmap" className="mb-10 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-semibold text-white mb-5 md:mb-6">AI路线图</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {[
                {title: '认知与工具', desc: 'LLM 基础、提示工程、常用工具链'},
                {title: '应用与集成', desc: '智能体、工作流、数据接入与评估'},
                {title: '落地与治理', desc: '合规、安全、监控与ROI度量'}
              ].map((s, i) => (
                <HoverCard key={i} accent="purple" scale="md">
                  <TitleWithIcon
                    title={s.title}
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
                  <p className="text-gray-400 text-sm mt-2">{s.desc}</p>
                </HoverCard>
              ))}
            </div>
          </section>

          {/* 博客文章精选 */}
          <section id="blog" className="mb-10 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-semibold text-white mb-5 md:mb-6">博客文章</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {[
                {title: '从0到1搭建企业智能体体系', date: '2024-09'},
                {title: '视频号与私域增长的AI方法', date: '2024-08'},
                {title: '提示工程到工作流编排的迁移', date: '2024-07'},
                {title: 'DeepSeek实践：从入门到应用', date: '2024-06'}
              ].map((b, i) => (
                <HoverCard as="article" key={i} accent="purple" scale="md">
                  <div className="flex items-center justify-between mb-2">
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
                            <rect x="4" y="4" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                            <rect x="14" y="4" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                            <rect x="9" y="14" width="6" height="6" rx="1.5" strokeWidth={1.5} />
                            <path strokeLinecap="round" strokeWidth={1.5} d="M10 10v4M14 10v4" />
                          </svg>
                        ) : (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <circle cx="10" cy="10" r="6" />
                            <path strokeLinecap="round" strokeWidth={1.5} d="M14.5 14.5L20 20" />
                          </svg>
                        )
                      }
                    />
                    <span className="text-gray-500 text-xs">{b.date}</span>
                  </div>
                  <p className="text-gray-400 text-sm">点击社交入口可查看完整文章链接。</p>
                </HoverCard>
              ))}
            </div>
          </section>

          {/* 社交媒体链接 */}
          <div id="contact" className="mb-10 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-semibold text-white mb-5 md:mb-6 text-center md:text-left">联系方式</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {socialLinks.map((link, index) => (
                link.isWechat ? (
                  <button
                    key={index}
                    onClick={() => setShowWechat(!showWechat)}
                    aria-label="打开微信二维码"
                    aria-expanded={showWechat}
                    aria-controls="wechat-dialog"
                    className="group relative overflow-hidden rounded-xl p-3 md:p-4 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:transform hover:scale-105 hover:bg-white/10 text-left w-full"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    <div className="relative flex items-center gap-2 md:gap-3">
                      <div className={`p-1.5 md:p-2 rounded-lg bg-gradient-to-r ${link.gradient} text-white flex-shrink-0`}>
                        {link.icon}
                      </div>
                      <span className="text-white font-medium text-sm md:text-base">{link.name}</span>
                      <svg className="w-4 h-4 md:w-5 md:h-5 ml-auto text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                ) : (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`在${link.name}查看我的主页`}
                    className="group relative overflow-hidden rounded-xl p-3 md:p-4 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:transform hover:scale-105 hover:bg-white/10"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    <div className="relative flex items-center gap-2 md:gap-3">
                      <div className={`p-1.5 md:p-2 rounded-lg bg-gradient-to-r ${link.gradient} text-white flex-shrink-0`}>
                        {link.icon}
                      </div>
                      <span className="text-white font-medium text-sm md:text-base">{link.name}</span>
                      <svg className="w-4 h-4 md:w-5 md:h-5 ml-auto text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </a>
                )
              ))}
            </div>
          </div>

          {/* 微信二维码弹窗 */}
          {showWechat && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowWechat(false)}>
              <div
                role="dialog"
                aria-modal="true"
                id="wechat-dialog"
                aria-labelledby="wechat-title"
                tabIndex={-1}
                className="relative bg-white rounded-2xl p-6 shadow-2xl transform transition-all duration-300 scale-100"
                ref={dialogRef}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowWechat(false)}
                  aria-label="关闭微信二维码"
                  className="absolute -top-4 -right-4 w-10 h-10 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                >
                  ✕
                </button>
                <h3 id="wechat-title" className="text-2xl font-bold text-gray-800 mb-4 text-center">扫码添加微信</h3>
                <Image
                  src="/wechat-qr.png"
                  alt="微信二维码"
                  width={300}
                  height={300}
                  className="rounded-xl"
                />
              </div>
            </div>
          )}
        </div>

        {/* 页脚 */}
        <footer className="mt-6 md:mt-8 text-center">
          <p className="text-gray-400 text-xs md:text-sm">
            © 2024 Alan GEO实施教练. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}

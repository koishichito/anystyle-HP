import React from 'react';
import { Award, Code, Database, Shield, User } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const StaffOgasawara: React.FC = () => {
  const achievements = [
    {
      year: '在学中',
      title: '国際セキュリティ人材育成プロジェクト参加',
      description: '日本からの推薦を受け、国際的なセキュリティ人材育成プロジェクトに参加。'
    },
    {
      year: '受賞',
      title: 'はりま産学 事業プロジェクト デザイン賞',
      description: '産学連携の事業プロジェクトにおいてデザイン賞を受賞。'
    }
  ];

  const { ref: sectionRef, isVisible } = useScrollReveal();

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas-2/30 to-canvas" />
      </div>

      <div ref={sectionRef} className={`mx-auto max-w-7xl px-6 reveal ${isVisible ? 'visible' : ''}`}>
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Profile Card */}
          <div className="lg:w-[360px] lg:sticky lg:top-24">
            <div className="rounded-3xl border border-line bg-canvas-2/55 backdrop-blur-sm p-6 shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                <img
                  src="/images/profile/ogasawara.png"
                  alt="小笠原啓祐"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 text-gold-500">
                  <User size={18} />
                  <span className="text-xs font-mono uppercase tracking-[0.25em]">Engineer / Consultant</span>
                </div>
                <h3 className="mt-3 text-2xl font-serif text-ink">小笠原 啓祐</h3>
                <p className="text-sm text-ink-subtle">Keisuke Ogasawara</p>
                <p className="mt-1 text-sm font-medium text-gold-500">最高技術責任者</p>
                <p className="mt-2 text-xs font-mono text-ink-muted">福岡県出身</p>

                <div className="mt-5 h-px w-full bg-line/60" />
                <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                  大学在学時、日本から推薦を受け、国際的なセキュリティ人材育成プロジェクトに参加。
                  セキュリティからAIまで、幅広い技術領域で活躍。
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[{ k: '専門', v: 'Security' }, { k: '領域', v: 'AI/Data' }, { k: '強み', v: '分析力' }].map((s) => (
                  <div key={s.k} className="rounded-2xl border border-line bg-canvas/50 px-3 py-3 text-center">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-ink-subtle">{s.k}</p>
                    <p className="mt-1 text-sm font-serif text-ink">{s.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold-500">Staff</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-serif text-ink">テクノロジーで課題を解決する、小笠原啓祐。</h2>
              <p className="mt-4 text-ink-muted leading-relaxed max-w-3xl">
                アプリの解析・開発から、SNSなどのデータを用いた分析、
                AIの利活用に関するコンサルティングまで幅広く対応。
                技術と創造性を融合させ、最適なソリューションを提供します。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6">
                <h4 className="flex items-center gap-2 text-ink font-serif text-xl">
                  <Shield size={20} className="text-gold-500" />
                  セキュリティ専門知識
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  国際的なセキュリティ人材育成プロジェクトで培った専門知識を活かし、
                  安全で堅牢なシステム設計・アプリケーション開発を行います。
                </p>
              </div>

              <div className="rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6">
                <h4 className="flex items-center gap-2 text-ink font-serif text-xl">
                  <Code size={20} className="text-gold-500" />
                  アプリ解析・開発
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  モバイルアプリからWebアプリケーションまで、
                  解析から開発、運用までトータルでサポート。
                  ユーザー体験を重視した設計を心がけています。
                </p>
              </div>

              <div className="rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6">
                <h4 className="flex items-center gap-2 text-ink font-serif text-xl">
                  <Database size={20} className="text-gold-500" />
                  データ分析
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  SNSなど様々なデータソースを活用した分析で、
                  ビジネスに有用なインサイトを抽出。
                  データドリブンな意思決定をサポートします。
                </p>
              </div>

              <div className="rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6">
                <h4 className="flex items-center gap-2 text-ink font-serif text-xl">
                  <Award size={20} className="text-gold-500" />
                  AIコンサルティング
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  AI技術の利活用に関するコンサルティングを提供。
                  業務効率化から新規サービス開発まで、
                  AIを活用したビジネス変革を支援します。
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-gradient-to-b from-canvas-2/45 to-canvas-3/25 p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <h4 className="text-xl font-serif text-ink flex items-center gap-2">
                  <Award size={20} className="text-gold-500" />
                  経歴・実績
                </h4>
              </div>

              <div className="mt-6 divide-y divide-line/60">
                {achievements.map((item, index) => (
                  <div key={index} className="py-4 flex gap-4">
                    <span className="text-gold-500 font-mono text-sm shrink-0 w-14">{item.year}</span>
                    <div>
                      <p className="text-ink font-medium">{item.title}</p>
                      <p className="mt-1 text-sm text-ink-subtle leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaffOgasawara;

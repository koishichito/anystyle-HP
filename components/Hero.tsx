import React from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { SectionId } from '../types';
import { useNavigate } from 'react-router-dom';
import { useCountUp } from '../hooks/useCountUp';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  const { ref: yearsRef, value: yearsValue } = useCountUp(30);

  const scrollTo = (id: SectionId) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={SectionId.HERO} className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas to-canvas-2" />
        <div className="absolute -top-24 -right-24 w-[560px] h-[560px] rounded-full bg-gold-500/10 blur-[80px] animate-float" />
        <div className="absolute -bottom-40 -left-24 w-[520px] h-[520px] rounded-full bg-sky-500/10 blur-[90px] animate-pulse-glow" />
        <div
          className="absolute inset-0 opacity-[0.06] dark:opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.24) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.24) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 md:pt-36 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 bg-canvas/70 backdrop-blur-sm">
              <Sparkles size={16} className="text-gold-400" />
              <span className="text-xs font-mono tracking-[0.25em] uppercase text-ink-muted">
                Photography × Digital Technology
              </span>
            </div>

            <h1 className="mt-6 text-4xl md:text-6xl font-serif leading-[1.12] text-ink">
              写真とAIで、
              <span className="block mt-2">
                会社の<span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-300">『伝える力』</span>を
                <span className="whitespace-nowrap">24時間化</span>する。
              </span>
            </h1>

            <p className="mt-6 text-base md:text-lg leading-relaxed text-ink-muted max-w-2xl">
              30年以上の商業撮影で培った“見せ方”と、Web・NFC・AIの実装力。
              撮って終わりにせず、撮った素材を成果につなげる仕組みまで一気通貫で設計します。
            </p>

            {/* Bullets */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: '撮影→活用まで設計', body: 'Web・名刺・SNSなど用途から逆算。' },
                { title: '更新できる資産化', body: '素材を“運用できる形”で納品。' },
                { title: 'AIで発信を継続', body: '問い合わせ対応・情報発信を自動化。' },
              ].map((b) => (
                <div key={b.title} className="card-glow rounded-2xl border border-line bg-canvas-2/60 backdrop-blur-sm p-4">
                  <p className="text-sm font-medium text-ink">{b.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-subtle">{b.body}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo(SectionId.CONTACT)}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 text-black px-7 py-4 font-mono text-xs uppercase tracking-widest shadow-xl shadow-gold-500/20 hover:brightness-110 transition"
              >
                無料相談する
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={() => navigate('/portfolio')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-canvas/60 backdrop-blur-sm px-7 py-4 font-mono text-xs uppercase tracking-widest text-ink hover:bg-canvas-2 transition"
              >
                作品を見る
                <ArrowRight size={16} className="opacity-70" />
              </button>
              <button
                onClick={() => scrollTo(SectionId.AI)}
                className="inline-flex items-center justify-center gap-2 rounded-full px-2 py-4 text-ink-muted hover:text-ink transition sm:px-4"
              >
                サービスを見る
                <ArrowRight size={16} className="opacity-70" />
              </button>
            </div>

            {/* Trust */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-ink-subtle">
              <div className="flex items-center gap-2">
                <span ref={yearsRef} className="font-serif text-2xl text-ink">{yearsValue}+</span>
                <span className="font-mono uppercase tracking-widest">Years</span>
              </div>
              <span className="h-4 w-px bg-line/50" />
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl text-ink">映画・TV</span>
                <span className="font-mono uppercase tracking-widest">Poster</span>
              </div>
              <span className="h-4 w-px bg-line/50" />
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl text-ink">AI×写真</span>
                <span className="font-mono uppercase tracking-widest">One-stop</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] border border-line bg-canvas-2/40 backdrop-blur-sm p-4 shadow-2xl">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-7">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                    <img
                      src="/images/portfolio/man%20wearing%20suits%20on%20top%20of%20the%20building.jpg"
                      alt="ポートフォリオ：ビジネスプロフィール"
                      className="w-full h-full object-cover"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                </div>
                <div className="col-span-5 flex flex-col gap-3">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                    <img
                      src="/images/portfolio/teacher%20in%20lab.png"
                      alt="ポートフォリオ：企業の現場撮影"
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  </div>
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                    <img
                      src="/images/portfolio/happy%20guy%20in%20night%20town.png"
                      alt="ポートフォリオ：ブランディング撮影"
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-ink font-medium">写真は、会社の信用を“瞬時に”伝える。</p>
                  <p className="mt-1 text-xs text-ink-subtle leading-relaxed">
                    まずは用途（名刺／HP／採用／SNS）から逆算して、撮るべきカットを設計します。
                  </p>
                </div>
                <button
                  onClick={() => navigate('/portfolio')}
                  className="shrink-0 rounded-full border border-line bg-canvas/70 px-4 py-2 text-xs font-mono uppercase tracking-widest text-ink hover:bg-canvas-2 transition"
                >
                  More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => scrollTo(SectionId.ABOUT)}
            className="group inline-flex items-center gap-2 text-ink-subtle hover:text-ink transition"
            aria-label="次のセクションへ"
          >
            <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
            <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

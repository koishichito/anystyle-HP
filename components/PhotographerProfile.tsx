import React from 'react';
import { SectionId } from '../types';
import { Award, Camera, ExternalLink, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PhotographerProfile: React.FC = () => {
  const navigate = useNavigate();

  const achievements = [
    {
      year: '2003',
      title: '踊る大捜査線 THE MOVIE 2',
      description: 'パブリシティ撮影担当。日本実写映画の歴代興行収入1位を記録。'
    },
    {
      year: '2004',
      title: 'WATER BOYS',
      description: 'ポスター撮影。フジテレビ年間ポスターベストアワード選出。'
    },
    {
      year: '2024',
      title: 'Any Style In Europe',
      description: '2000-2001年のヨーロッパ撮影作品集（Kindle版）を出版。'
    }
  ];

  const { ref: sectionRef, isVisible } = useScrollReveal();

  return (
    <section id={SectionId.PROFILE} className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/portfolio/man%20wearing%20suits%20on%20top%20of%20the%20building.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20 dark:opacity-25 blur-[2px] scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/95 to-canvas" />
      </div>

      <div ref={sectionRef} className={`mx-auto max-w-7xl px-6 reveal ${isVisible ? 'visible' : ''}`}>
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Profile Card */}
          <div className="lg:w-[360px] lg:sticky lg:top-24">
            <div className="rounded-3xl border border-line bg-canvas-2/55 backdrop-blur-sm p-6 shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                <img
                  src="/images/profile/sasho.jpeg"
                  alt="佐粧俊之"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 text-gold-500">
                  <User size={18} />
                  <span className="text-xs font-mono uppercase tracking-[0.25em]">Photographer</span>
                </div>
                <h3 className="mt-3 text-2xl font-serif text-ink">佐粧 俊之</h3>
                <p className="text-sm text-ink-subtle">Toshiyuki Sasho</p>
                <p className="mt-2 text-xs font-mono text-gold-500">株式会社anystyle 代表取締役</p>

                <div className="mt-5 h-px w-full bg-line/60" />
                <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                  1964年名古屋生まれ。写真家・長濱治に師事。1995年独立。
                  雑誌の表紙、映画ポスター、広告写真など、時代を象徴するビジュアルを撮影。
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[{ k: '経験', v: '30+' }, { k: '領域', v: '映画/広告' }, { k: '強み', v: '演出力' }].map((s) => (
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
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold-500">Profile</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-serif text-ink">撮影を担当するのは、写真家 佐粧俊之。</h2>
              <p className="mt-4 text-ink-muted leading-relaxed max-w-3xl">
                被写体の“一瞬の真価”を見逃さない眼と、最大限に引き出す演出力。
                その技術を、Web・AIと組み合わせて「長く効く資産」へ変換します。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6">
                <h4 className="flex items-center gap-2 text-ink font-serif text-xl">
                  <Camera size={20} className="text-gold-500" />
                  30年以上の商業撮影経験
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  雑誌の表紙、映画ポスター、広告写真など、用途の厳しい現場で鍛えられた“伝えるための写真”。
                  目的（名刺／採用／EC／ブランディング）から逆算し、必要なカットを設計します。
                </p>
              </div>

              <div className="rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6">
                <h4 className="flex items-center gap-2 text-ink font-serif text-xl">
                  <Award size={20} className="text-gold-500" />
                  写真家としての哲学
                </h4>
                <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                  {[
                    'レンタル衣装ではなく“自分の物”で撮る（時間が経っても思い出せる写真に）',
                    'ただ綺麗に撮るのではなく「どう使うか」まで提案する（広告の視点）',
                  ].map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-gradient-to-b from-canvas-2/45 to-canvas-3/25 p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <h4 className="text-xl font-serif text-ink flex items-center gap-2">
                  <Award size={20} className="text-gold-500" />
                  主な実績
                </h4>
                <button
                  onClick={() => navigate('/portfolio')}
                  className="group inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-4 py-2 text-xs font-mono uppercase tracking-widest text-ink hover:bg-canvas-2 transition"
                >
                  作品を見る
                  <ExternalLink size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              <div className="mt-6 divide-y divide-line/60">
                {achievements.map((item) => (
                  <div key={item.year} className="py-4 flex gap-4">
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

export default PhotographerProfile;

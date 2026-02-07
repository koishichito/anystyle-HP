import React from 'react';
import { SectionId } from '../types';
import { Camera, Building2, Heart, ArrowRight, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionDivider from './SectionDivider';

const PhotographySection: React.FC = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Building2,
      title: 'ビジネスプロフィール',
      description:
        '経営者・士業・コンサルタントの方へ。名刺やWebサイトで“信頼”を伝えるポートレートを撮影します。',
      examples: ['経営者プロフィール', 'Webサイト用写真', '講演者紹介写真'],
    },
    {
      icon: Camera,
      title: '商品・店舗撮影',
      description:
        'ECサイトや販促物用の商品写真、店舗の雰囲気を伝える写真を撮影。購買意欲を高める構図を提案します。',
      examples: ['商品カタログ', '店舗・施設紹介', '施術風景'],
    },
    {
      icon: Heart,
      title: 'エンディングフォト',
      description:
        '人生の記録を残したい方へ。言葉とともに、ご家族へ伝えるメッセージを写真と映像で残します。',
      examples: ['生前撮影', 'メッセージビデオ', 'ファミリーヒストリー'],
    },
  ];

  const features = [
    {
      title: '出張撮影対応',
      description: 'オフィス、店舗、ご自宅など、ご希望の場所に機材を持参して撮影します。',
    },
    {
      title: '丁寧なヒアリング',
      description: '用途や想いを伺い、撮るべきカットと見せ方を事前に設計します。',
    },
    {
      title: 'デジタル活用の提案',
      description: '撮った写真をNFC名刺やチャット付きHPへ実装する方法もご提案できます。',
    },
  ];

  const gallery = [
    { src: "/images/portfolio/man%20on%20the%20motorcycle.jpg", alt: 'ポートフォリオ：ブランディング撮影' },
    { src: "/images/portfolio/salayman%20wearing%20glasses.png", alt: 'ポートフォリオ：ビジネスプロフィール' },
    { src: "/images/portfolio/europian%20middle-aged%20man.png", alt: 'ポートフォリオ：人物撮影' },
    { src: "/images/portfolio/teacher%20in%20lab.png", alt: 'ポートフォリオ：現場撮影' },
    { src: "/images/portfolio/child%20playing%20piano.png", alt: 'ポートフォリオ：ファミリー撮影' },
    { src: "/images/portfolio/enjoying%20girl%20in%20pool.png", alt: 'ポートフォリオ：ライフスタイル' },
  ];

  const { ref: sectionRef, isVisible } = useScrollReveal();

  return (
    <section id={SectionId.PHOTO} className="py-20 md:py-28">
      <SectionDivider variant="gold" />
      <div ref={sectionRef} className={`mx-auto max-w-7xl px-6 reveal ${isVisible ? 'visible' : ''}`}>
        <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-gold-500">
              <Camera size={18} />
              <span className="text-xs font-mono uppercase tracking-[0.25em]">Photography</span>
            </div>
            <h2 className="mt-4 text-3xl md:text-5xl font-serif text-ink leading-tight">
              本物だけが持つ力を、<br />
              <span className="text-ink-muted">写真で捉える。</span>
            </h2>
            <p className="mt-5 text-ink-muted leading-relaxed">
              ただ“綺麗”なだけではなく、用途（名刺／採用／EC／ブランディング）に効く写真を。
              30年以上の商業撮影経験を活かし、構図・光・演出を設計します。
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/portfolio')}
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-5 py-3 text-xs font-mono uppercase tracking-widest text-ink hover:bg-canvas-2 transition"
            >
              作例を見る
              <ExternalLink size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Services */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group card-glow rounded-3xl border border-line bg-canvas-2/40 backdrop-blur-sm p-6 hover:bg-canvas-2/70 transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-line flex items-center justify-center text-gold-500 mb-5 group-hover:scale-105 transition-transform">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-serif text-ink mb-3">{service.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-5">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.examples.map((example) => (
                    <span
                      key={example}
                      className="text-[11px] text-ink-subtle bg-canvas/60 px-3 py-1 rounded-full border border-line"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery */}
        <div className="rounded-3xl border border-line bg-gradient-to-b from-canvas-2/45 to-canvas-3/25 p-6 md:p-8 mb-12 md:mb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-ink-subtle">Preview</p>
              <h3 className="mt-2 text-xl md:text-2xl font-serif text-ink">作例プレビュー</h3>
            </div>
            <button
              onClick={() => navigate('/portfolio')}
              className="inline-flex items-center gap-2 text-ink-muted hover:text-ink transition"
            >
              <span className="text-xs font-mono uppercase tracking-widest">ポートフォリオへ</span>
              <ArrowRight size={16} className="opacity-70" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {gallery.map((img) => (
              <button
                key={img.src}
                type="button"
                onClick={() => navigate('/portfolio')}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-canvas group"
                aria-label={`${img.alt}（ポートフォリオへ移動）`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 text-left opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs font-medium line-clamp-2">{img.alt}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-line/50 pt-10">
          {features.map((feature) => (
            <div key={feature.title} className="group">
              <h4 className="text-ink font-serif text-lg mb-3 flex items-center gap-3">
                <ArrowRight size={18} className="text-gold-500 group-hover:translate-x-0.5 transition-transform" />
                {feature.title}
              </h4>
              <p className="text-ink-subtle text-sm leading-relaxed pl-8">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotographySection;

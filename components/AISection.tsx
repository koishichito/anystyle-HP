import React from 'react';
import { SectionId } from '../types';
import { Smartphone, MessageSquare, Users, Globe, ArrowRight, Zap } from 'lucide-react';
import GeminiConceptGenerator from './GeminiConceptGenerator';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionDivider from './SectionDivider';

const AISection: React.FC = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'NFC名刺',
      subtitle: 'かざすだけでホームページを表示',
      description: 'スマホにかざすだけで、あなたのプロフィールページが開きます。紙の名刺では伝えきれない会社の魅力を、動画や写真とともに届けられます。',
      features: ['名刺交換の印象が変わる', '動画・写真を即時共有', '更新も自由自在'],
      color: 'amber'
    },
    {
      icon: MessageSquare,
      title: 'チャット機能付きHP',
      subtitle: 'お客様の質問に24時間対応',
      description: '御社の情報を学習したAIチャットボットをホームページに設置。営業時間外でも、お客様の質問に的確に回答します。',
      features: ['問い合わせ対応の負担軽減', 'よくある質問を自動回答', '見込み客の取りこぼし防止'],
      color: 'blue'
    },
    {
      icon: Users,
      title: 'AIアバター / VTuber',
      subtitle: '御社の「顔」をデジタルで表現',
      description: '代表者や社員の分身となるAIアバターを作成。動画コンテンツやライブ配信で、人手をかけずに情報発信を続けられます。',
      features: ['顔出しNGでも動画発信', '多言語対応も可能', '一度作れば繰り返し使える'],
      color: 'purple'
    },
    {
      icon: Globe,
      title: 'デジタルツイン',
      subtitle: '経営者の知見をAIに継承',
      description: '経営者やキーパーソンの考え方・判断基準をAIに学習させ、社内外の相談対応に活用。属人化した知識を資産に変えます。',
      features: ['後継者育成の補助', '社内ナレッジの蓄積', '対外的なブランディング'],
      color: 'cyan'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { border: string; text: string; iconBg: string }> = {
      amber: { border: 'hover:border-amber-500/40', text: 'text-amber-500', iconBg: 'bg-amber-500/10' },
      blue: { border: 'hover:border-sky-500/40', text: 'text-sky-500', iconBg: 'bg-sky-500/10' },
      purple: { border: 'hover:border-purple-500/40', text: 'text-purple-400', iconBg: 'bg-purple-500/10' },
      cyan: { border: 'hover:border-cyan-500/40', text: 'text-cyan-500', iconBg: 'bg-cyan-500/10' },
    };
    return colors[color] || colors.amber;
  };

  const { ref: sectionRef, isVisible } = useScrollReveal();

  return (
    <section id={SectionId.AI} className="py-20 md:py-28 relative overflow-hidden">
      <SectionDivider variant="sky" />
      {/* Cyber Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.06] dark:opacity-[0.10]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.35) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Soft glow */}
      <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-sky-500/10 blur-[90px]" />
      <div className="absolute -bottom-44 -left-32 w-[560px] h-[560px] rounded-full bg-cyan-500/10 blur-[110px]" />

      <div ref={sectionRef} className={`mx-auto max-w-7xl px-6 relative z-10 reveal ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 text-sky-500 border border-sky-500/30 px-4 py-2 rounded-full bg-canvas/60 backdrop-blur-sm mb-6">
            <Zap size={16} />
            <span className="uppercase tracking-widest text-xs font-mono">Digital Services</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-ink mb-5">
            プロの品質を、<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-400">テクノロジーで拡張する。</span>
          </h2>
          <p className="max-w-2xl mx-auto text-ink-muted leading-relaxed">
            人手が足りない、でも情報発信は続けたい。
            そんな課題を、AI・Web・NFCで“運用できる形”にして解決します。撮影した写真・動画を最大限に活用できる仕組みをご提案します。
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            const Icon = service.icon;

            return (
              <div
                key={index}
                className={`card-glow card-glow-ai rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6 md:p-8 ${colors.border} transition-all duration-500 group`}
              >
                <div className={`w-14 h-14 ${colors.iconBg} border border-line rounded-2xl flex items-center justify-center mb-6 ${colors.text} group-hover:scale-110 transition-transform`}>
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl text-ink font-serif mb-2">{service.title}</h3>
                <p className={`text-sm ${colors.text} mb-4 font-mono`}>{service.subtitle}</p>
                <p className="text-ink-muted text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="text-ink-subtle text-xs space-y-2 font-mono">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <ArrowRight size={12} className={colors.text} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Integration Message */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-500/10 to-transparent border border-line p-8 md:p-12 mb-10 md:mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-serif text-ink mb-4">
              撮影とセットで、より効果的に。
            </h3>
            <p className="text-ink-muted leading-relaxed mb-6">
              これらのサービスは単体でもご利用いただけますが、
              写真・動画撮影と組み合わせることで最大の効果を発揮します。
              「撮ったコンテンツをどう活かすか」まで一緒に考えます。
            </p>
            <button
              onClick={() => document.getElementById(SectionId.CONTACT)?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-sky-600 dark:text-sky-400 hover:opacity-80 transition-opacity font-medium"
            >
              <span>まずは相談する</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Interactive Demo */}
        <GeminiConceptGenerator />

      </div>
    </section>
  );
};

export default AISection;
import React from 'react';
import { SectionId } from '../types';
import { CheckCircle2, MessageSquareText, Camera, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionDivider from './SectionDivider';

const About: React.FC = () => {
  const values = [
    {
      title: '撮って終わりにしない',
      description:
        '写真・動画は「納品して完了」になりがち。用途まで設計し、運用できる資産として仕上げます。',
    },
    {
      title: '技術は“目的”ではなく“道具”',
      description:
        'AIやNFCは手段。御社の課題解決に必要なものだけを、シンプルな形で組み込みます。',
    },
    {
      title: '伝わる形に落とし込む',
      description:
        '30年以上の商業撮影で培った「見せ方」を、Web・UI・コンテンツ設計まで一貫して反映します。',
    },
  ];

  const process = [
    {
      step: '01',
      icon: MessageSquareText,
      title: 'ヒアリング & コンセプト',
      body: '誰に、何を、どう伝えるか。目的と導線から“撮るべきカット”を決めます。',
    },
    {
      step: '02',
      icon: Camera,
      title: '撮影 & レタッチ',
      body: '信用・温度感・世界観。狙いを定めた演出で、使えるビジュアルに仕上げます。',
    },
    {
      step: '03',
      icon: Sparkles,
      title: '実装 & 運用設計',
      body: 'Web／NFC名刺／AIチャットなどへ実装。更新し続けられる形で納品します。',
    },
  ];

  const { ref: sectionRef, isVisible } = useScrollReveal();

  return (
    <section id={SectionId.ABOUT} className="py-20 md:py-28">
      <SectionDivider variant="gold" />
      <div ref={sectionRef} className={`mx-auto max-w-7xl px-6 reveal ${isVisible ? 'visible' : ''}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Copy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold-500">What We Do</p>
            <h2 className="mt-4 text-3xl md:text-4xl font-serif leading-tight text-ink">
              技術は、想いを運ぶ器。
              <span className="block mt-2 text-ink-muted">だから“使いどころ”がすべて。</span>
            </h2>

            <div className="mt-6 h-px w-24 bg-gradient-to-r from-gold-500 to-transparent" />

            <p className="mt-6 text-ink-muted leading-relaxed">
              どれほどAIが進化しても、伝えるべき「核」がなければ人の心は動きません。
              私たちは写真家としてその核を捉え、デジタル技術で社会へ、そして次代へと届けます。
            </p>

            <div className="mt-8 rounded-2xl border border-line bg-canvas-2/55 backdrop-blur-sm p-6">
              <p className="text-sm font-medium text-ink">このサイトで分かること</p>
              <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                {[
                  '撮影サービス（プロフィール／商品・店舗／エンディングフォト）',
                  'NFC名刺・AIチャット・デジタルツインなどのデジタル支援',
                  '実績・作例（ポートフォリオ）',
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <CheckCircle2 size={18} className="text-gold-500 shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Value cards + Process */}
          <div className="lg:col-span-7 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="card-glow rounded-2xl border border-line bg-canvas-2/40 backdrop-blur-sm p-6 hover:bg-canvas-2/70 transition"
                >
                  <h3 className="text-base font-serif text-ink">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{value.description}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-line bg-gradient-to-b from-canvas-2/50 to-canvas-3/30 p-6 md:p-8">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-ink-subtle">How it works</p>
              <h3 className="mt-3 text-xl md:text-2xl font-serif text-ink">成果につながる、3ステップ</h3>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {process.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.step} className="rounded-2xl bg-canvas/40 border border-line p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gold-500">
                          <Icon size={18} />
                          <span className="text-xs font-mono tracking-widest">STEP {p.step}</span>
                        </div>
                      </div>
                      <p className="mt-3 text-sm font-medium text-ink">{p.title}</p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-subtle">{p.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

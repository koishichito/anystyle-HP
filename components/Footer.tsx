import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-line/50 bg-canvas-2 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="mb-12 md:mb-0">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="/images/logo.png"
                alt="Any Style株式会社 ロゴ"
                className="h-10 w-10 rounded-lg shadow-sm ring-1 ring-line/20 object-cover"
                loading="lazy"
                decoding="async"
              />
              <span className="text-xl font-serif font-bold tracking-widest text-ink">
                Any Style
              </span>
            </div>
            <p className="text-ink-subtle max-w-xs mb-6">
              Tokyo, Japan.<br />
              Exclusive Services for Corporate Leaders.
            </p>
            <a href="mailto:anystyle06@gmail.com" className="inline-flex items-center gap-2 text-ink border-b border-gold-500 pb-1 hover:text-gold-500 transition-colors">
              anystyle06@gmail.com
              <ArrowUpRight size={16} className="opacity-70" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <h4 className="text-ink font-serif mb-5">Business</h4>
              <ul className="space-y-3 text-ink-subtle text-sm">
                <li><a href="/#photography" className="hover:text-ink transition-colors">撮影サービス</a></li>
                <li><a href="/#ai" className="hover:text-ink transition-colors">デジタル支援（AI / NFC / Web）</a></li>
                <li><a href="/portfolio" className="hover:text-ink transition-colors">ポートフォリオ</a></li>
                <li><a href="/#contact" className="hover:text-ink transition-colors">お問い合わせ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-ink font-serif mb-5">Notes</h4>
              <ul className="space-y-3 text-ink-subtle text-sm">
                <li className="leading-relaxed">※ 価格・納期は内容により変動します（まずは無料相談で要件を整理します）。</li>
                <li className="leading-relaxed">※ 生成AIの実装は、機密性・運用ルールを前提に設計します。</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-line/60 flex flex-col md:flex-row justify-between items-center text-xs text-ink-subtle">
          <p>&copy; {new Date().getFullYear()} Anystyle Inc. All rights reserved.</p>
          <p className="mt-4 md:mt-0 font-mono">Designed with Art & Intelligence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useEffect, useMemo, useState } from 'react';
import { SectionId } from '../types';
import { X, ChevronLeft, ChevronRight, Filter } from 'lucide-react';

type Category = 'すべて' | 'ビジネス' | 'ライフスタイル' | 'ファミリー' | 'ロケーション';

type ImageItem = {
  src: string;
  alt: string;
  category: Category;
};

const Portfolio: React.FC = () => {
  const items: ImageItem[] = useMemo(
    () => [
      {
        src: "/images/portfolio/man%20wearing%20suits%20on%20top%20of%20the%20building.jpg",
        alt: "Man on building",
        category: 'ビジネス',
      },
      {
        src: "/images/portfolio/salayman%20wearing%20glasses.png",
        alt: "Salaryman wearing glasses",
        category: 'ビジネス',
      },
      {
        src: "/images/portfolio/europian%20middle-aged%20man.png",
        alt: "European middle-aged man",
        category: 'ビジネス',
      },
      {
        src: "/images/portfolio/middle%20aged%20handsome%20man.png",
        alt: "Middle aged handsome man",
        category: 'ビジネス',
      },
      {
        src: "/images/portfolio/teacher%20in%20lab.png",
        alt: "Teacher in lab",
        category: 'ビジネス',
      },
      {
        src: "/images/portfolio/happy%20guy%20in%20night%20town.png",
        alt: "Happy guy in night town",
        category: 'ライフスタイル',
      },
      {
        src: "/images/portfolio/man%20on%20the%20motorcycle.jpg",
        alt: "Man on motorcycle",
        category: 'ライフスタイル',
      },
      {
        src: "/images/portfolio/enjoying%20girl%20in%20pool.png",
        alt: "Girl in pool",
        category: 'ライフスタイル',
      },
      {
        src: "/images/portfolio/child%20playing%20piano.png",
        alt: "Child playing piano",
        category: 'ファミリー',
      },
      {
        src: "/images/portfolio/child%20on%20mother%20lap%20playing%20piano.png",
        alt: "Child on mother's lap",
        category: 'ファミリー',
      },
      {
        src: "/images/portfolio/piano%20in%20beach.png",
        alt: "Piano in beach",
        category: 'ロケーション',
      },
      {
        src: "/images/portfolio/3%20foregin%20mans.png",
        alt: "3 foreign men",
        category: 'ロケーション',
      },
    ],
    []
  );

  const categories: Category[] = ['すべて', 'ビジネス', 'ライフスタイル', 'ファミリー', 'ロケーション'];
  const [activeCategory, setActiveCategory] = useState<Category>('すべて');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'すべて') return items;
    return items.filter((it) => it.category === activeCategory);
  }, [activeCategory, items]);

  const activeItem = openIndex !== null ? filtered[openIndex] : null;

  const close = () => setOpenIndex(null);
  const prev = () => setOpenIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () => setOpenIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, filtered.length]);

  return (
    <section id={SectionId.PORTFOLIO} className="py-20 md:py-28 border-t border-line/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 md:mb-14 text-center">
          <p className="text-xs font-mono text-gold-500 uppercase tracking-[0.25em]">Portfolio</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-serif text-ink">Works & Collections</h2>
          <p className="mt-4 text-ink-muted max-w-2xl mx-auto leading-relaxed">
            人物・ビジネス・ライフスタイルまで。用途に合わせて“伝わる写真”を設計します。
          </p>
          <div className="mt-7 h-px w-28 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-ink-subtle">
            <Filter size={16} className="text-gold-500" />
            <span className="text-xs font-mono uppercase tracking-widest">Filter</span>
          </div>
          <div className="flex flex-wrap justify-center sm:justify-end gap-2">
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-mono uppercase tracking-widest border transition ${active
                    ? 'bg-gold-500 text-black border-gold-500'
                    : 'bg-canvas/60 text-ink border-line hover:bg-canvas-2'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filtered.map((img, index) => (
            <button
              key={`${img.src}-${index}`}
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative overflow-hidden rounded-2xl border border-line bg-canvas aspect-[4/5] text-left"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white font-medium text-sm">{img.alt}</p>
                <p className="text-white/70 text-xs mt-1 font-mono uppercase tracking-widest">{img.category}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {activeItem && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60]">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />

            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="relative w-full max-w-5xl rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl overflow-hidden">
                <div className="absolute top-3 right-3 flex gap-2 z-10">
                  <button
                    onClick={close}
                    className="rounded-full bg-black/40 hover:bg-black/60 text-white p-2 border border-white/10 transition"
                    aria-label="閉じる"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-8 bg-black">
                    <img
                      src={activeItem.src}
                      alt={activeItem.alt}
                      className="w-full h-full object-contain max-h-[75vh]"
                      decoding="async"
                    />
                  </div>
                  <div className="md:col-span-4 p-6 md:p-7 text-white">
                    <p className="text-xs font-mono uppercase tracking-[0.25em] text-white/60">{activeItem.category}</p>
                    <h3 className="mt-3 text-2xl font-serif">{activeItem.alt}</h3>
                    <p className="mt-4 text-white/70 text-sm leading-relaxed">
                      クリックで拡大表示。左右キーで前後の写真へ移動できます。
                    </p>

                    <div className="mt-6 flex gap-3">
                      <button
                        onClick={prev}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-3 text-xs font-mono uppercase tracking-widest"
                      >
                        <ChevronLeft size={16} />
                        Prev
                      </button>
                      <button
                        onClick={next}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-3 text-xs font-mono uppercase tracking-widest"
                      >
                        Next
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    <p className="mt-6 text-white/50 text-xs">
                      Esc で閉じる / ← → で移動
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;

import React, { useMemo, useState } from 'react';
import { SectionId } from '../types';
import { Mail, Clock, ShieldCheck, ArrowRight, Copy, Check } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionDivider from './SectionDivider';

type ContactForm = {
  name: string;
  company: string;
  email: string;
  message: string;
};

const CONTACT_EMAIL = 'anystyle06@gmail.com';

const buildMailto = (data: ContactForm) => {
  const subject = encodeURIComponent('【無料相談】お問い合わせ');
  const body = encodeURIComponent(
    [
      '下記内容でお問い合わせします。',
      '',
      `お名前: ${data.name}`,
      `会社名: ${data.company}`,
      `メール: ${data.email}`,
      '',
      'ご相談内容:',
      data.message,
      '',
      '---',
      '※ 返信は原則1〜2営業日以内を目安にしております。',
    ].join('\n')
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
};

const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactForm>({
    name: '',
    company: '',
    email: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mailto = useMemo(() => buildMailto(form), [form]);

  const canSubmit = form.name.trim() && form.email.trim() && form.message.trim();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      setError('必須項目（お名前／メール／ご相談内容）を入力してください。');
      return;
    }
    setError(null);
    setSubmitting(true);

    // Try copying a clean text version for people who don’t like mailto.
    const plain =
      `お名前: ${form.name}\n` +
      `会社名: ${form.company}\n` +
      `メール: ${form.email}\n\n` +
      `ご相談内容:\n${form.message}`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(plain);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // ignore
    } finally {
      setSubmitting(false);
    }

    // Open user’s mail client.
    window.location.href = mailto;
  };

  const { ref: sectionRef, isVisible } = useScrollReveal();

  return (
    <section id={SectionId.CONTACT} className="py-20 md:py-28 relative overflow-hidden">
      <SectionDivider variant="gold" />
      {/* Background accents */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-canvas to-canvas-2" />
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-gold-500/10 blur-[90px]" />
        <div className="absolute -bottom-40 -right-24 w-[560px] h-[560px] rounded-full bg-sky-500/10 blur-[110px]" />
      </div>

      <div ref={sectionRef} className={`mx-auto max-w-7xl px-6 reveal ${isVisible ? 'visible' : ''}`}>
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Copy */}
          <div className="lg:w-[420px]">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold-500">Contact</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-serif text-ink">無料相談で、まず要件を整理しましょう。</h2>
            <p className="mt-4 text-ink-muted leading-relaxed">
              「何を撮るべきか」「どこに載せるべきか」「AIは本当に必要か」。
              ここが曖昧なまま進めると、成果につながりにくくなります。
              まずは短時間の無料相談で“目的と導線”を整理します。
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-line bg-canvas/60 p-4">
                <Mail size={18} className="text-gold-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-ink">メール</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-ink-muted hover:text-ink transition">
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-line bg-canvas/60 p-4">
                <Clock size={18} className="text-gold-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-ink">返信目安</p>
                  <p className="text-sm text-ink-muted">1〜2営業日以内</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-line bg-canvas/60 p-4">
                <ShieldCheck size={18} className="text-gold-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-ink">機密の扱い</p>
                  <p className="text-sm text-ink-muted">守秘前提で運用設計します（必要に応じてNDA）。</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="flex-1">
            <div className="rounded-3xl border border-line bg-canvas-2/45 backdrop-blur-sm p-6 md:p-8 shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-serif text-ink">お問い合わせフォーム</h3>
                <a
                  href={mailto}
                  className="hidden sm:inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-4 py-2 text-xs font-mono uppercase tracking-widest text-ink hover:bg-canvas-2 transition"
                >
                  メーラーで開く
                  <ArrowRight size={16} className="opacity-70" />
                </a>
              </div>

              <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-ink-subtle mb-2">
                    お名前 <span className="text-gold-500">*</span>
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-2xl bg-canvas border border-line p-4 text-ink placeholder:text-ink-subtle/60 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                    placeholder="例：山田 太郎"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-ink-subtle mb-2">
                    会社名
                  </label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    className="w-full rounded-2xl bg-canvas border border-line p-4 text-ink placeholder:text-ink-subtle/60 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                    placeholder="例：株式会社〇〇"
                    autoComplete="organization"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-mono uppercase tracking-widest text-ink-subtle mb-2">
                    メール <span className="text-gold-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-2xl bg-canvas border border-line p-4 text-ink placeholder:text-ink-subtle/60 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                    placeholder="例：taro@example.com"
                    autoComplete="email"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-mono uppercase tracking-widest text-ink-subtle mb-2">
                    ご相談内容 <span className="text-gold-500">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="min-h-[160px] w-full rounded-2xl bg-canvas border border-line p-4 text-ink placeholder:text-ink-subtle/60 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                    placeholder="例：採用サイトを改善したい／代表プロフィール撮影とNFC名刺を検討している／AIチャットで問い合わせ対応を自動化したい、など"
                  />
                </div>

                {error && (
                  <div className="md:col-span-2">
                    <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
                  </div>
                )}

                <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 text-black px-7 py-4 font-mono text-xs uppercase tracking-widest shadow-xl shadow-gold-500/20 hover:brightness-110 transition disabled:opacity-60"
                  >
                    送信してメーラーを開く
                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(
                          `お名前: ${form.name}\n会社名: ${form.company}\nメール: ${form.email}\n\nご相談内容:\n${form.message}`
                        );
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2500);
                      } catch {
                        // ignore
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-canvas/60 px-5 py-4 text-xs font-mono uppercase tracking-widest text-ink hover:bg-canvas-2 transition"
                  >
                    {copied ? <Check size={16} className="text-gold-500" /> : <Copy size={16} className="opacity-70" />}
                    {copied ? 'コピーしました' : '内容をコピー'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

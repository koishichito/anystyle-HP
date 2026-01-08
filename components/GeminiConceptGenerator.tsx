import React, { useState, useCallback } from 'react';
import { generateExecutiveConcept } from '../services/geminiService';
import { AIConceptResponse } from '../types';
import { Sparkles, Loader2, RefreshCcw } from 'lucide-react';

const GeminiConceptGenerator: React.FC = () => {
  const [formData, setFormData] = useState({
    industry: '',
    style: '',
    goals: ''
  });
  const [result, setResult] = useState<AIConceptResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!formData.industry || !formData.style) {
      setError("必須項目を入力してください。");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const data = await generateExecutiveConcept(formData.industry, formData.style, formData.goals);
      setResult(data);
    } catch (e) {
      setError("分析に失敗しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  }, [formData]);

  const hasApiKey = Boolean((process.env.API_KEY || '').trim());

  return (
    <div className="w-full max-w-4xl mx-auto bg-canvas-2/45 border border-line backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
      {/* Decor */}
      <div className="absolute top-0 right-0 p-4 opacity-20">
        <Sparkles className="text-sky-500" size={64} />
      </div>

      <h3 className="text-2xl font-sans font-light text-ink mb-6 flex items-center gap-3">
        <span className="bg-sky-500/10 text-sky-600 dark:text-sky-400 px-2 py-1 rounded text-xs font-mono uppercase tracking-wider">Live Demo</span>
        AI コンセプト・アーキテクト
      </h3>
      <p className="text-ink-muted mb-2 text-sm">
        私たちの戦略立案能力をご体験ください。あなたの専門的なパラメータを入力すると、AIデジタルツインの初期コンセプトが生成されます。
      </p>

      <p className="text-ink-subtle text-xs mb-8">
        {hasApiKey ? 'APIキーが設定されている場合は実際にAIが生成します。' : 'APIキー未設定でも、デモ用のサンプル結果が表示されます。'}
      </p>

      {!result ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-ink-subtle mb-2">業界 / 分野</label>
              <input 
                type="text" 
                placeholder="例：フィンテック、不動産、医療経営..."
                className="w-full bg-canvas border border-line rounded-2xl p-4 text-ink focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none placeholder:text-ink-subtle/60"
                value={formData.industry}
                onChange={(e) => setFormData({...formData, industry: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-ink-subtle mb-2">リーダーシップのスタイル</label>
              <input 
                type="text" 
                placeholder="例：ビジョナリー、保守的、革新的..."
                className="w-full bg-canvas border border-line rounded-2xl p-4 text-ink focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none placeholder:text-ink-subtle/60"
                value={formData.style}
                onChange={(e) => setFormData({...formData, style: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-ink-subtle mb-2">戦略的ゴール (任意)</label>
              <input 
                type="text" 
                placeholder="例：レガシーの継承、グローバル展開..."
                className="w-full bg-canvas border border-line rounded-2xl p-4 text-ink focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none placeholder:text-ink-subtle/60"
                value={formData.goals}
                onChange={(e) => setFormData({...formData, goals: e.target.value})}
              />
            </div>
            
            {error && <p className="text-red-500 dark:text-red-400 text-sm">{error}</p>}

            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="group w-full bg-sky-600 hover:bg-sky-500 text-white py-4 rounded-2xl font-mono text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg shadow-sky-500/10"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              {loading ? '分析中...' : 'コンセプトを生成'}
            </button>
          </div>
          
          <div className="hidden md:flex items-center justify-center bg-canvas/50 rounded-2xl border border-dashed border-line text-ink-subtle text-center p-8">
            <p>入力すると、AIが“初期コンセプト”を生成します。</p>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in-up">
          <div className="border-l-4 border-sky-500 pl-6 mb-8">
            <h4 className="text-3xl text-ink font-serif mb-2">{result.conceptTitle}</h4>
            <p className="text-sky-600 dark:text-sky-400 font-mono text-sm uppercase tracking-wider">{result.tagline}</p>
          </div>
          
          <div className="bg-canvas p-6 rounded-2xl border border-line mb-8">
            <h5 className="text-ink-subtle text-xs uppercase tracking-widest mb-3">Executive Summary</h5>
            <p className="text-ink-muted leading-relaxed">{result.executiveSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.keyFeatures.map((feature, idx) => (
              <div key={idx} className="bg-sky-500/10 p-4 rounded-2xl border border-sky-500/20">
                 <p className="text-ink text-sm">{feature}</p>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setResult(null)}
            className="mt-8 text-ink-subtle hover:text-ink flex items-center gap-2 text-sm transition-colors"
          >
            <RefreshCcw size={16} /> リセット
          </button>
        </div>
      )}
    </div>
  );
};

export default GeminiConceptGenerator;
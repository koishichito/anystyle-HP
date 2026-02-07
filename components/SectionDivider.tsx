import React from 'react';

type Variant = 'gold' | 'sky' | 'subtle';

const SectionDivider: React.FC<{ variant?: Variant }> = ({ variant = 'subtle' }) => {
  const gradients: Record<Variant, string> = {
    gold: 'from-transparent via-gold-400/50 to-transparent',
    sky: 'from-transparent via-sky-500/40 to-transparent',
    subtle: 'from-transparent via-line/30 to-transparent',
  };

  return (
    <div className="relative py-1">
      <div className={`h-px w-full bg-gradient-to-r ${gradients[variant]}`} />
      {variant !== 'subtle' && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${
            variant === 'gold' ? 'bg-gold-400/60' : 'bg-sky-500/50'
          }`}
        />
      )}
    </div>
  );
};

export default SectionDivider;

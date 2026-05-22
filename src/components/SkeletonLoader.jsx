import React from 'react';

function ShimmerBar({ className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-brand-card ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
    </div>
  );
}

export function SkeletonLoader({ variant = 'card', count = 1 }) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (variant === 'text') {
    return (
      <div className="space-y-3">
        {items.map(i => (
          <div key={i} className="space-y-2">
            <ShimmerBar className="h-4 w-3/4" />
            <ShimmerBar className="h-4 w-1/2" />
            <ShimmerBar className="h-4 w-5/6" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'circle') {
    return (
      <div className="flex items-center gap-4">
        {items.map(i => (
          <div key={i} className="flex items-center gap-3">
            <ShimmerBar className="w-10 h-10 !rounded-full shrink-0" />
            <div className="space-y-2 flex-1">
              <ShimmerBar className="h-3 w-24" />
              <ShimmerBar className="h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default: card variant
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map(i => (
        <div key={i} className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <ShimmerBar className="w-10 h-10 !rounded-xl" />
            <ShimmerBar className="w-20 h-5 !rounded-full" />
          </div>
          <div className="space-y-2">
            <ShimmerBar className="h-5 w-2/3" />
            <ShimmerBar className="h-3 w-1/3" />
          </div>
          <div className="space-y-2">
            <ShimmerBar className="h-3 w-full" />
            <ShimmerBar className="h-3 w-5/6" />
            <ShimmerBar className="h-3 w-3/4" />
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-brand-border/40">
            <ShimmerBar className="h-3 w-24" />
            <ShimmerBar className="h-8 w-20 !rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

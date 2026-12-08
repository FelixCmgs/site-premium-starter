'use client';
import { useState } from 'react';

export default function BuyButton({ priceId, disabled }: { priceId: string; disabled?: boolean }) {
  const [loading, setLoading] = useState(false);
  const buy = async () => {
    setLoading(true);
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId }),
    });
    const { url } = await res.json();
    if (url) window.location.href = url;
    else setLoading(false);
  };
  return (
    <button
      onClick={buy}
      disabled={disabled || loading}
      className="rounded-full border border-current px-5 py-2 text-xs uppercase tracking-widest
                 transition-colors hover:bg-[var(--accent)] hover:text-[var(--bg)] disabled:opacity-40"
    >
      {disabled ? 'Épuisé' : loading ? '…' : 'Acheter'}
    </button>
  );
}

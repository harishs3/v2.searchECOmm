import { useState } from 'react';
import Link from 'next/link';

export default function Checkout() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function subscribe() {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/checkout-session', {method: 'POST'});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Checkout is unavailable');
      const destination = new URL(result.url);
      if (destination.protocol !== 'https:' || destination.hostname !== 'checkout.stripe.com') throw new Error('Invalid checkout destination');
      window.location.assign(destination.href);
    } catch (error) { setError(error instanceof Error ? error.message : 'Checkout is unavailable'); setBusy(false); }
  }
  return <main className="mx-auto max-w-xl px-6 py-20"><h1 className="text-3xl font-semibold">ECOmium</h1><p className="my-6">Explore ingredient filters and product insights. Your subscription price is shown at secure checkout.</p><button className="rounded bg-green-800 px-6 py-3 text-white disabled:opacity-50" disabled={busy} onClick={subscribe}>{busy ? 'Opening checkout…' : 'Continue to secure checkout'}</button>{error && <p role="alert" className="my-4 text-red-700">{error}</p>}<p className="my-6"><Link href="/">Continue browsing</Link></p></main>;
}

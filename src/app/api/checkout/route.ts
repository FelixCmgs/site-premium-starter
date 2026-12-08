import { NextResponse } from 'next/server';
import { commerce } from '@/lib/commerce';

// Le navigateur n'envoie que l'identifiant du prix : le montant est relu côté serveur.
export async function POST(req: Request) {
  try {
    const { priceId, quantity = 1 } = await req.json();
    if (typeof priceId !== 'string') return NextResponse.json({ error: 'priceId manquant' }, { status: 400 });
    const qty = Math.min(Math.max(Number(quantity) || 1, 1), 10);
    const url = await commerce.createCheckout(priceId, qty, new URL(req.url).origin);
    return NextResponse.json({ url });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Paiement indisponible' }, { status: 500 });
  }
}

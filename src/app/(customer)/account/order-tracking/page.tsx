'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { createSupabaseClient } from '@/lib/supabase/client';

export default function OrderTrackingPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [sessionToken, setSessionToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  interface OrderDetails {
    order_number: string;
    order_status: string;
    total_paise: number;
    payment_status: string;
  }

  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setOrder(null);

    const supabase = createSupabaseClient();

    const { data, error: fetchError } = await supabase
      .from('orders')
      .select('*')
      .eq('order_number', orderNumber)
      .eq('order_session_token', sessionToken)
      .single();

    if (fetchError) {
      setError('Order not found or token invalid.');
      setIsLoading(false);
      return;
    }

    setOrder(data);
    setIsLoading(false);
  };

  return (
    <div className="bg-base min-h-screen">
      <div className="container-pooja py-12">
        <div className="mx-auto max-w-md">
          <h1 className="font-display text-3xl font-bold text-ink">Track Your Order</h1>

          <form onSubmit={handleTrackOrder} className="mt-8 space-y-6">
            <Input
              placeholder="Order Number (e.g., POJ-12345)"
              value={orderNumber}
              onChange={e => setOrderNumber(e.target.value)}
              required
            />
            <Input
              placeholder="Session Token"
              value={sessionToken}
              onChange={e => setSessionToken(e.target.value)}
              required
            />
            <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
              Track Order
            </Button>
          </form>

          {error && <p className="mt-4 text-error-600">{error}</p>}

          {order && (
            <div className="mt-8 rounded-lg border border-accent/20 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-ink">Order Details</h2>
              <p className="mt-2 text-umber">
                Status:{' '}
                <span className="font-semibold text-primary">{order.order_status}</span>
              </p>
              <p className="mt-2 text-umber">
                Total: ₹{(order.total_paise / 100).toFixed(2)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

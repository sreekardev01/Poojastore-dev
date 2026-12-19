'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { createSupabaseClient } from '@/lib/supabase/client';
import {
  orderTrackingSchema,
  type OrderTrackingForm,
} from '@/lib/validations/order-tracking';
import { ZodError } from 'zod';

export default function OrderTrackingPage() {
  const [form, setForm] = useState<OrderTrackingForm>({
    orderNumber: '',
    sessionToken: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  interface OrderDetails {
    order_number: string;
    order_status: string;
    total_paise: number;
    payment_status: string;
  }

  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Partial<OrderTrackingForm>>(
    {}
  );

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setOrder(null);
    setValidationErrors({});

    try {
      orderTrackingSchema.parse(form);
    } catch (err) {
      if (err instanceof ZodError) {
        setValidationErrors(err.flatten().fieldErrors as Partial<OrderTrackingForm>);
      }
      setIsLoading(false);
      return;
    }

    const supabase = createSupabaseClient();

    const { data, error: fetchError } = await supabase
      .from('orders')
      .select('order_number, order_status, total_paise, payment_status')
      .eq('order_number', form.orderNumber)
      .eq('order_session_token', form.sessionToken)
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
              value={form.orderNumber}
              onChange={e => setForm({ ...form, orderNumber: e.target.value })}
              error={validationErrors.orderNumber}
              required
            />
            <Input
              placeholder="Session Token"
              value={form.sessionToken}
              onChange={e => setForm({ ...form, sessionToken: e.target.value })}
              error={validationErrors.sessionToken}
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

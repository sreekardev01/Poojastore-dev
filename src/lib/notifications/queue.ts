export type NotificationType = 'order_confirmed' | 'order_shipped' | 'order_delivered';

export type NotificationChannel = 'email' | 'sms';

export interface NotificationQueueItem {
  order_id: string;
  type: NotificationType;
  channel: NotificationChannel;
  recipient: string;
  payload: Record<string, unknown>;
}

export async function addToNotificationQueue(
  supabase: {
    from: (table: string) => {
      insert: (
        row: NotificationQueueItem
      ) => Promise<{ data: unknown; error: unknown }>;
    };
  },
  item: NotificationQueueItem
): Promise<{ data: unknown; error: unknown }> {
  const { data, error } = await supabase.from('notification_queue').insert({
    order_id: item.order_id,
    type: item.type,
    channel: item.channel,
    recipient: item.recipient,
    payload: item.payload,
  });

  return { data, error };
}

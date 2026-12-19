export type Database = {
  public: {
    Tables: {
      orders: {
        Row: {
          id: string;
          order_number: string | null;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          delivery_address_line1: string;
          delivery_address_line2: string | null;
          delivery_landmark: string | null;
          delivery_area: string;
          delivery_city: string;
          delivery_state: string;
          delivery_pincode: string;
          delivery_latitude: number | null;
          delivery_longitude: number | null;
          delivery_date: string;
          delivery_slot_id: string | null;
          subtotal_paise: number;
          delivery_fee_paise: number;
          total_paise: number;
          razorpay_order_id: string | null;
          payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
          order_status:
            | 'pending'
            | 'confirmed'
            | 'preparing'
            | 'dispatched'
            | 'delivered'
            | 'cancelled';
          language: 'en' | 'te' | 'hi';
          notes: string | null;
          order_session_token: string | null;
          guest_email: string | null;
          guest_phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          customer_name: string;
          customer_phone: string;
          customer_email?: string;
          delivery_address_line1: string;
          delivery_address_line2?: string;
          delivery_landmark?: string;
          delivery_area: string;
          delivery_city?: string;
          delivery_state?: string;
          delivery_pincode: string;
          delivery_date: string;
          delivery_slot_id?: string;
          subtotal_paise: number;
          delivery_fee_paise?: number;
          total_paise: number;
          language?: 'en' | 'te' | 'hi';
          notes?: string;
          order_session_token?: string;
          guest_email?: string;
          guest_phone?: string;
        };
        Update: {
          customer_name?: string;
          customer_phone?: string;
          customer_email?: string;
          order_status?:
            | 'pending'
            | 'confirmed'
            | 'preparing'
            | 'dispatched'
            | 'delivered'
            | 'cancelled';
          payment_status?: 'pending' | 'paid' | 'failed' | 'refunded';
        };
      };
      customer_profiles: {
        Row: {
          id: string;
          auth_user_id: string | null;
          name: string;
          email: string;
          phone: string | null;
          language: 'en' | 'te' | 'hi';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          auth_user_id?: string;
          name: string;
          email: string;
          phone?: string;
          language?: 'en' | 'te' | 'hi';
        };
        Update: {
          name?: string;
          phone?: string;
          language?: 'en' | 'te' | 'hi';
        };
      };
      notification_queue: {
        Row: {
          id: string;
          order_id: string;
          type: 'order_confirmed' | 'order_shipped' | 'order_delivered';
          channel: 'email' | 'sms';
          recipient: string;
          payload: Record<string, unknown>;
          status: 'pending' | 'processing' | 'sent' | 'failed';
          retry_count: number;
          created_at: string;
          sent_at: string | null;
        };
        Insert: {
          order_id: string;
          type: 'order_confirmed' | 'order_shipped' | 'order_delivered';
          channel: 'email' | 'sms';
          recipient: string;
          payload: Record<string, unknown>;
        };
        Update: {
          status?: 'pending' | 'processing' | 'sent' | 'failed';
          sent_at?: string;
          retry_count?: number;
        };
      };
    };
    Views: {
      _: never;
    };
    Functions: {
      _: never;
    };
    Enums: {
      _: never;
    };
  };
};

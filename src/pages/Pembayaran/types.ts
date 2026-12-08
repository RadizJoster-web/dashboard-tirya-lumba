export type PaymentChannelCategory = 'DIGITAL' | 'BANK_TRANSFER';

export interface ServerPaymentChannel {
  id: string;
  category: PaymentChannelCategory;
  name: string;
  accountNumber?: string | null;
  accountHolder?: string | null;
  qrImageUrl?: string | null;
  instructions?: string | null;
  isActive: boolean;
  createdAt?: string;
}

export interface PaymentChannelPayload {
  category: PaymentChannelCategory;
  name: string;
  accountNumber?: string | null;
  accountHolder?: string | null;
  qrImageUrl?: string | null;
  instructions?: string | null;
  isActive?: boolean;
}

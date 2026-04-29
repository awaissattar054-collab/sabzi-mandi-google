/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Party {
  id: string;
  name: string;
  type: 'supplier' | 'customer';
  phone: string;
  location: string;
  balance: number;
}

export interface Item {
  id: string;
  name: string;
  category: string;
}

export interface AuctionEntry {
  id: string;
  date: string;
  itemId: string;
  supplierId: string;
  customerId: string;
  bags: number;
  weightPerBag: number;
  trashWeight: number;
  ratePerKg: number;
  commissionPercent: number;
  loadingCharges: number;
  laborCharges: number;
  marketFee: number;
  totalWeight: number;
  totalAmount: number;
  netSupplierAmount: number;
  netCustomerAmount: number;
}

export interface BardanaLog {
  id: string;
  date: string;
  partyId: string;
  itemId?: string;
  type: 'sent' | 'received';
  count: number;
  description: string;
}

export interface DailySummary {
  date: string;
  totalSales: number;
  netProfit: number;
  pendingReceivables: number;
  totalStockInward: number;
}

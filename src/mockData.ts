import { Party, Item, AuctionEntry, BardanaLog } from './types';
import { subDays, format } from 'date-fns';

export const MOCK_PARTIES: Party[] = [
  { id: 'p1', name: 'Zahid Farmer', type: 'supplier', phone: '0300-1234567', location: 'Sheikhupura', balance: 15400 },
  { id: 'p2', name: 'Akram Mashakhor', type: 'customer', phone: '0321-7654321', location: 'Lahore Mandi', balance: -8500 },
  { id: 'p3', name: 'Irfan Kissan', type: 'supplier', phone: '0345-1122334', location: 'Okara', balance: 12000 },
  { id: 'p4', name: 'Sajid Retailer', type: 'customer', phone: '0300-9988776', location: 'Model Town', balance: -25000 },
  { id: 'p5', name: 'Baba Fareed Farm', type: 'supplier', phone: '0312-3344556', location: 'Pakpattan', balance: 45000 },
  { id: 'p6', name: 'Bismillah Sabzi Store', type: 'customer', phone: '0333-4455667', location: 'Sabzazar', balance: -1200 },
];

export const MOCK_ITEMS: Item[] = [
  { id: 'i1', name: 'Potato (Red)', category: 'Root' },
  { id: 'i2', name: 'Onion (Nasik)', category: 'Bulb' },
  { id: 'i3', name: 'Tomato (Local)', category: 'Fruit' },
  { id: 'i4', name: 'Garlic (Desi)', category: 'Root' },
  { id: 'i5', name: 'Ginger (China)', category: 'Root' },
  { id: 'i6', name: 'Green Chili', category: 'Vegetable' },
];

const generateMockAuctions = (): AuctionEntry[] => {
  const auctions: AuctionEntry[] = [];
  for (let i = 0; i < 20; i++) {
    const bags = Math.floor(Math.random() * 50) + 5;
    const weightPerBag = 50;
    const trashWeight = Math.floor(Math.random() * 5);
    const ratePerKg = Math.floor(Math.random() * 100) + 20;
    const totalWeight = (bags * weightPerBag) - trashWeight;
    const totalAmount = totalWeight * ratePerKg;
    const commission = totalAmount * 0.06;
    const labor = bags * 10;
    const marketFee = totalAmount * 0.01;
    const loading = bags * 5;

    auctions.push({
      id: `a${i}`,
      date: format(subDays(new Date(), Math.floor(i / 5)), 'yyyy-MM-dd'),
      itemId: MOCK_ITEMS[i % MOCK_ITEMS.length].id,
      supplierId: MOCK_PARTIES[i % 2 === 0 ? 0 : 2].id,
      customerId: MOCK_PARTIES[i % 2 === 0 ? 1 : 3].id,
      bags,
      weightPerBag,
      trashWeight,
      ratePerKg,
      commissionPercent: 6,
      loadingCharges: loading,
      laborCharges: labor,
      marketFee,
      totalWeight,
      totalAmount,
      netSupplierAmount: totalAmount - (commission + labor + marketFee),
      netCustomerAmount: totalAmount + loading,
    });
  }
  return auctions;
};

export const MOCK_AUCTIONS = generateMockAuctions();

export const MOCK_BARDANA: BardanaLog[] = [
  { id: 'b1', date: '2024-04-25', partyId: 'p1', type: 'sent', count: 100, description: 'New Jute Bags' },
  { id: 'b2', date: '2024-04-26', partyId: 'p1', type: 'received', count: 85, description: 'Used for Potato' },
];

import { create } from 'zustand';
import type { TransportRequest, RequestStatus } from '@/types/request';

// ── Mock Data ───────────────────────────────────────────────────────

const MOCK_REQUESTS: TransportRequest[] = [
  {
    id: '1',
    customerId: 'c1',
    customerName: 'გიორგი მამალაძე',
    driverId: null,
    driverName: null,
    fromCity: 'თბილისი',
    fromAddress: 'ვაჟა-ფშაველას გამზ. 71',
    toCity: 'ბათუმი',
    toAddress: 'ჭავჭავაძის ქ. 25',
    cargoType: 'furniture',
    cargoDescription: 'ორკარიანი კარადა, საწოლი და 4 სკამი',
    estimatedWeight: 250,
    price: 450,
    status: 'pending_driver',
    preferredDate: '2026-03-20',
    createdAt: '2026-03-16T10:00:00Z',
    note: 'მე-3 სართულიდან ჩამოტანა საჭიროა',
  },
  {
    id: '2',
    customerId: 'c2',
    customerName: 'ანა ბერიძე',
    driverId: null,
    driverName: null,
    fromCity: 'თბილისი',
    fromAddress: 'რუსთაველის გამზ. 12',
    toCity: 'ქუთაისი',
    toAddress: 'ნიკეას ქ. 8',
    cargoType: 'electronics',
    cargoDescription: 'საოფისე კომპიუტერები - 5 ცალი მონიტორით',
    estimatedWeight: 80,
    price: 300,
    status: 'pending_driver',
    preferredDate: '2026-03-22',
    createdAt: '2026-03-16T11:30:00Z',
  },
  {
    id: '3',
    customerId: 'c1',
    customerName: 'გიორგი მამალაძე',
    driverId: 'd1',
    driverName: 'დავით კაპანაძე',
    fromCity: 'რუსთავი',
    fromAddress: 'მეგობრობის გამზ. 5',
    toCity: 'თბილისი',
    toAddress: 'დიღმის მასივი, III კვარტალი',
    cargoType: 'construction',
    cargoDescription: 'ცემენტი 30 ტომარა, კერამიკული ფილა',
    estimatedWeight: 1500,
    price: 200,
    status: 'in_transit',
    preferredDate: '2026-03-16',
    createdAt: '2026-03-15T14:00:00Z',
  },
  {
    id: '4',
    customerId: 'c3',
    customerName: 'ნინო წიკლაური',
    driverId: 'd1',
    driverName: 'დავით კაპანაძე',
    fromCity: 'თბილისი',
    fromAddress: 'აბასთუმნის ქ. 14',
    toCity: 'გორი',
    toAddress: 'სტალინის ქ. 3',
    cargoType: 'moving',
    cargoDescription: 'ბინის ნივთები - ყუთებით შეფუთული',
    estimatedWeight: 400,
    price: 350,
    status: 'completed',
    preferredDate: '2026-03-14',
    createdAt: '2026-03-13T09:00:00Z',
  },
  {
    id: '5',
    customerId: 'c4',
    customerName: 'ლევან ჯავახიშვილი',
    driverId: null,
    driverName: null,
    fromCity: 'ბათუმი',
    fromAddress: 'გოგებაშვილის ქ. 19',
    toCity: 'ზუგდიდი',
    toAddress: 'ცაიშვილის ქ. 7',
    cargoType: 'other',
    cargoDescription: 'ციტრუსის მოსავალი - 40 ყუთი',
    estimatedWeight: 600,
    price: 280,
    status: 'pending_driver',
    preferredDate: '2026-03-25',
    createdAt: '2026-03-16T08:00:00Z',
    note: 'ტემპერატურის კონტროლი სასურველია',
  },
];

// ── Store ───────────────────────────────────────────────────────────

interface RequestState {
  requests: TransportRequest[];
  addRequest: (request: Omit<TransportRequest, 'id' | 'status' | 'createdAt' | 'driverId' | 'driverName'>) => void;
  updateStatus: (requestId: string, status: TransportRequest['status'], driverId?: string, driverName?: string) => void;
  getCustomerRequests: (customerId: string) => TransportRequest[];
  getAvailableRequests: () => TransportRequest[];
  getDriverJobs: (driverId: string) => TransportRequest[];
  getRequestById: (id: string) => TransportRequest | undefined;
}

// RequestActions is no longer needed as RequestState now includes actions
// interface RequestActions {
//   addRequest: (request: TransportRequest) => void;
//   updateStatus: (id: string, status: RequestStatus, driverId?: string, driverName?: string) => void;
//   getCustomerRequests: (customerId: string) => TransportRequest[];
//   getAvailableRequests: () => TransportRequest[];
//   getDriverJobs: (driverId: string) => TransportRequest[];
//   getRequestById: (id: string) => TransportRequest | undefined;
// }

type RequestStore = RequestState; // Updated to reflect RequestState containing actions

export const useRequestStore = create<RequestStore>((set, get) => ({
  requests: MOCK_REQUESTS,

  addRequest: (request) =>
    set((state) => ({
      requests: [
        {
          ...request,
          id: `req_${Math.random().toString(36).substring(2, 9)}`,
          status: 'pending_driver',
          createdAt: new Date().toISOString(),
          driverId: null,
          driverName: null,
        },
        ...state.requests,
      ],
    })),

  updateStatus: (id, status, driverId, driverName) =>
    set((state) => ({
      requests: state.requests.map((r) =>
        r.id === id
          ? { ...r, status, driverId: driverId ?? r.driverId, driverName: driverName ?? r.driverName }
          : r,
      ),
    })),

  getCustomerRequests: (customerId) =>
    get().requests.filter((r) => r.customerId === customerId),

  getAvailableRequests: () =>
    get().requests.filter((r) => r.status === 'published' || r.status === 'pending_driver'),

  getDriverJobs: (driverId) =>
    get().requests.filter((r) => r.driverId === driverId),

  getRequestById: (id) =>
    get().requests.find((r) => r.id === id),
}));

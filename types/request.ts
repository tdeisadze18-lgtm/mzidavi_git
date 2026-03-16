import { z } from 'zod';

// ── Request Status ──────────────────────────────────────────────────

export const RequestStatusEnum = z.enum([
  'draft',
  'published',
  'pending_driver',
  'accepted',
  'driver_on_way',
  'loading_done',
  'in_transit',
  'delivered',
  'completed',
  'cancelled',
]);

export type RequestStatus = z.infer<typeof RequestStatusEnum>;

// ── Cargo Type ──────────────────────────────────────────────────────

export const CargoTypeEnum = z.enum([
  'furniture',      // ავეჯის გადაზიდვა
  'moving',         // ბინის გადასვლა
  'small_box',      // მცირე ტვირთი
  'large_truck',    // დიდი ტვირთი
  'construction',   // სამშენებლო მასალები
  'tow_truck',      // ევაკუატორი
  'electronics',    // ტექნიკის გადატანა
  'store_pickup',   // მაღაზიიდან წამოღება
  'other',          // სხვა
]);

export type CargoType = z.infer<typeof CargoTypeEnum>;

// ── Transport Request ───────────────────────────────────────────────

export const TransportRequestSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  customerName: z.string(),
  driverId: z.string().nullable(),
  driverName: z.string().nullable(),

  fromCity: z.string(),
  fromAddress: z.string(),
  toCity: z.string(),
  toAddress: z.string(),

  cargoType: CargoTypeEnum,
  cargoDescription: z.string(),
  estimatedWeight: z.number().positive().nullable(),

  price: z.number().positive(),
  status: RequestStatusEnum,

  preferredDate: z.string(),
  preferredTime: z.string().optional(),

  workersNeeded: z.boolean().optional(),
  floorNumber: z.string().optional(),
  hasElevator: z.boolean().optional(),

  createdAt: z.string(),
  note: z.string().optional(),
});

export type TransportRequest = z.infer<typeof TransportRequestSchema>;

// ── Georgian labels ─────────────────────────────────────────────────

export const CargoTypeLabels: Record<CargoType, string> = {
  furniture: 'ავეჯის გადაზიდვა',
  moving: 'ბინის გადასვლა',
  small_box: 'მცირე ტვირთი',
  large_truck: 'დიდი ტვირთი',
  construction: 'სამშენებლო მასალები',
  tow_truck: 'ევაკუატორი',
  electronics: 'ტექნიკის გადატანა',
  store_pickup: 'მაღაზიიდან წამოღება',
  other: 'სხვა',
};

export const StatusLabels: Record<RequestStatus, string> = {
  draft: 'მონახაზი',
  published: 'გამოქვეყნებული',
  pending_driver: 'მძღოლის მოლოდინში',
  accepted: 'მიღებული',
  driver_on_way: 'მძღოლი გზაშია',
  loading_done: 'ჩატვირთვა დასრულებულია',
  in_transit: 'გზაში',
  delivered: 'მიწოდებულია',
  completed: 'დასრულებული',
  cancelled: 'გაუქმებული',
};

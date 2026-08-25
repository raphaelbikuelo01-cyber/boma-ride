export type UserRole = 'client' | 'chauffeur' | 'admin';

export type VehicleType = 'moto' | 'voiture';

export type RideStatus =
  | 'requested'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type PaymentMethod =
  | 'cash'
  | 'mobile_money';

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed';

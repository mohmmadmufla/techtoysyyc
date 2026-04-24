export type RepairStatus =
  | 'received'
  | 'diagnosing'
  | 'waiting_for_parts'
  | 'in_repair'
  | 'ready_for_pickup'
  | 'completed'
  | 'cannot_repair'

export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'
export type DeviceType = 'phone' | 'laptop' | 'ipad' | 'computer' | 'other'

export interface Profile {
  id: string
  full_name: string
  email: string
  phone: string
  created_at: string
}

export interface Appointment {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  device_type: DeviceType
  device_brand: string
  device_model: string
  issue_description: string
  preferred_date: string
  preferred_time: string
  status: AppointmentStatus
  notes: string | null
  created_at: string
}

export interface RepairTicket {
  id: string
  ticket_number: string
  customer_name: string
  customer_email: string
  customer_phone: string
  device_type: DeviceType
  device_brand: string
  device_model: string
  issue_description: string
  status: RepairStatus
  estimated_cost: number | null
  final_cost: number | null
  technician_notes: string | null
  created_at: string
  updated_at: string
}

export interface PhoneForSale {
  id: string
  brand: string
  model: string
  storage: string
  color: string
  condition: 'excellent' | 'good' | 'fair'
  price: number
  description: string | null
  sold: boolean
  created_at: string
}

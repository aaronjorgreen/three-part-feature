export type SlotStatus = 'available' | 'booked'

export type ClassKind = 'Reformer' | 'Mat'

export type BookableSlot = {
  /** Stable Sydney-local key: `${dateKey}T${HH:mm}` */
  id: string
  dateKey: string
  /** 24h `HH:mm` start time in Sydney wall clock */
  timeHHmm: string
  classKind: ClassKind
  instructorInitials: string
  status: SlotStatus
}

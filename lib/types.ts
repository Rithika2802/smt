// Smart Travel Planner Types

export interface User {
  id: string
  email: string
  name: string
  locale: string
  createdAt: Date
  avatar?: string
}

export interface UserPreference {
  id: string
  userId: string
  budgetRangeMin: number
  budgetRangeMax: number
  interests: string[]
  travelStyle: 'budget' | 'comfort' | 'luxury'
  currency: string
}

export interface Trip {
  id: string
  userId: string
  destinationCity: string
  destinationCountry: string
  startDate: Date
  endDate: Date
  budget: number
  spent: number
  status: 'planning' | 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
  coverImage?: string
  notes?: string
  companions?: string[]
}

export interface Activity {
  id: string
  city: string
  country: string
  title: string
  category: string
  rating: number
  priceMin: number
  priceMax: number
  lat: number
  lng: number
  durationMins: number
  openingHoursJson: string
  vendorUrl?: string
  status: 'active' | 'inactive'
  image?: string
  description?: string
  tags?: string[]
}

export interface TripActivity {
  id: string
  tripId: string
  activityId: string
  plannedDate: Date
  startTime: string
  endTime: string
  travelMode: 'walking' | 'driving' | 'transit' | 'cycling'
  notes?: string
  lockOrder: number
  activity?: Activity
}

export interface ItineraryDay {
  id: string
  tripId: string
  dayIndex: number
  date: Date
  activities: TripActivity[]
}

export interface Location {
  id: string
  userId: string
  label: string
  lat: number
  lng: number
  isPrimary: boolean
}

export interface Alert {
  id: string
  userId: string
  tripId?: string
  type: 'info' | 'warning' | 'success' | 'error'
  title: string
  message: string
  read: boolean
  createdAt: Date
}

export type ViewMode = 'dashboard' | 'trips' | 'itinerary' | 'activities' | 'preferences'

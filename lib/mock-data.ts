import type { User, UserPreference, Trip, Activity, TripActivity, ItineraryDay, Alert } from './types'

export const mockUser: User = {
  id: '101',
  email: 'john.doe@example.com',
  name: 'John Doe',
  locale: 'en-US',
  createdAt: new Date('2024-01-15'),
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
}

export const mockPreferences: UserPreference = {
  id: '1',
  userId: '101',
  budgetRangeMin: 50000,
  budgetRangeMax: 150000,
  interests: ['nature', 'adventure', 'food', 'culture', 'photography'],
  travelStyle: 'comfort',
  currency: 'INR'
}

export const mockTrips: Trip[] = [
  {
    id: '550',
    userId: '101',
    destinationCity: 'Singapore',
    destinationCountry: 'Singapore',
    startDate: new Date('2026-04-20'),
    endDate: new Date('2026-04-26'),
    budget: 80000,
    spent: 25000,
    status: 'upcoming',
    coverImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=400&fit=crop',
    notes: 'Birthday trip with family',
    companions: ['Sarah', 'Mike']
  },
  {
    id: '551',
    userId: '101',
    destinationCity: 'Bali',
    destinationCountry: 'Indonesia',
    startDate: new Date('2026-05-15'),
    endDate: new Date('2026-05-22'),
    budget: 100000,
    spent: 0,
    status: 'planning',
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=400&fit=crop',
    notes: 'Honeymoon planning'
  },
  {
    id: '552',
    userId: '101',
    destinationCity: 'Tokyo',
    destinationCountry: 'Japan',
    startDate: new Date('2026-03-01'),
    endDate: new Date('2026-03-10'),
    budget: 150000,
    spent: 145000,
    status: 'completed',
    coverImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=400&fit=crop',
    notes: 'Cherry blossom season trip'
  },
  {
    id: '553',
    userId: '101',
    destinationCity: 'Dubai',
    destinationCountry: 'UAE',
    startDate: new Date('2026-06-10'),
    endDate: new Date('2026-06-15'),
    budget: 120000,
    spent: 0,
    status: 'planning',
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=400&fit=crop'
  }
]

export const mockActivities: Activity[] = [
  {
    id: 'a1',
    city: 'Singapore',
    country: 'Singapore',
    title: 'Singapore Zoo',
    category: 'Nature & Wildlife',
    rating: 4.7,
    priceMin: 2500,
    priceMax: 3500,
    lat: 1.4043,
    lng: 103.793,
    durationMins: 240,
    openingHoursJson: '{"mon-sun": "8:30-18:00"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?w=400&h=300&fit=crop',
    description: 'Award-winning wildlife park featuring open-air exhibits',
    tags: ['family-friendly', 'outdoors', 'animals']
  },
  {
    id: 'a2',
    city: 'Singapore',
    country: 'Singapore',
    title: 'Gardens by the Bay',
    category: 'Nature & Gardens',
    rating: 4.8,
    priceMin: 1500,
    priceMax: 2800,
    lat: 1.2816,
    lng: 103.8636,
    durationMins: 180,
    openingHoursJson: '{"mon-sun": "5:00-2:00"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?w=400&h=300&fit=crop',
    description: 'Iconic nature park with futuristic Supertree structures',
    tags: ['photography', 'nature', 'must-see']
  },
  {
    id: 'a3',
    city: 'Singapore',
    country: 'Singapore',
    title: 'Marina Bay Sands',
    category: 'Landmarks',
    rating: 4.6,
    priceMin: 2000,
    priceMax: 5000,
    lat: 1.2834,
    lng: 103.8607,
    durationMins: 120,
    openingHoursJson: '{"mon-sun": "9:30-22:00"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&h=300&fit=crop',
    description: 'Iconic integrated resort with SkyPark observation deck',
    tags: ['luxury', 'views', 'shopping']
  },
  {
    id: 'a4',
    city: 'Singapore',
    country: 'Singapore',
    title: 'Hawker Centre Food Tour',
    category: 'Food & Dining',
    rating: 4.9,
    priceMin: 500,
    priceMax: 1500,
    lat: 1.2804,
    lng: 103.8447,
    durationMins: 150,
    openingHoursJson: '{"mon-sun": "7:00-23:00"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    description: 'Experience authentic local cuisine at famous hawker centers',
    tags: ['food', 'local', 'budget-friendly']
  },
  {
    id: 'a5',
    city: 'Singapore',
    country: 'Singapore',
    title: 'River Safari',
    category: 'Nature & Wildlife',
    rating: 4.5,
    priceMin: 2200,
    priceMax: 3000,
    lat: 1.4025,
    lng: 103.7898,
    durationMins: 180,
    openingHoursJson: '{"mon-sun": "10:00-19:00"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: 'River-themed wildlife park with boat rides',
    tags: ['family-friendly', 'animals', 'unique']
  },
  {
    id: 'a6',
    city: 'Singapore',
    country: 'Singapore',
    title: 'Sentosa Island',
    category: 'Entertainment',
    rating: 4.6,
    priceMin: 3000,
    priceMax: 8000,
    lat: 1.2494,
    lng: 103.8303,
    durationMins: 360,
    openingHoursJson: '{"mon-sun": "9:00-21:00"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=400&h=300&fit=crop',
    description: 'Resort island with theme parks, beaches, and attractions',
    tags: ['adventure', 'beach', 'theme-park']
  },
  {
    id: 'a7',
    city: 'Singapore',
    country: 'Singapore',
    title: 'Chinatown Heritage',
    category: 'Culture & History',
    rating: 4.4,
    priceMin: 0,
    priceMax: 500,
    lat: 1.2836,
    lng: 103.8444,
    durationMins: 120,
    openingHoursJson: '{"mon-sun": "open"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1533929736562-69fc6d2d8b95?w=400&h=300&fit=crop',
    description: 'Explore historic Chinatown with temples and street markets',
    tags: ['culture', 'history', 'free']
  },
  {
    id: 'a8',
    city: 'Singapore',
    country: 'Singapore',
    title: 'Night Safari',
    category: 'Nature & Wildlife',
    rating: 4.7,
    priceMin: 3500,
    priceMax: 5000,
    lat: 1.4003,
    lng: 103.7889,
    durationMins: 240,
    openingHoursJson: '{"mon-sun": "18:30-24:00"}',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=400&h=300&fit=crop',
    description: 'World\'s first nocturnal wildlife park',
    tags: ['unique', 'night', 'adventure']
  }
]

export const mockTripActivities: TripActivity[] = [
  {
    id: 'ta1',
    tripId: '550',
    activityId: 'a1',
    plannedDate: new Date('2026-04-20'),
    startTime: '09:00',
    endTime: '13:00',
    travelMode: 'transit',
    lockOrder: 1,
    activity: mockActivities[0]
  },
  {
    id: 'ta2',
    tripId: '550',
    activityId: 'a4',
    plannedDate: new Date('2026-04-20'),
    startTime: '14:00',
    endTime: '16:30',
    travelMode: 'walking',
    lockOrder: 2,
    activity: mockActivities[3]
  },
  {
    id: 'ta3',
    tripId: '550',
    activityId: 'a5',
    plannedDate: new Date('2026-04-20'),
    startTime: '16:00',
    endTime: '19:00',
    travelMode: 'transit',
    lockOrder: 3,
    activity: mockActivities[4]
  },
  {
    id: 'ta4',
    tripId: '550',
    activityId: 'a2',
    plannedDate: new Date('2026-04-21'),
    startTime: '10:00',
    endTime: '13:00',
    travelMode: 'transit',
    lockOrder: 1,
    activity: mockActivities[1]
  },
  {
    id: 'ta5',
    tripId: '550',
    activityId: 'a3',
    plannedDate: new Date('2026-04-21'),
    startTime: '14:00',
    endTime: '18:00',
    travelMode: 'walking',
    lockOrder: 2,
    activity: mockActivities[2]
  },
  {
    id: 'ta6',
    tripId: '550',
    activityId: 'a8',
    plannedDate: new Date('2026-04-21'),
    startTime: '19:00',
    endTime: '23:00',
    travelMode: 'transit',
    lockOrder: 3,
    activity: mockActivities[7]
  }
]

export const mockItineraryDays: ItineraryDay[] = [
  {
    id: 'day1',
    tripId: '550',
    dayIndex: 1,
    date: new Date('2026-04-20'),
    activities: mockTripActivities.filter(ta => ta.plannedDate.toDateString() === new Date('2026-04-20').toDateString())
  },
  {
    id: 'day2',
    tripId: '550',
    dayIndex: 2,
    date: new Date('2026-04-21'),
    activities: mockTripActivities.filter(ta => ta.plannedDate.toDateString() === new Date('2026-04-21').toDateString())
  },
  {
    id: 'day3',
    tripId: '550',
    dayIndex: 3,
    date: new Date('2026-04-22'),
    activities: []
  },
  {
    id: 'day4',
    tripId: '550',
    dayIndex: 4,
    date: new Date('2026-04-23'),
    activities: []
  },
  {
    id: 'day5',
    tripId: '550',
    dayIndex: 5,
    date: new Date('2026-04-24'),
    activities: []
  },
  {
    id: 'day6',
    tripId: '550',
    dayIndex: 6,
    date: new Date('2026-04-25'),
    activities: []
  },
  {
    id: 'day7',
    tripId: '550',
    dayIndex: 7,
    date: new Date('2026-04-26'),
    activities: []
  }
]

export const mockAlerts: Alert[] = [
  {
    id: 'alert1',
    userId: '101',
    tripId: '550',
    type: 'info',
    title: 'Weather Update',
    message: 'Partly cloudy conditions expected in Singapore on April 20th',
    read: false,
    createdAt: new Date()
  },
  {
    id: 'alert2',
    userId: '101',
    tripId: '550',
    type: 'success',
    title: 'Booking Confirmed',
    message: 'Your Singapore Zoo tickets have been confirmed',
    read: true,
    createdAt: new Date(Date.now() - 86400000)
  },
  {
    id: 'alert3',
    userId: '101',
    type: 'warning',
    title: 'Price Drop Alert',
    message: 'Gardens by the Bay tickets now 15% off',
    read: false,
    createdAt: new Date(Date.now() - 172800000)
  }
]

export const suggestedDestinations = [
  {
    id: 'd1',
    city: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&h=300&fit=crop',
    avgBudget: 180000,
    bestSeason: 'Nov - Apr',
    trending: true
  },
  {
    id: 'd2',
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop',
    avgBudget: 200000,
    bestSeason: 'Apr - Jun',
    trending: false
  },
  {
    id: 'd3',
    city: 'Bangkok',
    country: 'Thailand',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400&h=300&fit=crop',
    avgBudget: 60000,
    bestSeason: 'Nov - Feb',
    trending: true
  },
  {
    id: 'd4',
    city: 'New York',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop',
    avgBudget: 250000,
    bestSeason: 'Apr - Jun',
    trending: false
  }
]

export const activityCategories = [
  'Nature & Wildlife',
  'Nature & Gardens',
  'Landmarks',
  'Food & Dining',
  'Entertainment',
  'Culture & History',
  'Adventure',
  'Shopping',
  'Relaxation',
  'Nightlife'
]

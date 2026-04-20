"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { DashboardView } from "./dashboard-view"
import { TripsView } from "./trips-view"
import { ItineraryView } from "./itinerary-view"
import { ActivitiesView } from "./activities-view"
import { PreferencesView } from "./preferences-view"
import { CreateTripModal } from "./create-trip-modal"
import { cn } from "@/lib/utils"
import type { ViewMode, Trip } from "@/lib/types"
import {
  mockUser,
  mockPreferences,
  mockTrips,
  mockActivities,
  mockItineraryDays,
  mockAlerts,
  suggestedDestinations,
  activityCategories
} from "@/lib/mock-data"

export function Dashboard() {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [createTripOpen, setCreateTripOpen] = useState(false)
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)
  const [trips, setTrips] = useState(mockTrips)

  const unreadAlerts = mockAlerts.filter(a => !a.read).length

  const handleCreateTrip = (tripData: {
    destinationCity: string
    destinationCountry: string
    startDate: Date
    endDate: Date
    budget: number
    companions?: string[]
    notes?: string
  }) => {
    const newTrip: Trip = {
      id: `trip-${Date.now()}`,
      userId: mockUser.id,
      ...tripData,
      spent: 0,
      status: 'planning',
      coverImage: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&h=400&fit=crop'
    }
    setTrips(prev => [newTrip, ...prev])
    setCurrentView('trips')
  }

  const handleSelectTrip = (trip: Trip) => {
    setSelectedTrip(trip)
    setCurrentView('itinerary')
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView 
            trips={trips}
            activities={mockActivities}
            suggestedDestinations={suggestedDestinations}
            onViewChange={setCurrentView}
            onSelectTrip={handleSelectTrip}
          />
        )
      case 'trips':
        return (
          <TripsView 
            trips={trips}
            onSelectTrip={handleSelectTrip}
            onCreateTrip={() => setCreateTripOpen(true)}
          />
        )
      case 'itinerary':
        return (
          <ItineraryView 
            trips={trips}
            itineraryDays={mockItineraryDays}
            activities={mockActivities}
            selectedTrip={selectedTrip}
            onSelectTrip={setSelectedTrip}
          />
        )
      case 'activities':
        return (
          <ActivitiesView 
            activities={mockActivities}
            categories={activityCategories}
          />
        )
      case 'preferences':
        return (
          <PreferencesView 
            user={mockUser}
            preferences={mockPreferences}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        user={mockUser}
        alertCount={unreadAlerts}
      />

      <main className={cn(
        "transition-all duration-300",
        sidebarCollapsed ? "ml-20" : "ml-64"
      )}>
        <Header
          currentView={currentView}
          onCreateTrip={() => setCreateTripOpen(true)}
          alertCount={unreadAlerts}
        />

        <div className="p-6">
          {renderView()}
        </div>
      </main>

      <CreateTripModal
        open={createTripOpen}
        onClose={() => setCreateTripOpen(false)}
        onCreate={handleCreateTrip}
      />
    </div>
  )
}

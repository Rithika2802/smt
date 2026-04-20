"use client"

import { Search, Bell, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import type { ViewMode } from "@/lib/types"

interface HeaderProps {
  currentView: ViewMode
  onCreateTrip: () => void
  alertCount: number
}

const viewTitles: Record<ViewMode, { title: string; subtitle: string }> = {
  dashboard: { 
    title: 'Welcome back', 
    subtitle: 'Here\'s what\'s happening with your trips' 
  },
  trips: { 
    title: 'My Trips', 
    subtitle: 'Manage and plan your upcoming adventures' 
  },
  itinerary: { 
    title: 'Itinerary Builder', 
    subtitle: 'Plan your day-by-day activities' 
  },
  activities: { 
    title: 'Discover Activities', 
    subtitle: 'Explore attractions and experiences' 
  },
  preferences: { 
    title: 'Travel Preferences', 
    subtitle: 'Customize your travel style' 
  },
}

export function Header({ currentView, onCreateTrip, alertCount }: HeaderProps) {
  const { title, subtitle } = viewTitles[currentView]

  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="flex items-center justify-between h-16 px-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search trips, activities..." 
              className="w-72 pl-9 bg-secondary/50 border-0 focus-visible:ring-1"
            />
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {alertCount > 0 && (
              <Badge 
                className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-destructive text-destructive-foreground"
              >
                {alertCount}
              </Badge>
            )}
          </Button>

          {/* Create Trip Button */}
          <Button onClick={onCreateTrip} className="gap-2">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Trip</span>
          </Button>
        </div>
      </div>
    </header>
  )
}

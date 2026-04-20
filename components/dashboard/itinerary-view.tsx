"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { 
  Calendar,
  Clock,
  MapPin,
  Plus,
  GripVertical,
  Car,
  Footprints,
  Train,
  Bike,
  MoreVertical,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Star
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { format } from "date-fns"
import type { Trip, ItineraryDay, TripActivity, Activity } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ItineraryViewProps {
  trips: Trip[]
  itineraryDays: ItineraryDay[]
  activities: Activity[]
  selectedTrip: Trip | null
  onSelectTrip: (trip: Trip) => void
}

const travelModeIcons = {
  walking: Footprints,
  driving: Car,
  transit: Train,
  cycling: Bike
}

export function ItineraryView({ 
  trips, 
  itineraryDays, 
  activities,
  selectedTrip,
  onSelectTrip
}: ItineraryViewProps) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0)
  
  const upcomingTrips = trips.filter(t => t.status === 'upcoming' || t.status === 'planning')
  const currentTrip = selectedTrip || upcomingTrips[0]
  const tripDays = itineraryDays.filter(d => d.tripId === currentTrip?.id)
  const currentDay = tripDays[selectedDayIndex]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  if (!currentTrip) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
          <Calendar className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No trips to plan</h3>
        <p className="text-muted-foreground mb-4">
          Create a trip first to start building your itinerary.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Trip Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Select 
            value={currentTrip.id} 
            onValueChange={(id) => {
              const trip = trips.find(t => t.id === id)
              if (trip) onSelectTrip(trip)
            }}
          >
            <SelectTrigger className="w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {upcomingTrips.map(trip => (
                <SelectItem key={trip.id} value={trip.id}>
                  {trip.destinationCity}, {trip.destinationCountry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Badge variant="outline" className="hidden sm:flex">
            {format(new Date(currentTrip.startDate), 'MMM d')} - {format(new Date(currentTrip.endDate), 'MMM d, yyyy')}
          </Badge>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Activity
        </Button>
      </div>

      {/* Day Navigator */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              disabled={selectedDayIndex === 0}
              onClick={() => setSelectedDayIndex(prev => Math.max(0, prev - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <ScrollArea className="flex-1">
              <div className="flex gap-2 pb-2">
                {tripDays.map((day, index) => (
                  <button
                    key={day.id}
                    onClick={() => setSelectedDayIndex(index)}
                    className={cn(
                      "flex flex-col items-center px-4 py-2 rounded-lg transition-all min-w-[80px]",
                      selectedDayIndex === index
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 hover:bg-secondary text-foreground"
                    )}
                  >
                    <span className="text-xs font-medium opacity-80">Day {day.dayIndex}</span>
                    <span className="text-sm font-bold">{format(new Date(day.date), 'EEE')}</span>
                    <span className="text-xs opacity-80">{format(new Date(day.date), 'MMM d')}</span>
                  </button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>

            <Button 
              variant="ghost" 
              size="icon"
              disabled={selectedDayIndex === tripDays.length - 1}
              onClick={() => setSelectedDayIndex(prev => Math.min(tripDays.length - 1, prev + 1))}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Day Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Itinerary Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  Day {currentDay?.dayIndex} - {currentDay ? format(new Date(currentDay.date), 'EEEE, MMMM d') : ''}
                </CardTitle>
                <Badge variant="secondary">
                  {currentDay?.activities.length || 0} activities
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {!currentDay?.activities.length ? (
                <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border rounded-lg">
                  <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="font-semibold mb-2">No activities planned</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Add activities to this day to build your itinerary
                  </p>
                  <Button variant="outline" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Activity
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentDay.activities.map((tripActivity, index) => {
                    const TravelIcon = travelModeIcons[tripActivity.travelMode]
                    return (
                      <div key={tripActivity.id} className="relative">
                        {/* Timeline connector */}
                        {index < currentDay.activities.length - 1 && (
                          <div className="absolute left-[19px] top-[60px] bottom-[-16px] w-0.5 bg-border" />
                        )}
                        
                        <div className="flex gap-4">
                          {/* Time indicator */}
                          <div className="flex flex-col items-center">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary">
                              <Clock className="h-4 w-4 text-primary" />
                            </div>
                          </div>

                          {/* Activity Card */}
                          <div className="flex-1 group">
                            <div className="flex items-start justify-between bg-secondary/30 rounded-lg p-4 hover:bg-secondary/50 transition-colors">
                              <div className="flex gap-3 flex-1">
                                <div className="cursor-grab">
                                  <GripVertical className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div 
                                  className="h-16 w-16 rounded-lg bg-cover bg-center shrink-0"
                                  style={{ backgroundImage: `url(${tripActivity.activity?.image})` }}
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium">{tripActivity.activity?.title}</p>
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {tripActivity.startTime} - {tripActivity.endTime}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <TravelIcon className="h-3 w-3" />
                                      {tripActivity.travelMode}
                                    </span>
                                  </div>
                                  {tripActivity.activity && (
                                    <div className="flex items-center gap-2 mt-2">
                                      <Badge variant="outline" className="text-xs">
                                        {tripActivity.activity.category}
                                      </Badge>
                                      <span className="flex items-center gap-1 text-xs">
                                        <Star className="h-3 w-3 fill-warning text-warning" />
                                        {tripActivity.activity.rating}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Pencil className="h-4 w-4 mr-2" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive focus:text-destructive">
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Remove
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Suggested Activities Sidebar */}
        <div className="space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Suggested Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activities
                .filter(a => a.city === currentTrip.destinationCity)
                .slice(0, 4)
                .map(activity => (
                  <div 
                    key={activity.id}
                    className="flex gap-3 p-2 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors"
                  >
                    <div 
                      className="h-12 w-12 rounded-lg bg-cover bg-center shrink-0"
                      style={{ backgroundImage: `url(${activity.image})` }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{activity.title}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-warning text-warning" />
                          {activity.rating}
                        </span>
                        <span>{formatCurrency(activity.priceMin)}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
            </CardContent>
          </Card>

          {/* Day Summary */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Day Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Activities</span>
                <span className="font-medium">{currentDay?.activities.length || 0}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Est. Duration</span>
                <span className="font-medium">
                  {currentDay?.activities.reduce((sum, a) => sum + (a.activity?.durationMins || 0), 0) || 0} mins
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Est. Cost</span>
                <span className="font-medium">
                  {formatCurrency(
                    currentDay?.activities.reduce((sum, a) => sum + (a.activity?.priceMin || 0), 0) || 0
                  )}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

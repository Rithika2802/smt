"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Calendar,
  MapPin,
  Clock,
  Users,
  MoreVertical,
  Pencil,
  Trash2,
  Copy,
  Plus
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { format, differenceInDays } from "date-fns"
import type { Trip } from "@/lib/types"

interface TripsViewProps {
  trips: Trip[]
  onSelectTrip: (trip: Trip) => void
  onCreateTrip: () => void
}

const statusColors: Record<string, string> = {
  planning: 'bg-warning/10 text-warning border-warning/20',
  upcoming: 'bg-primary/10 text-primary border-primary/20',
  ongoing: 'bg-success/10 text-success border-success/20',
  completed: 'bg-muted text-muted-foreground border-border',
  cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
}

export function TripsView({ trips, onSelectTrip, onCreateTrip }: TripsViewProps) {
  const [filter, setFilter] = useState<string>('all')

  const filteredTrips = filter === 'all' 
    ? trips 
    : trips.filter(t => t.status === filter)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList className="bg-secondary/50">
            <TabsTrigger value="all">All Trips</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="planning">Planning</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button onClick={onCreateTrip} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Trip
        </Button>
      </div>

      {/* Trips Grid */}
      {filteredTrips.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <MapPin className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No trips found</h3>
          <p className="text-muted-foreground mb-4">
            {filter === 'all' 
              ? "Start planning your next adventure!" 
              : `No ${filter} trips at the moment.`}
          </p>
          <Button onClick={onCreateTrip} className="gap-2">
            <Plus className="h-4 w-4" />
            Create Your First Trip
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredTrips.map(trip => {
            const daysUntil = differenceInDays(new Date(trip.startDate), new Date())
            const tripDuration = differenceInDays(new Date(trip.endDate), new Date(trip.startDate))
            const budgetPercent = (trip.spent / trip.budget) * 100

            return (
              <Card 
                key={trip.id} 
                className="group overflow-hidden border-border/50 hover:border-primary/30 transition-colors cursor-pointer"
                onClick={() => onSelectTrip(trip)}
              >
                {/* Cover Image */}
                <div className="relative h-44 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${trip.coverImage})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Status Badge */}
                  <Badge 
                    className={`absolute top-3 left-3 capitalize border ${statusColors[trip.status]}`}
                  >
                    {trip.status}
                  </Badge>

                  {/* Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="absolute top-2 right-2 h-8 w-8 bg-black/30 hover:bg-black/50 text-white"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                        <Pencil className="h-4 w-4 mr-2" />
                        Edit Trip
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Destination */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-xl font-bold">{trip.destinationCity}</h3>
                    <p className="text-sm text-white/80">{trip.destinationCountry}</p>
                  </div>
                </div>

                <CardContent className="p-4 space-y-4">
                  {/* Trip Details */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'd')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{tripDuration} days</span>
                    </div>
                    {trip.companions && trip.companions.length > 0 && (
                      <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                        <Users className="h-4 w-4" />
                        <span>{trip.companions.join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {/* Budget Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Budget</span>
                      <span className="font-medium">
                        {formatCurrency(trip.spent)} / {formatCurrency(trip.budget)}
                      </span>
                    </div>
                    <Progress value={budgetPercent} className="h-2" />
                  </div>

                  {/* Countdown */}
                  {trip.status === 'upcoming' && daysUntil > 0 && (
                    <div className="pt-2 border-t border-border">
                      <p className="text-sm">
                        <span className="text-primary font-semibold">{daysUntil} days</span>
                        <span className="text-muted-foreground"> until departure</span>
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

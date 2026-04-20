"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Map, 
  Calendar, 
  TrendingUp, 
  Wallet,
  ArrowRight,
  Plane,
  MapPin,
  Clock,
  Star
} from "lucide-react"
import { format, differenceInDays } from "date-fns"
import type { Trip, Activity, ViewMode } from "@/lib/types"

interface DashboardViewProps {
  trips: Trip[]
  activities: Activity[]
  suggestedDestinations: {
    id: string
    city: string
    country: string
    image: string
    avgBudget: number
    bestSeason: string
    trending: boolean
  }[]
  onViewChange: (view: ViewMode) => void
  onSelectTrip: (trip: Trip) => void
}

export function DashboardView({ 
  trips, 
  activities, 
  suggestedDestinations,
  onViewChange,
  onSelectTrip
}: DashboardViewProps) {
  const upcomingTrips = trips.filter(t => t.status === 'upcoming' || t.status === 'planning')
  const nextTrip = upcomingTrips.sort((a, b) => 
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  )[0]
  
  const totalBudget = trips.reduce((sum, t) => sum + t.budget, 0)
  const totalSpent = trips.reduce((sum, t) => sum + t.spent, 0)
  const completedTrips = trips.filter(t => t.status === 'completed').length

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Upcoming Trips</p>
                <p className="text-3xl font-bold text-foreground">{upcomingTrips.length}</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Map className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Days Until Next Trip</p>
                <p className="text-3xl font-bold text-foreground">
                  {nextTrip ? differenceInDays(new Date(nextTrip.startDate), new Date()) : '-'}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Trips Completed</p>
                <p className="text-3xl font-bold text-foreground">{completedTrips}</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Budget</p>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(totalBudget)}</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Wallet className="h-6 w-6 text-warning" />
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Spent: {formatCurrency(totalSpent)}</span>
                <span className="text-muted-foreground">{Math.round((totalSpent / totalBudget) * 100)}%</span>
              </div>
              <Progress value={(totalSpent / totalBudget) * 100} className="h-1.5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Next Trip Card */}
      {nextTrip && (
        <Card className="overflow-hidden border-border/50">
          <div className="relative">
            <div 
              className="h-48 bg-cover bg-center"
              style={{ backgroundImage: `url(${nextTrip.coverImage})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <Badge className="bg-primary text-primary-foreground">
                  <Plane className="h-3 w-3 mr-1" />
                  Next Trip
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-2xl font-bold">{nextTrip.destinationCity}, {nextTrip.destinationCountry}</h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-white/80">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(nextTrip.startDate), 'MMM d')} - {format(new Date(nextTrip.endDate), 'MMM d, yyyy')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {differenceInDays(new Date(nextTrip.endDate), new Date(nextTrip.startDate))} days
                  </span>
                </div>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Budget Progress</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-semibold">{formatCurrency(nextTrip.spent)}</span>
                    <span className="text-sm text-muted-foreground">of {formatCurrency(nextTrip.budget)}</span>
                  </div>
                </div>
                <Button onClick={() => onSelectTrip(nextTrip)} className="gap-2">
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <Progress value={(nextTrip.spent / nextTrip.budget) * 100} className="mt-3 h-2" />
            </CardContent>
          </div>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Trips */}
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold">Recent Trips</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onViewChange('trips')} className="gap-1 text-primary">
              View all
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {trips.slice(0, 3).map(trip => (
              <div 
                key={trip.id} 
                className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors"
                onClick={() => onSelectTrip(trip)}
              >
                <div 
                  className="h-14 w-14 rounded-lg bg-cover bg-center shrink-0"
                  style={{ backgroundImage: `url(${trip.coverImage})` }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{trip.destinationCity}</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d')}
                  </p>
                </div>
                <Badge 
                  variant={
                    trip.status === 'completed' ? 'secondary' :
                    trip.status === 'upcoming' ? 'default' :
                    'outline'
                  }
                  className="capitalize"
                >
                  {trip.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Suggested Destinations */}
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold">Suggested Destinations</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onViewChange('activities')} className="gap-1 text-primary">
              Explore
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {suggestedDestinations.slice(0, 4).map(dest => (
                <div 
                  key={dest.id}
                  className="relative group overflow-hidden rounded-lg cursor-pointer"
                >
                  <div 
                    className="h-32 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundImage: `url(${dest.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  {dest.trending && (
                    <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                  <div className="absolute bottom-2 left-2 right-2 text-white">
                    <p className="font-semibold text-sm">{dest.city}</p>
                    <p className="text-xs text-white/70">{dest.bestSeason}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Popular Activities */}
      <Card className="border-border/50">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-semibold">Popular Activities Nearby</CardTitle>
          <Button variant="ghost" size="sm" onClick={() => onViewChange('activities')} className="gap-1 text-primary">
            View all
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {activities.slice(0, 4).map(activity => (
              <div 
                key={activity.id}
                className="group rounded-xl overflow-hidden bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div 
                  className="h-32 bg-cover bg-center"
                  style={{ backgroundImage: `url(${activity.image})` }}
                />
                <div className="p-3">
                  <p className="font-medium text-sm truncate">{activity.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">{activity.category}</span>
                    <span className="flex items-center gap-1 text-xs">
                      <Star className="h-3 w-3 fill-warning text-warning" />
                      {activity.rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {activity.city}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

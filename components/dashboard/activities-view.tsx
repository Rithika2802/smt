"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Search,
  Filter,
  MapPin,
  Clock,
  Star,
  Heart,
  Plus,
  Grid3X3,
  List,
  X,
  SlidersHorizontal
} from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Activity } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ActivitiesViewProps {
  activities: Activity[]
  categories: string[]
}

export function ActivitiesView({ activities, categories }: ActivitiesViewProps) {
  const [search, setSearch] = useState("")
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('rating')
  const [favorites, setFavorites] = useState<string[]>([])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(f => f !== id)
        : [...prev, id]
    )
  }

  const filteredActivities = activities
    .filter(a => {
      const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.description?.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = selectedCategories.length === 0 || 
        selectedCategories.includes(a.category)
      const matchesPrice = a.priceMin >= priceRange[0] && a.priceMax <= priceRange[1]
      const matchesRating = a.rating >= minRating
      return matchesSearch && matchesCategory && matchesPrice && matchesRating
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating
        case 'price-low': return a.priceMin - b.priceMin
        case 'price-high': return b.priceMax - a.priceMax
        case 'duration': return a.durationMins - b.durationMins
        default: return 0
      }
    })

  const clearFilters = () => {
    setSelectedCategories([])
    setPriceRange([0, 10000])
    setMinRating(0)
    setSearch("")
  }

  const hasActiveFilters = selectedCategories.length > 0 || minRating > 0 || priceRange[0] > 0 || priceRange[1] < 10000

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h4 className="font-medium mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center gap-2 cursor-pointer">
              <Checkbox 
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <span className="text-sm">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-medium mb-3">Price Range</h4>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={10000}
          step={500}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{formatCurrency(priceRange[0])}</span>
          <span>{formatCurrency(priceRange[1])}</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h4 className="font-medium mb-3">Minimum Rating</h4>
        <div className="flex gap-2">
          {[0, 3, 3.5, 4, 4.5].map(rating => (
            <Button
              key={rating}
              variant={minRating === rating ? "default" : "outline"}
              size="sm"
              onClick={() => setMinRating(rating)}
              className="flex items-center gap-1"
            >
              {rating === 0 ? 'Any' : (
                <>
                  <Star className="h-3 w-3 fill-current" />
                  {rating}+
                </>
              )}
            </Button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" onClick={clearFilters} className="w-full gap-2">
          <X className="h-4 w-4" />
          Clear Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Search & Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search activities, attractions..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="duration">Shortest Duration</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex border rounded-md">
            <Button 
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
              size="icon"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button 
              variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
              size="icon"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Filter Button */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden relative">
                <SlidersHorizontal className="h-4 w-4" />
                {hasActiveFilters && (
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterPanel />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {selectedCategories.map(category => (
            <Badge 
              key={category} 
              variant="secondary" 
              className="gap-1 cursor-pointer hover:bg-secondary/80"
              onClick={() => toggleCategory(category)}
            >
              {category}
              <X className="h-3 w-3" />
            </Badge>
          ))}
          {minRating > 0 && (
            <Badge 
              variant="secondary" 
              className="gap-1 cursor-pointer hover:bg-secondary/80"
              onClick={() => setMinRating(0)}
            >
              {minRating}+ stars
              <X className="h-3 w-3" />
            </Badge>
          )}
        </div>
      )}

      <div className="flex gap-6">
        {/* Desktop Filters Sidebar */}
        <Card className="hidden lg:block w-64 shrink-0 border-border/50 h-fit">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FilterPanel />
          </CardContent>
        </Card>

        {/* Activities Grid/List */}
        <div className="flex-1">
          {filteredActivities.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Search className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="font-semibold mb-2">No activities found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your filters or search terms
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredActivities.map(activity => (
                <Card 
                  key={activity.id}
                  className="group overflow-hidden border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="relative h-44">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url(${activity.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "absolute top-2 right-2 h-8 w-8 bg-black/30 hover:bg-black/50",
                        favorites.includes(activity.id) ? "text-destructive" : "text-white"
                      )}
                      onClick={() => toggleFavorite(activity.id)}
                    >
                      <Heart className={cn("h-4 w-4", favorites.includes(activity.id) && "fill-current")} />
                    </Button>

                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex flex-wrap gap-1">
                        {activity.tags?.slice(0, 2).map(tag => (
                          <Badge key={tag} className="text-[10px] bg-black/40 text-white border-0">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold leading-tight">{activity.title}</h3>
                      <div className="flex items-center gap-1 shrink-0">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        <span className="font-medium text-sm">{activity.rating}</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {activity.description}
                    </p>

                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {activity.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {Math.floor(activity.durationMins / 60)}h {activity.durationMins % 60}m
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-semibold">{formatCurrency(activity.priceMin)}</span>
                        {activity.priceMin !== activity.priceMax && (
                          <span className="text-sm text-muted-foreground"> - {formatCurrency(activity.priceMax)}</span>
                        )}
                      </div>
                      <Button size="sm" className="gap-1">
                        <Plus className="h-3 w-3" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredActivities.map(activity => (
                <Card 
                  key={activity.id}
                  className="border-border/50 hover:border-primary/30 transition-colors"
                >
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div 
                        className="h-24 w-32 rounded-lg bg-cover bg-center shrink-0"
                        style={{ backgroundImage: `url(${activity.image})` }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold">{activity.title}</h3>
                            <Badge variant="outline" className="mt-1 text-xs">
                              {activity.category}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-warning text-warning" />
                            <span className="font-medium">{activity.rating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1 mt-2">
                          {activity.description}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {activity.city}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {Math.floor(activity.durationMins / 60)}h {activity.durationMins % 60}m
                            </span>
                            <span className="font-medium text-foreground">
                              {formatCurrency(activity.priceMin)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className={cn(
                                "h-8 w-8",
                                favorites.includes(activity.id) && "text-destructive"
                              )}
                              onClick={() => toggleFavorite(activity.id)}
                            >
                              <Heart className={cn("h-4 w-4", favorites.includes(activity.id) && "fill-current")} />
                            </Button>
                            <Button size="sm" className="gap-1">
                              <Plus className="h-3 w-3" />
                              Add to Trip
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

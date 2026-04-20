"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { CalendarIcon, MapPin, Users, Wallet, Plane } from "lucide-react"
import { format, addDays } from "date-fns"
import { cn } from "@/lib/utils"
import type { DateRange } from "react-day-picker"

interface CreateTripModalProps {
  open: boolean
  onClose: () => void
  onCreate: (trip: {
    destinationCity: string
    destinationCountry: string
    startDate: Date
    endDate: Date
    budget: number
    companions?: string[]
    notes?: string
  }) => void
}

export function CreateTripModal({ open, onClose, onCreate }: CreateTripModalProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    destinationCity: '',
    destinationCountry: '',
    dateRange: {
      from: addDays(new Date(), 30),
      to: addDays(new Date(), 37)
    } as DateRange,
    budget: 100000,
    companions: '',
    notes: ''
  })

  const handleCreate = () => {
    if (!formData.dateRange.from || !formData.dateRange.to) return
    
    onCreate({
      destinationCity: formData.destinationCity,
      destinationCountry: formData.destinationCountry,
      startDate: formData.dateRange.from,
      endDate: formData.dateRange.to,
      budget: formData.budget,
      companions: formData.companions ? formData.companions.split(',').map(c => c.trim()) : undefined,
      notes: formData.notes || undefined
    })
    
    // Reset form
    setFormData({
      destinationCity: '',
      destinationCountry: '',
      dateRange: {
        from: addDays(new Date(), 30),
        to: addDays(new Date(), 37)
      },
      budget: 100000,
      companions: '',
      notes: ''
    })
    setStep(1)
    onClose()
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const isStep1Valid = formData.destinationCity && formData.destinationCountry
  const isStep2Valid = formData.dateRange.from && formData.dateRange.to && formData.budget > 0

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plane className="h-5 w-5 text-primary" />
            Create New Trip
          </DialogTitle>
          <DialogDescription>
            {step === 1 ? 'Where do you want to go?' : 'When and how much?'}
          </DialogDescription>
        </DialogHeader>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-4">
          <div className={cn(
            "h-2 flex-1 rounded-full transition-colors",
            step >= 1 ? "bg-primary" : "bg-muted"
          )} />
          <div className={cn(
            "h-2 flex-1 rounded-full transition-colors",
            step >= 2 ? "bg-primary" : "bg-muted"
          )} />
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="city" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Destination City
              </Label>
              <Input
                id="city"
                placeholder="e.g., Singapore, Paris, Tokyo"
                value={formData.destinationCity}
                onChange={(e) => setFormData(prev => ({ ...prev, destinationCity: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                placeholder="e.g., Singapore, France, Japan"
                value={formData.destinationCountry}
                onChange={(e) => setFormData(prev => ({ ...prev, destinationCountry: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companions" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Travel Companions (optional)
              </Label>
              <Input
                id="companions"
                placeholder="e.g., Sarah, Mike (comma separated)"
                value={formData.companions}
                onChange={(e) => setFormData(prev => ({ ...prev, companions: e.target.value }))}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                Trip Dates
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.dateRange.from && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.dateRange.from ? (
                      formData.dateRange.to ? (
                        <>
                          {format(formData.dateRange.from, "LLL dd, y")} -{" "}
                          {format(formData.dateRange.to, "LLL dd, y")}
                        </>
                      ) : (
                        format(formData.dateRange.from, "LLL dd, y")
                      )
                    ) : (
                      <span>Pick your dates</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={formData.dateRange.from}
                    selected={formData.dateRange}
                    onSelect={(range) => range && setFormData(prev => ({ ...prev, dateRange: range }))}
                    numberOfMonths={2}
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="budget" className="flex items-center gap-2">
                <Wallet className="h-4 w-4" />
                Budget
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                <Input
                  id="budget"
                  type="number"
                  className="pl-7"
                  value={formData.budget}
                  onChange={(e) => setFormData(prev => ({ ...prev, budget: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <p className="text-xs text-muted-foreground">{formatCurrency(formData.budget)}</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any special notes for this trip..."
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                rows={3}
              />
            </div>
          </div>
        )}

        <DialogFooter className="gap-2 sm:gap-0">
          {step === 2 && (
            <Button variant="outline" onClick={() => setStep(1)}>
              Back
            </Button>
          )}
          {step === 1 ? (
            <Button onClick={() => setStep(2)} disabled={!isStep1Valid}>
              Continue
            </Button>
          ) : (
            <Button onClick={handleCreate} disabled={!isStep2Valid}>
              Create Trip
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

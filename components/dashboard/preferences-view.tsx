"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { 
  User,
  Wallet,
  Heart,
  Bell,
  Shield,
  Globe,
  Camera,
  Save,
  Check
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { User as UserType, UserPreference } from "@/lib/types"
import { cn } from "@/lib/utils"

interface PreferencesViewProps {
  user: UserType
  preferences: UserPreference
}

const travelStyles = [
  { id: 'budget', label: 'Budget', description: 'Hostels, street food, public transport' },
  { id: 'comfort', label: 'Comfort', description: '3-4 star hotels, nice restaurants' },
  { id: 'luxury', label: 'Luxury', description: '5-star hotels, fine dining, private tours' }
]

const interests = [
  'Nature', 'Adventure', 'Food', 'Culture', 'Photography', 
  'History', 'Architecture', 'Nightlife', 'Shopping', 'Wellness',
  'Beach', 'Mountains', 'Wildlife', 'Art', 'Music'
]

const currencies = [
  { code: 'INR', label: 'Indian Rupee (₹)' },
  { code: 'USD', label: 'US Dollar ($)' },
  { code: 'EUR', label: 'Euro (€)' },
  { code: 'GBP', label: 'British Pound (£)' },
  { code: 'SGD', label: 'Singapore Dollar (S$)' }
]

export function PreferencesView({ user, preferences }: PreferencesViewProps) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    budgetRange: [preferences.budgetRangeMin, preferences.budgetRangeMax],
    travelStyle: preferences.travelStyle,
    interests: preferences.interests,
    currency: preferences.currency,
    notifications: {
      email: true,
      push: true,
      deals: true,
      reminders: true
    }
  })
  const [saved, setSaved] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest.toLowerCase())
        ? prev.interests.filter(i => i !== interest.toLowerCase())
        : [...prev.interests, interest.toLowerCase()]
    }))
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Profile Section */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            <CardTitle>Profile</CardTitle>
          </div>
          <CardDescription>Manage your personal information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="text-xl bg-primary text-primary-foreground">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <Button 
                size="icon" 
                variant="secondary" 
                className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Profile Photo</p>
              <Button variant="outline" size="sm">Change Photo</Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Travel Style */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            <CardTitle>Travel Style</CardTitle>
          </div>
          <CardDescription>How do you prefer to travel?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3">
            {travelStyles.map(style => (
              <button
                key={style.id}
                onClick={() => setFormData(prev => ({ ...prev, travelStyle: style.id as UserPreference['travelStyle'] }))}
                className={cn(
                  "p-4 rounded-lg border-2 text-left transition-all",
                  formData.travelStyle === style.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{style.label}</span>
                  {formData.travelStyle === style.id && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{style.description}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Budget */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            <CardTitle>Budget Preferences</CardTitle>
          </div>
          <CardDescription>Set your typical travel budget range</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Budget Range (per trip)</Label>
              <span className="text-sm font-medium">
                {formatCurrency(formData.budgetRange[0])} - {formatCurrency(formData.budgetRange[1])}
              </span>
            </div>
            <Slider
              value={formData.budgetRange}
              onValueChange={(value) => setFormData(prev => ({ ...prev, budgetRange: value }))}
              min={10000}
              max={500000}
              step={10000}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatCurrency(10000)}</span>
              <span>{formatCurrency(500000)}</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Preferred Currency</Label>
            <Select 
              value={formData.currency}
              onValueChange={(value) => setFormData(prev => ({ ...prev, currency: value }))}
            >
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map(currency => (
                  <SelectItem key={currency.code} value={currency.code}>
                    {currency.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Interests */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            <CardTitle>Interests</CardTitle>
          </div>
          <CardDescription>Select your travel interests for personalized recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {interests.map(interest => {
              const isSelected = formData.interests.includes(interest.toLowerCase())
              return (
                <Badge
                  key={interest}
                  variant={isSelected ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer transition-all px-3 py-1.5",
                    isSelected 
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "hover:bg-secondary"
                  )}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </Badge>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle>Notifications</CardTitle>
          </div>
          <CardDescription>Manage your notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive updates via email</p>
            </div>
            <Switch 
              checked={formData.notifications.email}
              onCheckedChange={(checked) => setFormData(prev => ({
                ...prev,
                notifications: { ...prev.notifications, email: checked }
              }))}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-muted-foreground">Receive push notifications</p>
            </div>
            <Switch 
              checked={formData.notifications.push}
              onCheckedChange={(checked) => setFormData(prev => ({
                ...prev,
                notifications: { ...prev.notifications, push: checked }
              }))}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Deal Alerts</p>
              <p className="text-sm text-muted-foreground">Get notified about special deals</p>
            </div>
            <Switch 
              checked={formData.notifications.deals}
              onCheckedChange={(checked) => setFormData(prev => ({
                ...prev,
                notifications: { ...prev.notifications, deals: checked }
              }))}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Trip Reminders</p>
              <p className="text-sm text-muted-foreground">Reminders before your trips</p>
            </div>
            <Switch 
              checked={formData.notifications.reminders}
              onCheckedChange={(checked) => setFormData(prev => ({
                ...prev,
                notifications: { ...prev.notifications, reminders: checked }
              }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle>Privacy & Security</CardTitle>
          </div>
          <CardDescription>Manage your account security</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Button variant="outline" size="sm">Enable</Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Change Password</p>
              <p className="text-sm text-muted-foreground">Update your account password</p>
            </div>
            <Button variant="outline" size="sm">Change</Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Export Data</p>
              <p className="text-sm text-muted-foreground">Download a copy of your data</p>
            </div>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} className="gap-2">
          {saved ? (
            <>
              <Check className="h-4 w-4" />
              Saved!
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

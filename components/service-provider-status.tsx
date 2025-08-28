"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, AlertCircle, XCircle, Settings, Activity } from "lucide-react"

interface ServiceProvider {
  id: string
  name: string
  category: "electricity" | "airtime" | "data" | "tv"
  status: "online" | "degraded" | "offline"
  uptime: number
  lastCheck: string
  apiCalls: number
  successRate: number
  enabled: boolean
}

export function ServiceProviderStatus() {
  const serviceProviders: ServiceProvider[] = [
    // Electricity Providers
    {
      id: "phed",
      name: "PHED",
      category: "electricity",
      status: "online",
      uptime: 99.8,
      lastCheck: "2 min ago",
      apiCalls: 1247,
      successRate: 98.5,
      enabled: true,
    },
    {
      id: "ikedc",
      name: "IKEDC",
      category: "electricity",
      status: "online",
      uptime: 99.2,
      lastCheck: "1 min ago",
      apiCalls: 892,
      successRate: 97.8,
      enabled: true,
    },
    {
      id: "ekedc",
      name: "EKEDC",
      category: "electricity",
      status: "degraded",
      uptime: 95.5,
      lastCheck: "5 min ago",
      apiCalls: 634,
      successRate: 94.2,
      enabled: true,
    },
    {
      id: "kedco",
      name: "KEDCO",
      category: "electricity",
      status: "online",
      uptime: 98.9,
      lastCheck: "3 min ago",
      apiCalls: 445,
      successRate: 96.7,
      enabled: true,
    },

    // Airtime Providers
    {
      id: "mtn",
      name: "MTN",
      category: "airtime",
      status: "online",
      uptime: 99.9,
      lastCheck: "1 min ago",
      apiCalls: 2156,
      successRate: 99.1,
      enabled: true,
    },
    {
      id: "airtel",
      name: "Airtel",
      category: "airtime",
      status: "online",
      uptime: 99.5,
      lastCheck: "2 min ago",
      apiCalls: 1834,
      successRate: 98.8,
      enabled: true,
    },
    {
      id: "glo",
      name: "Glo",
      category: "airtime",
      status: "online",
      uptime: 98.7,
      lastCheck: "4 min ago",
      apiCalls: 1123,
      successRate: 97.5,
      enabled: true,
    },
    {
      id: "9mobile",
      name: "9Mobile",
      category: "airtime",
      status: "offline",
      uptime: 85.2,
      lastCheck: "15 min ago",
      apiCalls: 567,
      successRate: 89.3,
      enabled: false,
    },

    // Data Providers
    {
      id: "mtn-data",
      name: "MTN Data",
      category: "data",
      status: "online",
      uptime: 99.6,
      lastCheck: "1 min ago",
      apiCalls: 1789,
      successRate: 98.9,
      enabled: true,
    },
    {
      id: "airtel-data",
      name: "Airtel Data",
      category: "data",
      status: "degraded",
      uptime: 96.8,
      lastCheck: "8 min ago",
      apiCalls: 1456,
      successRate: 95.4,
      enabled: true,
    },
    {
      id: "glo-data",
      name: "Glo Data",
      category: "data",
      status: "online",
      uptime: 98.3,
      lastCheck: "3 min ago",
      apiCalls: 934,
      successRate: 97.1,
      enabled: true,
    },

    // TV Providers
    {
      id: "dstv",
      name: "DSTV",
      category: "tv",
      status: "online",
      uptime: 99.4,
      lastCheck: "2 min ago",
      apiCalls: 678,
      successRate: 98.2,
      enabled: true,
    },
    {
      id: "gotv",
      name: "GOTV",
      category: "tv",
      status: "online",
      uptime: 98.9,
      lastCheck: "4 min ago",
      apiCalls: 445,
      successRate: 97.6,
      enabled: true,
    },
    {
      id: "startimes",
      name: "Startimes",
      category: "tv",
      status: "online",
      uptime: 97.8,
      lastCheck: "6 min ago",
      apiCalls: 234,
      successRate: 96.8,
      enabled: true,
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "degraded":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case "offline":
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-green-100 text-green-800">Online</Badge>
      case "degraded":
        return <Badge className="bg-yellow-100 text-yellow-800">Degraded</Badge>
      case "offline":
        return <Badge className="bg-red-100 text-red-800">Offline</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getCategoryIcon = (category: string) => {
    const icons = {
      electricity: "⚡",
      airtime: "📱",
      data: "📊",
      tv: "📺",
    }
    return icons[category as keyof typeof icons] || "❓"
  }

  const groupedProviders = serviceProviders.reduce(
    (acc, provider) => {
      if (!acc[provider.category]) {
        acc[provider.category] = []
      }
      acc[provider.category].push(provider)
      return acc
    },
    {} as Record<string, ServiceProvider[]>,
  )

  return (
    <div className="space-y-6">
      {/* VTpass API Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>VTpass API Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Environment</p>
                <p className="text-2xl font-bold">Live</p>
              </div>
              <Badge className="bg-green-100 text-green-800">Active</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Rate Limit</p>
                <p className="text-2xl font-bold">85%</p>
              </div>
              <Progress value={85} className="w-20" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Response Time</p>
                <p className="text-2xl font-bold">245ms</p>
              </div>
              <Badge variant="outline">Normal</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Service Providers by Category */}
      {Object.entries(groupedProviders).map(([category, providers]) => (
        <Card key={category}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>{getCategoryIcon(category)}</span>
              <span className="capitalize">{category} Providers</span>
              <Badge variant="outline">{providers.length} services</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {providers.map((provider) => (
                <Card key={provider.id} className="border-2">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(provider.status)}
                        <CardTitle className="text-lg">{provider.name}</CardTitle>
                      </div>
                      <Switch checked={provider.enabled} />
                    </div>
                    {getStatusBadge(provider.status)}
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Uptime</span>
                        <span className="font-medium">{provider.uptime}%</span>
                      </div>
                      <Progress value={provider.uptime} />

                      <div className="flex justify-between text-sm">
                        <span>Success Rate</span>
                        <span className="font-medium">{provider.successRate}%</span>
                      </div>
                      <Progress value={provider.successRate} />

                      <div className="flex justify-between text-sm">
                        <span>API Calls (24h)</span>
                        <span className="font-medium">{provider.apiCalls.toLocaleString()}</span>
                      </div>

                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Last Check</span>
                        <span>{provider.lastCheck}</span>
                      </div>

                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Settings className="h-4 w-4 mr-2" />
                        Configure
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Service Variations */}
      <Card>
        <CardHeader>
          <CardTitle>Service Variation Codes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Data Plans</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>MTN 1GB (30 days)</span>
                  <Badge variant="outline">mtn-1gb</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Airtel 2GB (30 days)</span>
                  <Badge variant="outline">airtel-2gb</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Glo 5GB (30 days)</span>
                  <Badge variant="outline">glo-5gb</Badge>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">TV Packages</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>DSTV Compact</span>
                  <Badge variant="outline">dstv-compact</Badge>
                </div>
                <div className="flex justify-between">
                  <span>GOTV Max</span>
                  <Badge variant="outline">gotv-max</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Startimes Basic</span>
                  <Badge variant="outline">startimes-basic</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

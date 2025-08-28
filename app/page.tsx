"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { AuthGuard } from "@/components/auth-guard"
import { NetworkSwitcher } from "@/components/network-switcher"
import { TransactionMonitor } from "@/components/transaction-monitor"
import { FinancialDashboard } from "@/components/financial-dashboard"
import { RefundManagement } from "@/components/refund-management"
import { ServiceProviderStatus } from "@/components/service-provider-status"
import { SecurityControls } from "@/components/security-controls"
import { AnalyticsReporting } from "@/components/analytics-reporting"
import { Activity, DollarSign, Zap, AlertTriangle, TrendingUp, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAccount, useDisconnect } from "@starknet-react/core"

export default function SparkDashboard() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [currentNetwork, setCurrentNetwork] = useState<"mainnet" | "sepolia">("mainnet")
  const router = useRouter()

  const { address } = useAccount()
  const { disconnect } = useDisconnect()

  const handleLogout = () => {
    disconnect()
    router.push("/auth")
  }

  return (
    <AuthGuard>
      <div className={`min-h-screen ${isDarkMode ? "dark" : ""}`}>
        <div className="bg-background text-foreground">
          {/* Header */}
          <header className="border-b bg-card">
            <div className="container mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Zap className="h-8 w-8 text-blue-600" />
                    <h1 className="text-2xl font-bold">Spark PP</h1>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                    StarkNet Utility Payments
                  </Badge>
                  {address && (
                    <Badge variant="secondary" className="bg-green-50 text-green-700">
                      {address.slice(0, 6)}...{address.slice(-4)}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center space-x-4">
                  <NetworkSwitcher currentNetwork={currentNetwork} onNetworkChange={setCurrentNetwork} />
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">Dark Mode</span>
                    <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} />
                  </div>
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Dashboard */}
          <main className="container mx-auto px-6 py-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Volume (24h)</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$24,580</div>
                  <p className="text-xs text-muted-foreground">+12.5% from yesterday</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Transactions</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-muted-foreground">+8.2% from last hour</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">98.7%</div>
                  <p className="text-xs text-muted-foreground">+0.3% from last week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Refunds</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">23</div>
                  <p className="text-xs text-muted-foreground">-5 from yesterday</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Tabs */}
            <Tabs defaultValue="transactions" className="space-y-6">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
                <TabsTrigger value="financial">Financial</TabsTrigger>
                <TabsTrigger value="refunds">Refunds</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="transactions">
                <TransactionMonitor network={currentNetwork} />
              </TabsContent>

              <TabsContent value="financial">
                <FinancialDashboard network={currentNetwork} />
              </TabsContent>

              <TabsContent value="refunds">
                <RefundManagement />
              </TabsContent>

              <TabsContent value="services">
                <ServiceProviderStatus />
              </TabsContent>

              <TabsContent value="security">
                <SecurityControls network={currentNetwork} />
              </TabsContent>

              <TabsContent value="analytics">
                <AnalyticsReporting />
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}

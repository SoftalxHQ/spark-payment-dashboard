"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { DollarSign, TrendingUp, Wallet, Download } from "lucide-react"

interface FinancialDashboardProps {
  network: "mainnet" | "sepolia"
}

export function FinancialDashboard({ network }: FinancialDashboardProps) {
  const token = network === "mainnet" ? "USDC" : "STRK"
  const contractBalance = network === "mainnet" ? "125,430.50" : "89,234.75"

  // Mock data for charts
  const volumeData = [
    { name: "Mon", volume: 12000 },
    { name: "Tue", volume: 19000 },
    { name: "Wed", volume: 15000 },
    { name: "Thu", volume: 22000 },
    { name: "Fri", volume: 18000 },
    { name: "Sat", volume: 25000 },
    { name: "Sun", volume: 20000 },
  ]

  const utilityBreakdown = [
    { name: "Electricity", value: 45, color: "#0088FE" },
    { name: "Airtime", value: 30, color: "#00C49F" },
    { name: "Data", value: 20, color: "#FFBB28" },
    { name: "TV", value: 5, color: "#FF8042" },
  ]

  const exchangeRates = [
    { time: "00:00", ngn: 1650, usd: 1.0 },
    { time: "04:00", ngn: 1655, usd: 1.0 },
    { time: "08:00", ngn: 1648, usd: 1.0 },
    { time: "12:00", ngn: 1652, usd: 1.0 },
    { time: "16:00", ngn: 1649, usd: 1.0 },
    { time: "20:00", ngn: 1651, usd: 1.0 },
  ]

  return (
    <div className="space-y-6">
      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contract Balance</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contractBalance}</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant="outline">{token}</Badge>
              <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                {network === "mainnet" ? "Mainnet" : "Testnet"}
              </Badge>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full mt-4" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Withdraw Funds
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw Contract Funds</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Available Balance</label>
                    <p className="text-lg font-bold">
                      {contractBalance} {token}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Withdrawal Amount</label>
                    <Input placeholder={`Enter amount in ${token}`} />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Destination Address</label>
                    <Input placeholder="0x..." />
                  </div>
                  <Button className="w-full">Execute Withdrawal</Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,230</div>
            <p className="text-xs text-muted-foreground">+15.2% from last month</p>
            <div className="mt-2">
              <Badge variant="secondary" className="bg-green-50 text-green-700">
                Fee Collection: $2,261
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exchange Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦1,651</div>
            <p className="text-xs text-muted-foreground">per USD</p>
            <div className="mt-2 space-y-1">
              <div className="text-sm">1 {token} = $1.00</div>
              <div className="text-sm text-muted-foreground">1 {token} = ₦1,651</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volume Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Payment Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, "Volume"]} />
                <Bar dataKey="volume" fill="#0C0C4F" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Utility Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Utility Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={utilityBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {utilityBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Exchange Rate Tracking */}
      <Card>
        <CardHeader>
          <CardTitle>NGN/USD Exchange Rate (24h)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={exchangeRates}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={["dataMin - 5", "dataMax + 5"]} />
              <Tooltip formatter={(value) => [`₦${value}`, "NGN/USD"]} />
              <Line type="monotone" dataKey="ngn" stroke="#0C0C4F" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

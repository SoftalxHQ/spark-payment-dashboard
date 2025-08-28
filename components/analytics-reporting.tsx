"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { TrendingUp, Download, Calendar, MapPin, Clock } from "lucide-react"

export function AnalyticsReporting() {
  // Mock analytics data
  const successRateData = [
    { name: "Electricity", success: 98.5, failed: 1.5 },
    { name: "Airtime", success: 99.2, failed: 0.8 },
    { name: "Data", success: 97.8, failed: 2.2 },
    { name: "TV", success: 96.5, failed: 3.5 },
  ]

  const geographicData = [
    { state: "Lagos", transactions: 3450, percentage: 35 },
    { state: "Abuja", transactions: 2100, percentage: 21 },
    { state: "Kano", transactions: 1800, percentage: 18 },
    { state: "Rivers", transactions: 1200, percentage: 12 },
    { state: "Others", transactions: 1450, percentage: 14 },
  ]

  const peakUsageData = [
    { hour: "00:00", transactions: 45 },
    { hour: "02:00", transactions: 23 },
    { hour: "04:00", transactions: 12 },
    { hour: "06:00", transactions: 89 },
    { hour: "08:00", transactions: 234 },
    { hour: "10:00", transactions: 456 },
    { hour: "12:00", transactions: 678 },
    { hour: "14:00", transactions: 543 },
    { hour: "16:00", transactions: 789 },
    { hour: "18:00", transactions: 892 },
    { hour: "20:00", transactions: 654 },
    { hour: "22:00", transactions: 321 },
  ]

  const monthlyTrendData = [
    { month: "Jan", volume: 125000, transactions: 4500 },
    { month: "Feb", volume: 145000, transactions: 5200 },
    { month: "Mar", volume: 165000, transactions: 5800 },
    { month: "Apr", volume: 185000, transactions: 6400 },
    { month: "May", volume: 205000, transactions: 7100 },
    { month: "Jun", volume: 225000, transactions: 7800 },
    { month: "Jul", volume: 245000, transactions: 8500 },
    { month: "Aug", volume: 265000, transactions: 9200 },
  ]

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

  return (
    <div className="space-y-6">
      {/* Analytics Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Analytics & Reporting</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Select defaultValue="30d">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">98.7%</p>
              <p className="text-sm text-muted-foreground">Overall Success Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">$2.1M</p>
              <p className="text-sm text-muted-foreground">Total Volume</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">45,230</p>
              <p className="text-sm text-muted-foreground">Total Transactions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">245ms</p>
              <p className="text-sm text-muted-foreground">Avg Response Time</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success/Failure Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Success Rate by Utility Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={successRateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [`${value}%`, name === "success" ? "Success Rate" : "Failure Rate"]}
                />
                <Bar dataKey="success" fill="#10B981" />
                <Bar dataKey="failed" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Geographic Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={geographicData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="transactions"
                >
                  {geographicData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value.toLocaleString(), "Transactions"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Peak Usage Times */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Peak Usage Times (24h)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={peakUsageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip formatter={(value) => [value, "Transactions"]} />
              <Area type="monotone" dataKey="transactions" stroke="#0C0C4F" fill="#0C0C4F" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Monthly Growth Trends</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="volume" fill="#0C0C4F" />
              <Line yAxisId="right" type="monotone" dataKey="transactions" stroke="#00C49F" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Average Transaction Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$46.50</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800">+8.2%</Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Processing Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.3s</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800">-12%</Badge>
              <span className="text-xs text-muted-foreground">faster</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,450</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-blue-100 text-blue-800">+15.3%</Badge>
              <span className="text-xs text-muted-foreground">growth</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Revenue Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+23.5%</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800">MoM</Badge>
              <span className="text-xs text-muted-foreground">month over month</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

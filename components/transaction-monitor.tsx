"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Search, ExternalLink, Eye } from "lucide-react"

interface TransactionMonitorProps {
  network: "mainnet" | "sepolia"
}

interface UtilityPayment {
  transactionId: string
  userAddress: string
  amount: number
  utilityType: "0x01" | "0x02" | "0x03" | "0x04"
  utilityTypeName: "electricity" | "airtime" | "data" | "tv"
  serviceProvider: string
  accountNumber: string
  status: 0 | 1 | 2
  starknetTxHash: string
  vtpassTxId: string
  timestamp: string
  network: "mainnet" | "sepolia"
  paymentToken: "USDC" | "STRK"
}

export function TransactionMonitor({ network }: TransactionMonitorProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [utilityFilter, setUtilityFilter] = useState<string>("all")

  // Mock transaction data
  const transactions: UtilityPayment[] = [
    {
      transactionId: "20250825170703k9ghi0",
      userAddress: "0x1234...5678",
      amount: 25.5,
      utilityType: "0x01",
      utilityTypeName: "electricity",
      serviceProvider: "PHED",
      accountNumber: "1234567890",
      status: 1,
      starknetTxHash: "0xabc123...def456",
      vtpassTxId: "VTP789012345",
      timestamp: "2025-08-25T17:07:03Z",
      network: "mainnet",
      paymentToken: "USDC",
    },
    {
      transactionId: "20250825170502h7def2",
      userAddress: "0x9876...5432",
      amount: 10.0,
      utilityType: "0x02",
      utilityTypeName: "airtime",
      serviceProvider: "MTN",
      accountNumber: "08012345678",
      status: 0,
      starknetTxHash: "0xdef456...ghi789",
      vtpassTxId: "VTP345678901",
      timestamp: "2025-08-25T17:05:02Z",
      network: "sepolia",
      paymentToken: "STRK",
    },
    {
      transactionId: "20250825170301m3abc4",
      userAddress: "0x5555...7777",
      amount: 15.75,
      utilityType: "0x03",
      utilityTypeName: "data",
      serviceProvider: "Airtel-Data",
      accountNumber: "08098765432",
      status: 2,
      starknetTxHash: "0xghi789...jkl012",
      vtpassTxId: "VTP901234567",
      timestamp: "2025-08-25T17:03:01Z",
      network: "mainnet",
      paymentToken: "USDC",
    },
  ]

  const getStatusBadge = (status: number) => {
    switch (status) {
      case 0:
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Pending
          </Badge>
        )
      case 1:
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Completed
          </Badge>
        )
      case 2:
        return (
          <Badge variant="secondary" className="bg-red-100 text-red-800">
            Refunded
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getUtilityIcon = (type: string) => {
    const icons = {
      electricity: "⚡",
      airtime: "📱",
      data: "📊",
      tv: "📺",
    }
    return icons[type as keyof typeof icons] || "❓"
  }

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.userAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.serviceProvider.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || tx.status.toString() === statusFilter
    const matchesUtility = utilityFilter === "all" || tx.utilityTypeName === utilityFilter
    const matchesNetwork = tx.network === network

    return matchesSearch && matchesStatus && matchesUtility && matchesNetwork
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Transaction Monitor - {network === "mainnet" ? "StarkNet Mainnet" : "Sepolia Testnet"}</span>
          <Badge variant="outline">{filteredTransactions.length} transactions</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by transaction ID, address, or provider..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="0">Pending</SelectItem>
              <SelectItem value="1">Completed</SelectItem>
              <SelectItem value="2">Refunded</SelectItem>
            </SelectContent>
          </Select>
          <Select value={utilityFilter} onValueChange={setUtilityFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Utility" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Utilities</SelectItem>
              <SelectItem value="electricity">Electricity</SelectItem>
              <SelectItem value="airtime">Airtime</SelectItem>
              <SelectItem value="data">Data</SelectItem>
              <SelectItem value="tv">TV</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Transaction Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Utility</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((tx) => (
                <TableRow key={tx.transactionId}>
                  <TableCell className="font-mono text-sm">{tx.transactionId.slice(0, 12)}...</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <span>{getUtilityIcon(tx.utilityTypeName)}</span>
                      <span className="capitalize">{tx.utilityTypeName}</span>
                      <Badge variant="outline" className="text-xs">
                        {tx.utilityType}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{tx.serviceProvider}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <span>{tx.amount}</span>
                      <Badge variant="secondary" className="text-xs">
                        {tx.paymentToken}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(tx.status)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(tx.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Transaction Details</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="text-sm font-medium">Transaction ID</label>
                                <p className="font-mono text-sm">{tx.transactionId}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Status</label>
                                <div className="mt-1">{getStatusBadge(tx.status)}</div>
                              </div>
                              <div>
                                <label className="text-sm font-medium">User Address</label>
                                <p className="font-mono text-sm">{tx.userAddress}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Amount</label>
                                <p>
                                  {tx.amount} {tx.paymentToken}
                                </p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Service Provider</label>
                                <p>{tx.serviceProvider}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Account Number</label>
                                <p>{tx.accountNumber}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">StarkNet Tx Hash</label>
                                <div className="flex items-center space-x-2">
                                  <p className="font-mono text-sm">{tx.starknetTxHash}</p>
                                  <Button variant="ghost" size="sm">
                                    <ExternalLink className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              <div>
                                <label className="text-sm font-medium">VTpass Tx ID</label>
                                <p className="font-mono text-sm">{tx.vtpassTxId}</p>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertTriangle, RefreshCw, CheckCircle, Clock } from "lucide-react"

interface FailedTransaction {
  transactionId: string
  userAddress: string
  amount: number
  utilityType: string
  serviceProvider: string
  failureReason: string
  timestamp: string
  vtpassStatus: string
  paymentToken: "USDC" | "STRK"
}

export function RefundManagement() {
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([])

  // Mock failed transactions requiring refunds
  const failedTransactions: FailedTransaction[] = [
    {
      transactionId: "20250825170301m3abc4",
      userAddress: "0x5555...7777",
      amount: 15.75,
      utilityType: "data",
      serviceProvider: "Airtel-Data",
      failureReason: "VTpass service unavailable",
      timestamp: "2025-08-25T17:03:01Z",
      vtpassStatus: "failed",
      paymentToken: "USDC",
    },
    {
      transactionId: "20250825165502k8def9",
      userAddress: "0x3333...4444",
      amount: 50.0,
      utilityType: "electricity",
      serviceProvider: "PHED",
      failureReason: "Invalid meter number",
      timestamp: "2025-08-25T16:55:02Z",
      vtpassStatus: "failed",
      paymentToken: "STRK",
    },
    {
      transactionId: "20250825164401p2ghi1",
      userAddress: "0x7777...8888",
      amount: 20.0,
      utilityType: "tv",
      serviceProvider: "DSTV",
      failureReason: "Account suspended",
      timestamp: "2025-08-25T16:44:01Z",
      vtpassStatus: "failed",
      paymentToken: "USDC",
    },
  ]

  const handleSelectTransaction = (transactionId: string, checked: boolean) => {
    if (checked) {
      setSelectedTransactions([...selectedTransactions, transactionId])
    } else {
      setSelectedTransactions(selectedTransactions.filter((id) => id !== transactionId))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedTransactions(failedTransactions.map((tx) => tx.transactionId))
    } else {
      setSelectedTransactions([])
    }
  }

  const handleBulkRefund = () => {
    console.log("Processing bulk refund for:", selectedTransactions)
    // Implementation would call refund API
    setSelectedTransactions([])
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

  return (
    <div className="space-y-6">
      {/* Refund Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Refunds</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{failedTransactions.length}</div>
            <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Refund Amount</CardTitle>
            <RefreshCw className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$85.75</div>
            <p className="text-xs text-muted-foreground">Across all pending refunds</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processed Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Successfully refunded</p>
          </CardContent>
        </Card>
      </div>

      {/* Failed Transactions Queue */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Failed Transactions Requiring Refunds</CardTitle>
            <div className="flex items-center space-x-2">
              {selectedTransactions.length > 0 && (
                <Button onClick={handleBulkRefund} className="bg-red-600 hover:bg-red-700">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Process {selectedTransactions.length} Refunds
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedTransactions.length === failedTransactions.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Utility</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Failure Reason</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {failedTransactions.map((tx) => (
                  <TableRow key={tx.transactionId}>
                    <TableCell>
                      <Checkbox
                        checked={selectedTransactions.includes(tx.transactionId)}
                        onCheckedChange={(checked) => handleSelectTransaction(tx.transactionId, checked as boolean)}
                      />
                    </TableCell>
                    <TableCell className="font-mono text-sm">{tx.transactionId.slice(0, 12)}...</TableCell>
                    <TableCell className="font-mono text-sm">{tx.userAddress}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span>{getUtilityIcon(tx.utilityType)}</span>
                        <span className="capitalize">{tx.utilityType}</span>
                        <div className="text-xs text-muted-foreground">{tx.serviceProvider}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <span>{tx.amount}</span>
                        <Badge variant="secondary" className="text-xs">
                          {tx.paymentToken}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="destructive" className="text-xs">
                        {tx.failureReason}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(tx.timestamp).toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-1" />
                            Refund
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Process Refund</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                              <div className="flex items-center space-x-2">
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                                <span className="font-medium text-red-800">Failed Transaction</span>
                              </div>
                              <p className="text-sm text-red-700 mt-1">{tx.failureReason}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="text-sm font-medium">Transaction ID</label>
                                <p className="font-mono text-sm">{tx.transactionId}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">User Address</label>
                                <p className="font-mono text-sm">{tx.userAddress}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Refund Amount</label>
                                <p className="font-bold">
                                  {tx.amount} {tx.paymentToken}
                                </p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">VTpass Status</label>
                                <Badge variant="destructive">{tx.vtpassStatus}</Badge>
                              </div>
                            </div>

                            <div className="flex space-x-2">
                              <Button className="flex-1 bg-red-600 hover:bg-red-700">
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Process Refund
                              </Button>
                              <Button variant="outline" className="flex-1 bg-transparent">
                                Retry Payment
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Refund History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Refund History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: "20250825160123a1b2c3", amount: 25.5, token: "USDC", time: "2 hours ago", status: "completed" },
              { id: "20250825155045d4e5f6", amount: 10.0, token: "STRK", time: "3 hours ago", status: "completed" },
              { id: "20250825153012g7h8i9", amount: 30.75, token: "USDC", time: "4 hours ago", status: "completed" },
            ].map((refund) => (
              <div key={refund.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-mono text-sm">{refund.id}</p>
                    <p className="text-xs text-muted-foreground">{refund.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">
                    {refund.amount} {refund.token}
                  </p>
                  <Badge variant="secondary" className="bg-green-50 text-green-700 text-xs">
                    Refunded
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

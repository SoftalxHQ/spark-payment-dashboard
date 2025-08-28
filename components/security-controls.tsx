"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, Pause, Play, Key, AlertTriangle, Clock, User } from "lucide-react"

interface SecurityControlsProps {
  network: "mainnet" | "sepolia"
}

interface AuditLog {
  id: string
  action: string
  user: string
  timestamp: string
  details: string
  severity: "low" | "medium" | "high"
}

export function SecurityControls({ network }: SecurityControlsProps) {
  const [contractPaused, setContractPaused] = useState(false)
  const [emergencyMode, setEmergencyMode] = useState(false)

  const contractAddress =
    network === "mainnet"
      ? "0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7"
      : "0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d"

  // Mock audit logs
  const auditLogs: AuditLog[] = [
    {
      id: "1",
      action: "Contract Paused",
      user: "0x1234...5678",
      timestamp: "2025-08-25T17:30:00Z",
      details: "Emergency pause activated due to suspicious activity",
      severity: "high",
    },
    {
      id: "2",
      action: "Funds Withdrawn",
      user: "0x1234...5678",
      timestamp: "2025-08-25T16:45:00Z",
      details: "Withdrew 1000 USDC to treasury wallet",
      severity: "medium",
    },
    {
      id: "3",
      action: "Token Address Updated",
      user: "0x1234...5678",
      timestamp: "2025-08-25T15:20:00Z",
      details: "Updated USDC token contract address",
      severity: "high",
    },
    {
      id: "4",
      action: "Refund Processed",
      user: "0x9876...5432",
      timestamp: "2025-08-25T14:15:00Z",
      details: "Bulk refund processed for 15 failed transactions",
      severity: "low",
    },
  ]

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Contract Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Smart Contract Security</span>
            <Badge variant="outline">{network === "mainnet" ? "Mainnet" : "Testnet"}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Contract Address</label>
                <p className="font-mono text-sm bg-muted p-2 rounded mt-1">{contractAddress}</p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Contract Status</p>
                  <p className="text-sm text-muted-foreground">
                    {contractPaused ? "Paused - All operations suspended" : "Active - Normal operations"}
                  </p>
                </div>
                <Badge className={contractPaused ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}>
                  {contractPaused ? "Paused" : "Active"}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Emergency Mode</p>
                  <p className="text-sm text-muted-foreground">
                    {emergencyMode ? "Enabled - Enhanced security active" : "Disabled - Normal security"}
                  </p>
                </div>
                <Switch checked={emergencyMode} onCheckedChange={setEmergencyMode} />
              </div>
            </div>

            <div className="space-y-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant={contractPaused ? "default" : "destructive"} className="w-full">
                    {contractPaused ? (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Resume Contract
                      </>
                    ) : (
                      <>
                        <Pause className="h-4 w-4 mr-2" />
                        Pause Contract
                      </>
                    )}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>
                      {contractPaused ? "Resume Contract Operations" : "Emergency Contract Pause"}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        <span className="font-medium text-yellow-800">
                          {contractPaused ? "Resume Operations" : "Critical Action"}
                        </span>
                      </div>
                      <p className="text-sm text-yellow-700 mt-1">
                        {contractPaused
                          ? "This will resume all payment processing and contract functions."
                          : "This will immediately stop all payment processing and contract functions."}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Reason</label>
                      <Input placeholder="Enter reason for this action..." />
                    </div>

                    <Button
                      className="w-full"
                      variant={contractPaused ? "default" : "destructive"}
                      onClick={() => setContractPaused(!contractPaused)}
                    >
                      {contractPaused ? "Confirm Resume" : "Confirm Pause"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Key className="h-4 w-4 mr-2" />
                    Update Token Address
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Update Token Contract Address</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">
                        Current {network === "mainnet" ? "USDC" : "STRK"} Address
                      </label>
                      <p className="font-mono text-sm bg-muted p-2 rounded mt-1">{contractAddress}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium">New Token Address</label>
                      <Input placeholder="0x..." />
                    </div>

                    <Button className="w-full">Update Token Address</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Access Control */}
      <Card>
        <CardHeader>
          <CardTitle>Access Control & Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>Owner</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="font-mono text-xs mb-2">0x1234...5678</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>Pause/Resume</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Withdraw</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Update Token</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>Operator</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="font-mono text-xs mb-2">0x9876...5432</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>Process Refunds</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>View Transactions</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Withdraw</span>
                      <Badge className="bg-red-100 text-red-800 text-xs">✗</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>Viewer</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="font-mono text-xs mb-2">0x5555...7777</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>View Analytics</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>View Transactions</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Admin Actions</span>
                      <Badge className="bg-red-100 text-red-800 text-xs">✗</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Logs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Security Audit Logs</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.action}</TableCell>
                    <TableCell className="font-mono text-sm">{log.user}</TableCell>
                    <TableCell>{getSeverityBadge(log.severity)}</TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs truncate">{log.details}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(log.timestamp).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

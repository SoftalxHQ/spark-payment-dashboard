"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useConnect, useAccount, useDisconnect } from "@starknet-react/core"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Zap, Wallet, Shield, CheckCircle, AlertCircle } from "lucide-react"
import { WalletConnectModal } from "@/components/wallet-connect-modal"

export default function AuthPage() {
  const [connectionError, setConnectionError] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const router = useRouter()

  const { connect, connectors, isPending } = useConnect()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()

  useEffect(() => {
    if (isConnected && address) {
      setTimeout(() => {
        router.push("/")
      }, 1500)
    }
  }, [isConnected, address, router])

  const handleConnect = async (connector: any) => {
    try {
      setConnectionError("")
      await connect({ connector })
    } catch (error) {
      setConnectionError("Failed to connect wallet. Please try again.")
    }
  }

  const handleDisconnect = () => {
    disconnect()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Zap className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold">Spark PP</h1>
          </div>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 mx-auto">
            StarkNet Utility Payments
          </Badge>
          <div>
            <h2 className="text-xl font-semibold">Connect Your Wallet</h2>
            <p className="text-sm text-muted-foreground mt-2">
              Connect your StarkNet wallet to access the payment processor dashboard
            </p>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {connectionError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{connectionError}</AlertDescription>
            </Alert>
          )}

          {isConnected && address ? (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Wallet connected: {address.slice(0, 6)}...{address.slice(-4)}
                <br />
                Redirecting to dashboard...
              </AlertDescription>
            </Alert>
          ) : (
            <>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-sm">Secure Connection</p>
                    <p className="text-xs text-muted-foreground">Your wallet data is encrypted and secure</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Wallet className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-sm">StarkNet Compatible</p>
                    <p className="text-xs text-muted-foreground">Supports USDC and STRK tokens</p>
                  </div>
                </div>
              </div>

              <Button onClick={() => setIsModalOpen(true)} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                <Wallet className="h-4 w-4 mr-2" />
                Connect Wallet
              </Button>
            </>
          )}

          {isConnected && (
            <Button onClick={handleDisconnect} variant="outline" className="w-full bg-transparent">
              Disconnect Wallet
            </Button>
          )}

          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              By connecting, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </CardContent>
      </Card>

      <WalletConnectModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  )
}

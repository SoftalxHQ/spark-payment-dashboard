"use client"

import { useState } from "react"
import { useConnect } from "@starknet-react/core"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

interface WalletConnectModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Wallet logos mapping
const walletLogos: Record<string, string> = {
  argentX: "/argent-x-wallet-logo.png",
  braavos: "/braavos-wallet-logo.png",
  okxwallet: "/okx-wallet-logo.png",
  bitkeep: "/bitkeep-wallet-logo.png",
}

export function WalletConnectModal({ open, onOpenChange }: WalletConnectModalProps) {
  const [connectionError, setConnectionError] = useState("")
  const { connect, connectors, isPending } = useConnect()

  // Debug logging
  console.log('WalletConnectModal - Available connectors:', connectors)
  console.log('WalletConnectModal - Connectors count:', connectors.length)
  console.log('WalletConnectModal - isPending:', isPending)

  const handleConnect = async (connector: any) => {
    try {
      console.log('Attempting to connect with:', connector)
      setConnectionError("")
      await connect({ connector })
      onOpenChange(false)
    } catch (error) {
      console.error('Connection error:', error)
      setConnectionError("Failed to connect wallet. Please try again.")
    }
  }

  const getWalletLogo = (connectorId: string) => {
    return walletLogos[connectorId] || "/abstract-wallet-logo.png"
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Connect Wallet</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {connectionError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{connectionError}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-3">
            {connectors.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No wallet connectors found</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Please install a StarkNet wallet extension:
                </p>
                <div className="space-y-2">
                  <a 
                    href="https://www.argent.xyz/argent-x/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-blue-600 hover:underline"
                  >
                    Install Argent X
                  </a>
                  <a 
                    href="https://braavos.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-blue-600 hover:underline"
                  >
                    Install Braavos
                  </a>
                </div>
              </div>
            ) : (
              connectors.map((connector) => (
                <Button
                  key={connector.id}
                  onClick={() => handleConnect(connector)}
                  disabled={isPending}
                  variant="outline"
                  className="h-16 justify-start space-x-4 hover:bg-blue-50"
                >
                  <img 
                    src={typeof connector.icon === 'string' 
                      ? connector.icon 
                      : connector.icon?.dark || connector.icon?.light || getWalletLogo(connector.id)}
                    alt={connector.name} 
                    className="h-10 w-10 rounded-lg" 
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />
                  <div className="text-left">
                    <p className="font-medium">{connector.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {connector.id === "argentX" && "Most popular StarkNet wallet"}
                      {connector.id === "braavos" && "Advanced security features"}
                      {connector.id === "okxwallet" && "Multi-chain support"}
                      {connector.id === "bitkeep" && "DeFi-focused wallet"}
                    </p>
                  </div>
                  {isPending && (
                    <div className="ml-auto">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    </div>
                  )}
                </Button>
              ))
            )}
          </div>

          <div className="text-center pt-4">
            <p className="text-xs text-muted-foreground">
              Don't have a wallet?{" "}
              <a
                href="https://www.argent.xyz/argent-x/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Get Argent X
              </a>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

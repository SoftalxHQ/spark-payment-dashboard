"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ChevronDown, Circle } from "lucide-react"

interface NetworkSwitcherProps {
  currentNetwork: "mainnet" | "sepolia"
  onNetworkChange: (network: "mainnet" | "sepolia") => void
}

export function NetworkSwitcher({ currentNetwork, onNetworkChange }: NetworkSwitcherProps) {
  const networks = {
    mainnet: {
      name: "StarkNet Mainnet",
      token: "USDC",
      balance: "125,430.50",
      status: "healthy",
      contractAddress: "0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7",
    },
    sepolia: {
      name: "Sepolia Testnet",
      token: "STRK",
      balance: "89,234.75",
      status: "healthy",
      contractAddress: "0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d",
    },
  }

  const current = networks[currentNetwork]

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-64 justify-between bg-transparent">
          <div className="flex items-center space-x-2">
            <Circle
              className={`h-3 w-3 fill-current ${current.status === "healthy" ? "text-green-500" : "text-red-500"}`}
            />
            <span>{current.name}</span>
            <Badge variant="secondary">{current.token}</Badge>
          </div>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <h4 className="font-medium">Select Network</h4>
          {Object.entries(networks).map(([key, network]) => (
            <Card
              key={key}
              className={`cursor-pointer transition-colors ${currentNetwork === key ? "ring-2 ring-blue-500" : ""}`}
              onClick={() => onNetworkChange(key as "mainnet" | "sepolia")}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">{network.name}</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Circle
                      className={`h-3 w-3 fill-current ${network.status === "healthy" ? "text-green-500" : "text-red-500"}`}
                    />
                    <Badge variant="outline">{network.token}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-xs text-muted-foreground mb-2">
                  Balance: {network.balance} {network.token}
                </div>
                <div className="text-xs text-muted-foreground font-mono">{network.contractAddress.slice(0, 20)}...</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

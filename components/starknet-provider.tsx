"use client"

import type React from "react"
import { sepolia, mainnet } from "@starknet-react/chains"
import { StarknetConfig, publicProvider, argent, braavos, jsonRpcProvider, useInjectedConnectors, voyager } from "@starknet-react/core"
import type { Chain } from "@starknet-react/chains"

export function StarknetProvider({ children }: { children: React.ReactNode }) {
  const { connectors } = useInjectedConnectors({
    // Show these connectors if the user has no connector installed.
    recommended: [argent(), braavos()],
    // Hide recommended connectors if the user has any connector installed.
    includeRecommended: "always",
    // Randomize the order of the connectors.
    order: "alphabetical",
  })

  // Create provider function that returns the appropriate RPC provider for each chain
  const provider = (chain: Chain) => {
    // Use custom RPC URLs for Spark Payment Processor
    if (chain.id === mainnet.id) {
      return jsonRpcProvider({ rpc: () => ({ nodeUrl: "https://starknet-mainnet.public.blastapi.io/rpc/v0_8" }) })(chain)
    }
    if (chain.id === sepolia.id) {
      return jsonRpcProvider({ rpc: () => ({ nodeUrl: "https://starknet-sepolia.public.blastapi.io/rpc/v0_8" }) })(chain)
    }
    return publicProvider()(chain)
  }

  console.log('StarkNet connectors available:', connectors.map(c => ({ id: c.id, name: c.name })))

  return (
    <StarknetConfig 
      chains={[mainnet, sepolia]} 
      provider={provider} 
      connectors={connectors} 
      explorer={voyager}
    >
      {children}
    </StarknetConfig>
  )
}

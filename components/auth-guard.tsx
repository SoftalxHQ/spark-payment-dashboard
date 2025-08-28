"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAccount } from "@starknet-react/core"

interface AuthGuardProps {
  children: React.ReactNode
}

export function AuthGuard({ children }: AuthGuardProps) {
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const { address, isConnected } = useAccount()

  useEffect(() => {
    const checkAuth = () => {
      if (!isConnected || !address) {
        router.push("/auth")
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [isConnected, address, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isConnected || !address) {
    return null
  }

  return <>{children}</>
}

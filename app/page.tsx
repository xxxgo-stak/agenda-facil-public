"use client"

import { useState } from "react"
import AgendaFacil from "@/components/agenda-facil"
import LandingPage from "@/components/landing-page"
import { TenantProvider } from "@/contexts/tenant-context"
import { ClientBookingPage } from "@/components/client-booking/client-booking-page"

type PageState = "landing" | "login" | "app" | "client-booking"

export default function Home() {
  const [page, setPage] = useState<PageState>("landing")
  const [clientBookingSlug, setClientBookingSlug] = useState<string | null>(null)

  if (page === "landing") {
    return <LandingPage onNavigateToLogin={() => setPage("login")} />
  }

  if (page === "client-booking" && clientBookingSlug) {
    return (
      <ClientBookingPage
        slug={clientBookingSlug}
        onBack={() => {
          setPage("app")
          setClientBookingSlug(null)
        }}
      />
    )
  }

  return (
    <TenantProvider>
      <AgendaFacil
        onBackToLanding={() => setPage("landing")}
        onPreviewClientBooking={(slug: string) => {
          setClientBookingSlug(slug)
          setPage("client-booking")
        }}
      />
    </TenantProvider>
  )
}

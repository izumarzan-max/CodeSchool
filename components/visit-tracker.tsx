"use client"

import { useEffect } from "react"
import { supabase } from "@/lib/supabase"

export function VisitTracker() {
  useEffect(() => {
    const saveVisit = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      await supabase.from("visits").insert([
        {
          user_id: user?.id ?? null,
          email: user?.email ?? "guest",
          page: window.location.pathname,
        },
      ])
    }

    saveVisit()
  }, [])

  return null
}
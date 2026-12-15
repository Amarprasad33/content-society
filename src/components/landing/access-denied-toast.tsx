"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

/**
 * Shows the "Access denied" toast when a protected page bounces someone here
 * with ?error=unauthorized&message=…. Renders nothing itself; it lives in its
 * own Suspense boundary so reading search params doesn't opt the whole
 * landing page out of static rendering.
 */
export function AccessDeniedToast() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const message = searchParams.get("message");

  useEffect(() => {
    if (error !== "unauthorized" || !message) return;
    toast({ variant: "destructive", title: "Access denied", description: message });
  }, [error, message, toast]);

  return null;
}

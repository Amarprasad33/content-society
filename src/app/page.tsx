import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { AccessDeniedToast } from "@/components/landing/access-denied-toast";
import { ClosingCta } from "@/components/landing/closing-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { OpenRoles } from "@/components/landing/open-roles";

// Static HTML, refreshed every 5 minutes and whenever a job is posted
// (createJob calls revalidatePath("/")).
export const revalidate = 300;

export default function Home() {
  return (
    <div className="flex w-full flex-col bg-cs-canvas">
      <Suspense fallback={null}>
        <AccessDeniedToast />
      </Suspense>

      <div className="font-inter text-cs-fg antialiased">
        <Hero />
        <OpenRoles />
        <HowItWorks />
        <ClosingCta />
      </div>

      <SiteFooter />
    </div>
  );
}

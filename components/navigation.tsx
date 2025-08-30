"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import Link from "next/link"


export function Navigation() {
  const router = useRouter()
  return (
    <>
      <div className="w-full bg-secondary text-center py-2 px-4">
        <p className="text-sm text-secondary-foreground">
          🎓 Ready to ace your final year project? <span className="text-primary font-medium">Get started today!</span>{" "}
          🎓
        </p>
      </div>

      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="p-4 flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">G</span>
            </div>
            <span className="font-bold text-xl">
              Grad<span className="text-primary">Flow</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/features"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Project Help
            </Link>
            <Link
              href="/how-it-works"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Topic Generator
            </Link>
            <Link
              href="/testimonials"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Research Tools
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Documentation
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Button onClick={() => router.push('login')} className="bg-primary hover:bg-primary/90 text-primary-foreground px-6">Get Started</Button>
          </div>
        </div>
      </nav>
    </>
  )
}

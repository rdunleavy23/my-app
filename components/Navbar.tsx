"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { AnimatedMenuIcon } from "@/components/ui/animated-menu-icon"
import { Button } from "@/components/ui/button"
import { GetStartedButton } from "@/components/ui/get-started-button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { usePathname } from "next/navigation"
import Logo from "@/components/Logo"
import { trackGenerateLead, trackNavigationClick } from "@/lib/analytics"
import { CalBookingModal } from "@/components/cal-booking-modal"
// Lean navigation: keep conversion-focused links only

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // Show bottom border only once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Auto-open modal if ?schedule=true is in URL (client-side only)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.get('schedule') === 'true') {
        setIsBookingModalOpen(true)
        // Clean URL without reload for cleaner appearance
        window.history.replaceState({}, '', pathname)
      }
    }
  }, [pathname])

  // Body scroll lock when mobile menu is open - optimized to prevent reflows
  useEffect(() => {
    if (open) {
      // Use CSS class instead of inline styles to prevent reflows
      document.body.classList.add('mobile-menu-open')
    } else {
      document.body.classList.remove('mobile-menu-open')
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('mobile-menu-open')
    }
  }, [open])

  // Handle escape key and focus management
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    
    if (open) {
      document.addEventListener('keydown', handleEscape)
      // Focus the first interactive element when menu opens
      const firstButton = document.querySelector('#mobile-menu [href]') as HTMLElement
      if (firstButton) {
        firstButton.focus()
      }
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  const handleCTAClick = (location: 'navbar' | 'mobile_menu') => {
    // Close mobile menu first if open
    if (open) {
      setOpen(false);
    }

    // Use GA4 recommended event for lead generation
    trackGenerateLead({
      currency: 'USD',
      value: 500, // Estimated B2B consulting lead value
      method: 'schedule_call_button',
      button_location: location,
      button_text: 'Schedule a Call',
      destination_url: 'https://cal.com/pattern-growth/30min',
    });

    // Open booking modal with slight delay if coming from mobile menu
    if (location === 'mobile_menu') {
      setTimeout(() => {
        setIsBookingModalOpen(true);
        console.log('Opening Cal.com modal from:', location);
      }, 300); // Wait for sheet animation to complete
    } else {
      setIsBookingModalOpen(true);
      console.log('Opening Cal.com modal from:', location);
    }
  };

  const handleNavClick = (linkText: string, linkDestination: string) => {
    trackNavigationClick({
      navigation_type: 'desktop',
      link_text: linkText,
      link_destination: linkDestination,
    });
  };

  const handleMobileNavClick = (linkText: string, linkDestination: string) => {
    trackNavigationClick({
      navigation_type: 'mobile',
      link_text: linkText,
      link_destination: linkDestination,
    });
  };

  return (
    <header className={`sticky top-0 z-[60] border-b transition-colors duration-200 ${scrolled ? 'border-primary-foreground/10' : 'border-transparent'} bg-primary dark:bg-accent-deep-navy backdrop-blur header-navy`}>
      <div className="mx-auto w-full max-w-6xl pl-3 pr-4 sm:pl-8 sm:pr-6">
        <div className="flex h-14 items-center justify-between gap-6">
          {/* Logo: 44px mobile (~211px wide, accounts for 4.79:1 wordmark), 56px desktop - Pattern Growth is 4.8x wider than Superside */}
          {/* Left padding: 12px mobile (closer to corner with breathing room), 32px desktop; increased gap to hamburger menu (24px) */}
          {/* Logo container constrained to prevent overflow */}
          <Logo size="lg" className="shrink-0" />

          {/* Desktop Nav (lean) */}
          <nav className="hidden md:flex items-center space-x-6" aria-label="Primary navigation">
            <Link
              href="/about"
              className={`text-sm h-12 flex items-center px-4 py-2 rounded-full hover:bg-primary-foreground/10 transition-colors duration-200 ${pathname === '/about' ? 'text-tertiary underline underline-offset-8 decoration-2 decoration-accent-golden' : 'text-tertiary/80 hover:text-tertiary'}`}
              aria-current={pathname === '/about' ? 'page' : undefined}
              onClick={() => handleNavClick('About', '/about')}
            >
              About
            </Link>
            <Link
              href="/process"
              className={`text-sm h-12 flex items-center px-4 py-2 rounded-full hover:bg-primary-foreground/10 transition-colors duration-200 ${pathname === '/process' ? 'text-tertiary underline underline-offset-8 decoration-2 decoration-accent-golden' : 'text-tertiary/80 hover:text-tertiary'}`}
              aria-current={pathname === '/process' ? 'page' : undefined}
              onClick={() => handleNavClick('Process', '/process')}
            >
              Process
            </Link>
            <Button
              type="button"
              className="h-12 btn-hover-lift bg-accent-golden text-accent-golden-foreground hover:bg-accent-golden/90"
              onClick={() => handleCTAClick('navbar')}
            >
              Schedule a Call →
            </Button>
          </nav>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-tertiary-foreground"
                  aria-label="Open menu"
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                >
                  <AnimatedMenuIcon isOpen={open} aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="top"
                showClose={false}
                className="w-screen rounded-none border-0 p-0 bg-primary !top-14 max-h-[calc(100vh-104px)] overflow-y-auto"
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-labelledby="mobile-menu-title"
              >
                <div className="flex flex-col h-full">
                  {/* Screen reader title */}
                  <h2 id="mobile-menu-title" className="sr-only">Mobile Navigation Menu</h2>
                  
                  {/* Navigation items with larger typography and spacing (lean) */}
                  <div className="flex-1 px-6 pt-16">
                    <nav role="navigation" aria-label="Mobile navigation">
                      <Link
                        href="/about"
                        onClick={() => {
                          closeMenu();
                          handleMobileNavClick('About', '/about');
                        }}
                        className="mobile-menu-item mobile-menu-focus block text-[26px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 py-6 border-b border-border/30 text-primary-foreground"
                        aria-current={pathname === '/about' ? 'page' : undefined}
                      >
                        About
                      </Link>
                      <Link
                        href="/process"
                        onClick={() => {
                          closeMenu();
                          handleMobileNavClick('Process', '/process');
                        }}
                        className="mobile-menu-item mobile-menu-focus block text-[26px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 py-6 border-b border-border/30 text-primary-foreground"
                        aria-current={pathname === '/process' ? 'page' : undefined}
                      >
                        Process
                      </Link>
                    </nav>
                    
                    {/* CTA section - part of scrollable content */}
                    <div className="pt-8 pb-8">
                      <Button
                        type="button"
                        className="w-full h-14 text-base rounded-full btn-hover-lift bg-accent-golden text-accent-golden-foreground hover:bg-accent-golden/90"
                        onClick={() => handleCTAClick('mobile_menu')}
                        aria-label="Schedule a call"
                      >
                        Schedule a Call →
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Cal.com booking modal */}
      <CalBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onBookingSuccess={(bookingId) => {
          console.log('Booking successful from navbar:', bookingId);
        }}
      />
    </header>
  )
}
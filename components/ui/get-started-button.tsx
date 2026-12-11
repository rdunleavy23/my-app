"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { trackGenerateLead } from "@/lib/analytics";
import { CalBookingModal } from "@/components/cal-booking-modal";

interface GetStartedButtonProps {
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
  size?: "sm" | "lg";
  location?: 'hero' | 'content' | 'footer'; // Where the button appears
  useModal?: boolean; // Option to use modal vs new tab
}

export function GetStartedButton({
  onClick,
  className = "",
  children = "Schedule a Call",
  size = "lg",
  location = "content",
  useModal = true // Default to modal for better conversion
}: GetStartedButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    // Track lead generation intent with GA4 recommended event
    trackGenerateLead({
      currency: 'USD',
      value: 500, // Estimated value of B2B consulting lead
      method: 'schedule_call_button',
      button_location: location,
      button_text: typeof children === 'string' ? children : 'Schedule a Call',
      destination_url: 'https://cal.com/pattern-growth/30min',
    });

    if (onClick) {
      onClick();
    } else if (useModal) {
      // Open modal (recommended for higher conversion)
      setIsModalOpen(true);
    } else {
      // Fallback: open in new tab
      window.open("https://cal.com/pattern-growth/30min", "_blank", "noopener,noreferrer");
    }
  };

  const isSmall = size === "sm";

  return (
    <>
      <Button
        variant="accent"
        className={`btn-hover-lift ${className}`}
        size={size}
        onClick={handleClick}
      >
        {children}
        <ChevronRight size={isSmall ? 14 : 16} strokeWidth={2} aria-hidden="true" />
      </Button>

      {/* Cal.com booking modal */}
      {useModal && (
        <CalBookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onBookingSuccess={(bookingId) => {
            console.log('Booking successful:', bookingId);
          }}
        />
      )}
    </>
  );
}

import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge about our custom design tokens so they aren't
// misclassified (e.g. `text-display-2` dropped in favor of a text color).
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": ["text-display", "text-display-2", "text-title", "text-body-lg"],
      rounded: ["rounded-card", "rounded-panel"],
      shadow: ["shadow-card", "shadow-card-hover"],
      "max-w": ["max-w-page"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

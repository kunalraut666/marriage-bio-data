"use client"

import { biodataContent } from "@/lib/biodata"

export function Footer() {
  return (
    <footer className="py-8 px-4 bg-secondary text-center">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-px w-8 bg-border" />
          <span className="text-accent text-lg">✦</span>
          <span className="h-px w-8 bg-border" />
        </div>
        <p className="font-serif text-xl text-primary mb-2">{biodataContent.personal.fullName}</p>
        <p className="text-sm text-muted-foreground">Marriage Biodata • {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}

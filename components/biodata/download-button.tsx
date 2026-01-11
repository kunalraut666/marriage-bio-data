"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DownloadButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <a
        href="/Kunal-biodata.pdf"
        download="Marriage_Biodata.pdf"
      >
        <Button
          size="lg"
          className="rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground gap-2 px-6"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Download PDF</span>
          <span className="sm:hidden">PDF</span>
        </Button>
      </a>
    </div>
  )
}

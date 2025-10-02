"use client";

import {
  AlignLeftIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  MenuIcon,
  PrinterIcon,
  Share2Icon,
  StarIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Topbar() {
  const [title, setTitle] = useState("Untitled document");
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/50">
      <div className="mx-auto w-full max-w-screen-lg px-3 md:px-4 py-2 flex items-center gap-2">
        <button
          type="button"
          aria-label="Main menu"
          className={cn(
            "h-9 w-9 inline-flex items-center justify-center rounded-md hover:bg-muted"
          )}
        >
          <MenuIcon className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1">
            <input
              aria-label="Document title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-transparent px-1 py-0.5 text-sm md:text-base font-medium rounded outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="button"
              aria-label="Star document"
              className="h-7 w-7 inline-flex items-center justify-center rounded hover:bg-muted"
            >
              <StarIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2Icon className="h-4 w-4" aria-hidden="true" />
            <span>Saved</span>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <button
            type="button"
            aria-label="Styles"
            className="hidden sm:inline-flex items-center gap-1 text-sm h-9 px-2 rounded-md hover:bg-muted"
          >
            <AlignLeftIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Styles</span>
            <ChevronDownIcon className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Print"
            className="hidden sm:inline-flex items-center justify-center h-9 w-9 rounded-md hover:bg-muted"
          >
            <PrinterIcon className="h-5 w-5" aria-hidden="true" />
          </button>

          <Button size="sm" className="h-9">
            <Share2Icon className="h-4 w-4 mr-1.5" />
            Share
          </Button>

          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">JD</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}

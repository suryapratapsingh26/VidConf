"use client";

import { Search, Settings, Video } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/common/Input";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-zoom-blue">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-zoom-blue text-white">
            <Video className="h-5 w-5" />
          </span>
          Zoom
        </Link>
        <div className="hidden min-w-0 flex-1 md:block">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input aria-label="Search" className="pl-9" placeholder="Search meetings" />
          </div>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-md text-gray-600 hover:bg-gray-100" aria-label="Settings placeholder" type="button">
          <Settings className="h-5 w-5" />
        </button>
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gray-900 text-sm font-bold text-white">S</div>
      </div>
    </header>
  );
}

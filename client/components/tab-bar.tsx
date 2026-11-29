"use client"

import { Compass, House } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const tabs = [
  { href: "/", label: "Home", Icon: House },
  { href: "/discover", label: "Discover", Icon: Compass },
]

export function TabBar() {
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-0 bottom-0 border-t-2 border-ink bg-background pb-[env(safe-area-inset-bottom)]">
      <ul className="mx-auto flex max-w-[440px]">
        {tabs.map(({ href, label, Icon }) => {
          const isActive = pathname === href

          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`group flex flex-col items-center gap-1 py-2.5 text-xs md:text-sm font-bold outline-none ${
                  isActive ? "text-ink" : "text-grey"
                }`}
              >
                <span
                  className={`rounded-full border-2 px-5 py-1 group-focus-visible:ring-3 group-focus-visible:ring-pink/50 ${
                    isActive
                      ? "border-ink bg-pink shadow-[2px_2px_0_var(--color-ink)]"
                      : "border-transparent"
                  }`}
                >
                  <Icon className="size-5 md:size-6" aria-hidden="true" />
                </span>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

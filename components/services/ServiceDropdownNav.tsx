// src/components/services/ServiceDropdownNav.tsx

'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  coreServiceCategories,
  coreServiceNavigationItems,
  serviceNavigationItems,
  type ServiceNavItem,
} from '@/data/service-navigation';

// Two service groups share a column so the menu fits in three even columns.
const serviceColumns: (typeof coreServiceCategories[number])[][] = [
  ['Build AI Products'],
  ['LLM & Language AI', 'Strategy & Governance'],
  ['Machine Learning & Data'],
];

function ServiceLink({
  item,
  active,
  onNavigate,
}: {
  item: ServiceNavItem;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={item.path}
      onClick={onNavigate}
      title={item.description}
      className={cn(
        'group/link flex items-center gap-2.5 rounded-lg px-2.5 py-[7px] text-[13px] leading-tight transition-colors duration-150',
        active
          ? 'bg-violet-500/15 text-white'
          : 'text-white/65 hover:bg-white/[0.06] hover:text-white',
      )}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.03] text-[13px] transition-colors group-hover/link:border-violet-400/30">
        {item.icon}
      </span>
      <span className="min-w-0 truncate">{item.navLabel ?? item.title}</span>
    </Link>
  );
}

export function ServiceDropdownNav() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const close = () => setIsOpen(false);
  const totalServices = coreServiceNavigationItems.length + serviceNavigationItems.length;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'text-sm font-medium text-white/80 hover:text-white transition-colors flex items-center gap-1',
          isOpen && 'text-white',
        )}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span>Services</span>
        <svg
          className={cn('w-3 h-3 transition-transform duration-300', isOpen && 'rotate-180')}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className={cn(
            'fixed left-1/2 top-[76px] z-50 w-[1100px] max-w-[96vw] -translate-x-1/2',
            'overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0f]',
            'shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-violet-500/10',
            'animate-in fade-in slide-in-from-top-2 duration-200',
          )}
        >
          {/* Top accent line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
          />

          <div className="flex max-h-[calc(100vh-11rem)] overflow-y-auto">
            {/* AI services — three columns */}
            <div className="grid flex-1 grid-cols-3 gap-x-4 p-6">
              {serviceColumns.map((column) => (
                <div key={column.join('|')} className="min-w-0 space-y-5">
                  {column.map((category) => (
                    <div key={category}>
                      <p className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-300/80">
                        {category}
                      </p>
                      <div className="space-y-0.5">
                        {coreServiceNavigationItems
                          .filter((item) => item.category === category)
                          .map((item) => (
                            <ServiceLink
                              key={item.slug}
                              item={item}
                              active={pathname === item.path}
                              onNavigate={close}
                            />
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Industries panel */}
            <div className="w-[330px] shrink-0 border-l border-white/[0.07] bg-white/[0.02] p-6">
              <div className="mb-2 flex items-center justify-between px-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300/80">
                  By Industry
                </p>
                <span className="text-[11px] text-white/35">{serviceNavigationItems.length}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-1 gap-y-0.5">
                {serviceNavigationItems.map((item) => (
                  <Link
                    key={item.slug}
                    href={item.path}
                    onClick={close}
                    title={item.description}
                    className={cn(
                      'truncate rounded-md px-2.5 py-[5px] text-[12.5px] transition-colors duration-150',
                      pathname === item.path
                        ? 'bg-cyan-400/10 text-white'
                        : 'text-white/55 hover:bg-white/[0.06] hover:text-white',
                    )}
                  >
                    {item.navLabel ?? item.title.replace(/ AI$/, '')}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Footer bar */}
          <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.02] px-6 py-3.5">
            <div className="flex items-center gap-3 text-xs text-white/45">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                USA-based senior engineers
              </span>
              <span className="text-white/15">|</span>
              <span>Fixed-price contracts</span>
              <span className="text-white/15">|</span>
              <span>Full IP transfer</span>
            </div>
            <div className="flex shrink-0 items-center gap-5 text-[13px] font-medium">
              <Link
                href="/ai-development-cost"
                onClick={close}
                className="text-white/60 transition-colors hover:text-white"
              >
                Pricing guide
              </Link>
              <Link
                href="/ai-development"
                onClick={close}
                className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-black transition-opacity hover:opacity-90"
              >
                View all {totalServices} services
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

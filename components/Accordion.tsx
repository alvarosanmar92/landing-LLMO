'use client'

import { useState } from 'react'

type AccordionProps = {
  className?: string
  body?: string
  title?: string
  status?: "Enabled" | "Hover" | "focus" | "enabled" | "hover"
  type?: "closed" | "open" | "open-no chevron"
  size?: "S"
  isOpen?: boolean
  onToggle?: () => void
}

export default function Accordion({ 
  className, 
  body = "", 
  title = "LOREM IPSUM", 
  status = "enabled", 
  type = "closed", 
  size = "S",
  isOpen: controlledIsOpen,
  onToggle
}: AccordionProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen
  const handleToggle = onToggle || (() => setInternalIsOpen(!internalIsOpen))

  if (status === "Enabled" && type === "open-no chevron" && size === "S") {
    return (
      <div className={className}>
        <div className="flex flex-col gap-2 items-center relative w-full">
          <div className="box-border flex items-center px-2 py-4 relative shrink-0 w-full">
            <div className="basis-0 flex gap-2 grow items-center justify-center min-h-px min-w-px relative shrink-0">
              <p className="basis-0 font-body font-semibold grow leading-6 min-h-px min-w-px relative shrink-0 text-text-main-default text-base">
                {title}
              </p>
            </div>
          </div>
          <div className="box-border flex gap-2 items-start px-2 py-0 relative shrink-0 w-full">
            <p className="basis-0 font-body font-normal grow leading-6 min-h-px min-w-px relative shrink-0 text-text-main-secondary text-base whitespace-pre-line">
              {body}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="border-t border-border-accesible border-solid box-border flex h-14 items-center px-0 py-4 relative shrink-0 w-full">
        <button
          onClick={handleToggle}
          className="basis-0 box-border flex gap-4 grow items-center min-h-px min-w-px overflow-clip px-2 py-0 relative shrink-0 text-left"
        >
          <p className="underline-offset-2 underline basis-0 decoration-solid font-heading grow leading-7 min-h-px min-w-px relative shrink-0 text-xl text-text-main-default">
            {title}
          </p>
          <div className="flex gap-2 items-center justify-end relative shrink-0">
            <svg
              className={`relative shrink-0 w-6 h-6 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>
      </div>
      {isOpen && (
        <div className="box-border flex gap-2 items-start p-2 relative shrink-0 w-full">
          <p className="basis-0 font-body font-normal grow leading-6 min-h-px min-w-px relative shrink-0 text-text-main-secondary text-base whitespace-pre-line">
            {body}
          </p>
        </div>
      )}
    </div>
  )
}

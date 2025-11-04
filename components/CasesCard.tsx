'use client'

import Tag from './Tag'

type CasesCardProps = {
  className?: string
  cardTitle?: string
  description?: string
  showButtons?: boolean
  showDescription?: boolean
  state?: "Hover" | "focus" | "hover" | "default"
  size?: "L - XL" | "S - M"
  type?: "Vertical" | "horizontal" | "vertical"
}

export default function CasesCard({ 
  className, 
  cardTitle = "Lorem ipsum dolor sit amet", 
  description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", 
  showButtons = false, 
  showDescription = true, 
  state = "default", 
  size = "L - XL", 
  type = "vertical" 
}: CasesCardProps) {
  return (
    <div className={className}>
      <div className="aspect-[620/465] flex gap-2 items-center justify-center overflow-clip relative rounded shrink-0 w-full">
        <div className="aspect-[620/465] basis-0 bg-gray-300 grow min-h-px min-w-px shrink-0" />
      </div>
      <div className="flex flex-col gap-6 items-start relative shrink-0 w-full">
        <div className="flex flex-wrap gap-4 items-center relative shrink-0 w-full">
          <Tag className="border border-border-contrast border-solid box-border flex gap-2 h-8 items-center justify-center px-6 py-2 relative rounded-full shrink-0" />
          <Tag theme="Fill" className="bg-bg-black-strong box-border flex gap-2 h-8 items-center justify-center px-6 py-2 relative rounded-full shrink-0" />
        </div>
        <div className="flex flex-col gap-4 items-start relative shrink-0 w-full">
          <div className="flex flex-col font-normal gap-2 items-start relative shrink-0 w-full">
            <div className="flex flex-col font-heading justify-center leading-none relative shrink-0 text-text-main-default text-xl w-full">
              <p className="leading-7">{cardTitle}</p>
            </div>
            {showDescription && (
              <p className="font-body leading-5 opacity-90 relative shrink-0 text-text-main-secondary text-sm w-full">
                {description}
              </p>
            )}
          </div>
        </div>
        {showButtons && (
          <div className="flex flex-col gap-6 items-center justify-center relative shrink-0 w-full">
            <button className="box-border flex gap-2 h-12 items-center justify-center px-6 py-4 relative rounded shrink-0 w-[118px]">
              <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base text-center">
                <p className="leading-6">Text label</p>
              </span>
            </button>
            <button className="box-border flex gap-2 h-12 items-center justify-center px-6 py-4 relative rounded shrink-0 w-[118px]">
              <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base text-center">
                <p className="leading-6">Text label</p>
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

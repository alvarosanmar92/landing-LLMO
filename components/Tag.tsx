'use client'

type TagProps = {
  className?: string
  label?: string
  theme?: "Fill" | "Outline"
  color?: "Default" | "Purple" | "Blue" | "Green" | "Orange" | "Grey with icon"
}

export default function Tag({ 
  className, 
  label = "Label", 
  theme = "Outline", 
  color = "Default" 
}: TagProps) {
  if (theme === "Fill" && color === "Default") {
    return (
      <div className={className}>
        <div className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-inverted text-base">
          <p className="leading-6">{label}</p>
        </div>
      </div>
    )
  }
  
  if (theme === "Fill" && color === "Grey with icon") {
    return (
      <div className={className}>
        <div className="flex items-center justify-center relative rounded-lg shrink-0">
          <div className="flex flex-col font-body font-normal justify-end leading-none relative shrink-0 text-text-main-default text-base">
            <p className="leading-6">Estrategia</p>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className={className}>
      <div className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base">
        <p className="leading-6">{label}</p>
      </div>
    </div>
  )
}

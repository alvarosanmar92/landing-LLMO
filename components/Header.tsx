'use client'

export default function Header() {
  return (
    <header className="backdrop-blur-[50px] backdrop-filter bg-white/30 box-border flex h-[88px] items-center justify-between px-[50px] py-8 relative shrink-0 w-full">
      <div className="h-5 relative shrink-0 w-32">
        <div className="absolute inset-0">
          <span className="text-2xl font-heading font-bold text-text-main-default">LOGO</span>
        </div>
      </div>
      <div className="flex gap-8 items-center relative shrink-0">
        <nav className="flex gap-6 items-center relative shrink-0">
          <button className="box-border flex flex-col gap-2 h-10 items-center justify-center px-2 py-0 relative rounded shrink-0 w-[122px]">
            <div className="flex gap-2 items-center relative shrink-0">
              <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base">
                <p className="leading-6">Soluciones</p>
              </span>
              <svg className="relative shrink-0 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          <button className="box-border flex flex-col gap-2 h-10 items-center justify-center px-2 py-0 relative rounded shrink-0 w-[113px]">
            <div className="flex gap-2 items-center relative shrink-0">
              <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base">
                <p className="leading-6">Industrias</p>
              </span>
              <svg className="relative shrink-0 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          <button className="box-border flex flex-col gap-2 h-10 items-center justify-center px-2 py-0 relative rounded shrink-0 w-[87px]">
            <div className="flex gap-2 items-center relative shrink-0">
              <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base">
                <p className="leading-6">Casos</p>
              </span>
              <svg className="relative shrink-0 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          <button className="box-border flex flex-col gap-2 h-10 items-center justify-center px-2 py-0 relative rounded shrink-0 w-[74px]">
            <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base">
              <p className="leading-6">La Tribu</p>
            </span>
          </button>
          <button className="box-border flex flex-col gap-2 h-10 items-center justify-center px-2 py-0 relative rounded shrink-0 w-[87px]">
            <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base">
              <p className="leading-6">Recursos</p>
            </span>
          </button>
        </nav>
        <div className="flex items-center relative shrink-0">
          <button className="box-border flex flex-col gap-3 h-10 items-center justify-center overflow-clip px-2 py-0 relative rounded shrink-0">
            <div className="border-b border-text-main-default border-solid box-border flex gap-2 items-center relative shrink-0">
              <span className="flex flex-col font-body font-semibold justify-center leading-none relative shrink-0 text-text-main-default text-base">
                <p className="leading-6">ES</p>
              </span>
            </div>
          </button>
          <div className="bg-border-accesible h-3 rounded-full shrink-0 w-px" />
          <button className="box-border flex flex-col gap-2 h-10 items-center justify-center px-2 py-0 relative rounded shrink-0">
            <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base">
              <p className="leading-6">EN</p>
            </span>
          </button>
        </div>
        <button className="bg-bg-white-default border-accent-green border-[1px_1px_4px] border-solid box-border flex gap-2 h-12 items-center justify-center px-6 py-4 relative rounded shrink-0 w-[158px]">
          <span className="flex flex-col font-body font-normal justify-center leading-none relative shrink-0 text-text-main-default text-base text-center">
            <p className="leading-6">¿Hablamos?</p>
          </span>
        </button>
      </div>
    </header>
  )
}

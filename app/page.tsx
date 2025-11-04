'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Tag from '@/components/Tag'
import Accordion from '@/components/Accordion'
import CasesCard from '@/components/CasesCard'

// Image URLs from Figma (these would need to be replaced with actual images or Next.js Image components)
const imgImages = "http://localhost:3845/assets/7f12ea1300756f144a0fb5daaf68dbfc01103a46.png"

export default function Home() {
  return (
    <div className="bg-bg-white-default flex flex-col items-start relative min-h-screen w-full">
      <Header />
      
      <main className="flex flex-col items-start relative shrink-0 w-full">
        {/* Hero Section */}
        <section className="flex flex-col items-start relative shrink-0 w-full">
          <div className="bg-bg-white-default box-border flex flex-col gap-8 items-start justify-end px-[72px] py-24 relative shrink-0 w-full max-w-[1440px]">
            <div className="flex flex-col gap-6 items-start relative shrink-0 w-full max-w-[1014px]">
              <h1 className="font-heading font-normal leading-[64px] text-text-main-default text-[56px] w-full">
                Estrategia de visibilidad digital
              </h1>
              <p className="font-heading font-normal leading-[48px] text-text-main-default text-[40px] w-[966px]">
                Prepara tu base de conocimiento para que la IA lo recomiende. Visibilidad, autoridad y preferencia en ChatGPT, Gemini, Perplexity, Claude y AI Overviews
              </p>
              <div className="flex flex-col gap-4 items-start relative shrink-0 w-[294px]">
                <p className="font-body font-semibold leading-[20px] text-text-main-secondary text-[14px] uppercase">
                  PROJECT FOCUS
                </p>
                <div className="flex gap-2 items-center relative shrink-0">
                  <Tag className="border border-border-contrast border-solid box-border flex gap-2 h-8 items-center justify-center px-6 py-2 relative rounded-full shrink-0" label="Tag 1" />
                  <Tag className="border border-border-contrast border-solid box-border flex gap-2 h-8 items-center justify-center px-6 py-2 relative rounded-full shrink-0" label="Tag 2" />
                  <Tag className="border border-border-contrast border-solid box-border flex gap-2 h-8 items-center justify-center px-6 py-2 relative rounded-full shrink-0" label="Tag 3" />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[720px] relative rounded shrink-0 w-full max-w-[1440px]">
            <img alt="" className="absolute inset-0 object-cover pointer-events-none rounded w-full h-full" src={imgImages} />
          </div>
        </section>

        {/* Convert Prompts Section */}
        <section className="bg-bg-white-default box-border flex flex-col gap-8 items-start justify-end px-[72px] py-20 relative shrink-0 w-full">
          <h2 className="font-heading font-normal leading-[64px] text-text-main-default text-[56px] w-full">
            Convierte prompts de cliente en negocio
          </h2>
          <div className="flex gap-14 items-start relative shrink-0 w-full max-w-[1296px]">
            <div className="basis-0 flex flex-col grow items-start min-h-px min-w-px relative shrink-0">
              <Accordion
                title="Más respuestas en buscadores con IA"
                body="Tu marca empieza a ser mencionada y recomendada con mayor frecuencia cuando los usuarios preguntan en asistentes como ChatGPT o Gemini. Esto te coloca en más conversaciones relevantes y multiplica tus oportunidades de consideración sin depender solo del clic tradicional."
                className="w-full"
              />
            </div>
            <div className="basis-0 flex flex-col grow items-start min-h-px min-w-px relative shrink-0">
              <Accordion
                title="Mayor Share of Voice algorítmico"
                body="Ganas terreno frente a tus competidores en el "espacio mental" de la IA. Aumentar tu cuota de presencia en respuestas comparativas o informativas significa que, ante preguntas clave, la IA te elige y te cita más veces que antes, elevando tu preferencia de marca."
                className="w-full"
              />
            </div>
            <div className="basis-0 flex flex-col grow items-start min-h-px min-w-px relative shrink-0">
              <Accordion
                title="Cobertura temática más amplia"
                body="Cubres mejor las preguntas reales de tus usuarios (informacionales, comparativas y transaccionales). Al tener más temas bien resueltos y estructurados, la IA entiende cuándo recomendarte en cada etapa del proceso de decisión, desde "qué es" hasta "cuál elijo y por qué"."
                className="w-full"
              />
            </div>
          </div>
        </section>

        {/* KPI Impact Section */}
        <section className="bg-bg-black-default box-border flex flex-col gap-8 items-start px-[72px] py-24 relative shrink-0 w-full">
          <h2 className="font-heading font-normal leading-[64px] text-text-main-inverted text-[56px] text-center w-full">
            Impacto estimado en tus KPIs
          </h2>
          <div className="flex flex-wrap gap-6 items-center relative shrink-0 w-full max-w-[1296px]">
            <div className="basis-0 flex flex-col gap-10 grow items-start justify-center min-h-px min-w-px relative shrink-0">
              <p className="font-body font-semibold leading-[20px] text-text-main-inverted text-[14px] uppercase">
                LEADS CUALIFICADOS
              </p>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-heading font-light leading-[136px] text-text-main-inverted text-[120px] w-full">
                  +30%
                </p>
                <p className="font-body font-normal leading-[24px] text-text-main-inverted text-[16px] p-2">
                  Leads cualificados desde contenido optimizado para IA (FAQs, comparativas, guías): en 3–6 meses.
                </p>
              </div>
            </div>
            <div className="basis-0 flex flex-col gap-10 grow items-start justify-center min-h-px min-w-px relative shrink-0">
              <p className="font-body font-semibold leading-[20px] text-text-main-inverted text-[14px] uppercase">
                COSTE DE ADQUISICIÓN
              </p>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-heading font-light leading-[136px] text-text-main-inverted text-[120px] w-full">
                  -20%
                </p>
                <p className="font-body font-normal leading-[24px] text-text-main-inverted text-[16px] p-2">
                  Coste por adquisición (CPA) en orgánico asistido por IA: -20% en 4–6 meses.
                </p>
              </div>
            </div>
            <div className="basis-0 flex flex-col gap-10 grow items-start justify-center min-h-px min-w-px relative shrink-0">
              <p className="font-body font-semibold leading-[20px] text-text-main-inverted text-[14px] uppercase">
                ÉXITO EN TAREA EN PÁGINA CLAVE
              </p>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-heading font-light leading-[136px] text-text-main-inverted text-[120px] w-full">
                  +20%
                </p>
                <p className="font-body font-normal leading-[24px] text-text-main-inverted text-[16px] p-2">
                  Tasa de éxito de tarea en páginas clave (el usuario encuentra y actúa: solicitud/demo/compra): en 2–3 meses.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Diagnosis Section */}
        <section className="flex flex-col items-start relative shrink-0 w-full">
          <div className="bg-bg-white-default box-border flex gap-6 items-start px-[72px] py-20 relative shrink-0 w-full">
            <div className="basis-0 flex flex-col grow justify-center min-h-px min-w-px relative shrink-0 text-text-main-default text-[56px]">
              <h2 className="font-heading font-normal leading-[64px]">
                Un diagnóstico claro y una hoja de ruta accionable
              </h2>
            </div>
            <Accordion
              title="¿QUÉ VAS A RECIBIR?"
              body="Informe claro y accionable: hallazgos, prioridades y responsables. Lista de quick wins para impacto inmediato. Guía de "contenido citable" y recomendaciones de datos estructurados. Panel base de seguimiento de prompts y menciones"
              status="Enabled"
              type="open-no chevron"
              className="border-t border-border-accesible border-solid relative shrink-0 w-[636px]"
            />
          </div>
          <div className="aspect-[1440/720] relative rounded shrink-0 w-full">
            <img alt="" className="absolute inset-0 object-cover pointer-events-none rounded w-full h-full" src={imgImages} />
          </div>
        </section>

        {/* Presence Section */}
        <section className="bg-bg-white-default box-border flex flex-col gap-20 items-start px-0 py-20 relative shrink-0 w-full">
          <div className="bg-bg-white-default box-border flex gap-6 items-start px-[72px] py-0 relative shrink-0 w-full">
            <div className="basis-0 flex flex-col grow justify-center min-h-px min-w-px relative shrink-0 text-text-main-default text-[56px]">
              <h2 className="font-heading font-normal leading-[64px]">
                Gana presencia antes del click
              </h2>
            </div>
            <div className="flex flex-col gap-14 items-start relative shrink-0 w-[636px]">
              <Accordion
                title="LA VOZ DE LA RESPUESTA"
                body="Las decisiones se están desplazando de la búsqueda tradicional a experiencias conversacionales y respuestas directas. La IA resume, compara y recomienda en un solo paso. En este nuevo entorno, gana quien es citable, verificable y consistente. La autoridad ya no depende solo de enlaces o keywords, sino de señales de confianza, arquitectura de la información y la coherencia entre fuentes."
                className="w-full"
              />
            </div>
          </div>
          <div className="bg-bg-white-default box-border flex gap-6 items-start px-[72px] py-0 relative shrink-0 w-full">
            <div className="flex flex-col gap-6 items-start relative shrink-0 w-[636px]">
              <div className="font-heading font-normal leading-[0] relative shrink-0 text-[0px] text-text-main-default w-[636px]">
                <p className="mb-0 text-[20px]">
                  <span className="leading-[28px]">
                    Si tu marca no está optimizada para cómo los LLM entienden y sintetizan, pierdes presencia en el momento cero de decisión.
                    <br />
                    <br />
                  </span>
                  <span className="font-heading font-bold leading-[28px] text-accent-orange">{` 1 `}</span>
                  <span className="leading-[28px]">Las decisiones ya no ocurren en tu web: suceden antes, en conversaciones con ChatGPT, Perplexity y Google IA, entre muchos otros.</span>
                </p>
                <p className="mb-0 text-[20px]">
                  <span className="font-heading font-bold leading-[28px] text-accent-orange">{` 2 `}</span>
                  <span className="leading-[28px]">Gana quien es citable, verificable y coherente en todas sus fuentes.</span>
                </p>
                <p className="text-[20px] whitespace-pre-wrap">
                  <span className="font-heading font-bold leading-[28px] text-accent-orange">{` 3  `}</span>
                  <span className="leading-[28px]">Si la IA no te entiende, no te recomienda. Y si no te recomienda, no existes en el momento de decisión.</span>
                </p>
              </div>
            </div>
            <div className="h-[477px] relative rounded shrink-0 w-[636px]">
              <img alt="" className="absolute inset-0 object-cover pointer-events-none rounded w-full h-full" src={imgImages} />
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-bg-white-default box-border flex flex-col gap-20 items-start px-0 py-20 relative shrink-0 w-full">
          <div className="bg-bg-white-default box-border flex gap-6 items-start px-[72px] py-0 relative shrink-0 w-full">
            <div className="basis-0 flex flex-col grow justify-center min-h-px min-w-px relative shrink-0 text-text-main-default text-[56px]">
              <h2 className="font-heading font-normal leading-[64px]">
                Beneficios concretos
              </h2>
            </div>
            <div className="flex flex-col gap-14 items-start relative shrink-0 w-[636px]">
              <Accordion
                title="¿Qué vas a conseguir?"
                body={`Visibilidad conversacional (LLMO)\nMenciones, consistencia de entidad y señales de confianza\nMejora de experiencia de búsqueda (SXO)\nLeads cualificados y menor coste de adquisición`}
                className="w-full"
              />
            </div>
          </div>
        </section>

        {/* 5 Weeks Section */}
        <section className="bg-bg-white-strong box-border flex flex-col gap-20 items-start px-[72px] py-20 relative shrink-0 w-full max-w-[1440px]">
          <div className="flex font-heading font-normal items-start justify-between leading-[0] relative shrink-0 text-text-main-default w-full">
            <div className="flex flex-col justify-center relative shrink-0 text-[56px] w-[581px]">
              <h2 className="leading-[64px]">{`De invisible a elegible en 5 semanas. `}</h2>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-[20px] w-[636px]">
              <p className="leading-[28px]">Un plan de acción para saber exactamente qué ve la IA de tu marca y qué hacer para que te recomiende primero.</p>
            </div>
          </div>
          <div className="flex gap-6 items-start relative shrink-0 w-full">
            <div className="h-[477px] relative rounded shrink-0 w-[636px]">
              <img alt="" className="absolute inset-0 object-cover pointer-events-none rounded w-full h-full" src={imgImages} />
            </div>
            <div className="basis-0 flex flex-col gap-12 grow items-start min-h-px min-w-px relative shrink-0">
              <div className="flex flex-col gap-14 items-start relative shrink-0 w-[636px]">
                <Accordion
                  title="ESCUCHAR - Semana 1 – Descubrimiento y mapa de prompts"
                  body={`• Kick-off, objetivos y recogida de fuentes.\n• Mapeo de preguntas críticas por intención (informacional, comparativa, transaccional).\n• Lista base de competidores y temas prioritarios.`}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-14 items-start relative shrink-0 w-[636px]">
                <Accordion
                  title="ESCUCHAR - Semana 2 – Escucha algorítmica"
                  body={`Test de respuestas reales en ChatGPT, Gemini, Perplexity y AI Overviews.\n• Detección de menciones, precisión, tono, omisiones y oportunidades.\n• Benchmark frente a competidores en prompts clave.`}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-14 items-start relative shrink-0 w-[636px]">
                <Accordion
                  title="ESCUCHAR - Semana 3 – "Citabilidad" y señales de confianza"
                  body={`• Revisión de contenido: claridad, evidencias, autoría, fechas y consistencia.\n• Evaluación de FAQs, resúmenes, tablas y definiciones (contenido entrenable).\n• Gap de entidades y datos estructurados (Schema) por producto/servicio.`}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-14 items-start relative shrink-0 w-[636px]">
                <Accordion
                  title="PENSAR - Semana 4 – Salud técnica y SXO"
                  body={`• Rastreabilidad y accesibilidad del contenido (incl. JS, renderizado y velocidad).\n• Consistencia de entidad en perfiles oficiales y fuentes externas.\n• Recomendaciones de mejora rápida (quick wins) priorizadas.`}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-14 items-start relative shrink-0 w-[636px]">
                <Accordion
                  title="MOVER - Semana 5 – Informe de auditoría y plan de acción"
                  body={`• Informe de Discovery LLMO: dónde apareces, cómo te describe la IA y qué falta.\n• Score de autoridad algorítmica y backlog de oportunidades.\n• Roadmap 90 días: acciones concretas para aumentar citas, coherencia y preferencia.\n`}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* More Projects Section */}
        <section className="bg-bg-white-default box-border flex flex-col gap-12 items-start justify-end px-[72px] py-20 relative shrink-0 w-full">
          <p className="font-body font-semibold leading-[20px] text-text-main-secondary text-[14px] uppercase">
            MORE PROJECTS
          </p>
          <p className="font-heading font-normal leading-[48px] text-text-main-default text-[40px] w-[966px]">
            ¿Quieres conocer más sobre compañías e industrias que afrontaron retos similares o en los que colaboramos con una metodología de trabajo similar?
          </p>
          <div className="flex gap-6 items-start relative shrink-0 w-full">
            <CasesCard className="box-border flex flex-col gap-6 items-start p-2 relative rounded shrink-0 w-[636px]" />
            <CasesCard className="box-border flex flex-col gap-6 items-start p-2 relative rounded shrink-0 w-[636px]" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

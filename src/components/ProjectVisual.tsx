import type { ReactNode } from 'react'

export type VisualVariant =
  | 'zynkly'
  | 'swarmcity'
  | 'finvault'
  | 'mediassist'
  | 'newsintel'
  | 'tripmate'
  | 'trainingpulse'
  | 'secureops'
  | 'qrmenu'

function Canvas({
  children,
  label,
  code,
}: {
  children: ReactNode
  label: string
  code: string
}) {
  return (
    <div className="noise-overlay relative aspect-[4/3] w-full overflow-hidden border border-[var(--line)] bg-[#0c0e0c]">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(238,240,233,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(238,240,233,0.045) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
        aria-hidden="true"
      />
      <div className="absolute left-4 top-4 z-20 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--faint)]">
        <span className="h-1 w-1 bg-[var(--accent)]" />
        {label}
      </div>
      <div className="absolute bottom-4 right-4 z-20 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--faint)]">
        {code}
      </div>
      {children}
    </div>
  )
}

function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-[1.4rem] border border-[#3a4038] bg-[#0a0c0a] p-[5px] shadow-[0_30px_80px_rgba(0,0,0,0.6)] ${className}`}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.1rem] bg-[#101310]">
        <div className="flex items-center justify-between px-3 pb-1 pt-2 font-mono text-[6px] text-[#9aa294]">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-[#c8ff3d]" /> LTE
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

function Zynkly() {
  return (
    <Canvas label="Zynkly / customer app" code="ANDROID · EXPO">
      <Phone className="left-[14%] top-[15%] h-[94%] w-[38%] rotate-[-5deg]">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="font-display text-[11px] font-semibold tracking-tight text-white">
            zynkly<span className="text-[#c8ff3d]">.</span>
          </span>
          <span className="h-4 w-4 rounded-full border border-[#3f463d] bg-[#242a22]" />
        </div>
        <div className="px-3">
          <p className="font-mono text-[6px] uppercase tracking-[0.12em] text-[#778071]">Good evening</p>
          <p className="mt-0.5 font-display text-[13px] leading-tight text-[#eef0e9]">What needs fixing?</p>
          <div className="mt-2 flex items-center gap-1.5 rounded-md border border-[#2d332b] bg-[#171b16] px-2 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full border border-[#697363]" />
            <span className="font-mono text-[5.5px] text-[#6f7869]">Search services</span>
          </div>
          <div className="mt-2.5 flex gap-1.5">
            {['Plumbing', 'Electrical', 'Cleaning'].map((item, i) => (
              <span
                key={item}
                className={`rounded-full border px-1.5 py-0.5 font-mono text-[5px] ${
                  i === 0 ? 'border-[#c8ff3d] text-[#c8ff3d]' : 'border-[#333a31] text-[#899283]'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {[
              ['AC repair', 'from ₹399'],
              ['Deep clean', 'from ₹599'],
              ['Electrician', 'from ₹249'],
              ['Plumbing', 'from ₹299'],
            ].map(([title, price], i) => (
              <div key={title} className="rounded-md border border-[#2b3129] bg-[#161a15] p-1.5">
                <div className={`mb-2 h-7 rounded-sm ${i % 2 === 0 ? 'bg-[#222a1f]' : 'bg-[#1e241c]'}`}>
                  <div className="flex h-full items-center justify-center font-mono text-[8px] text-[#5d6857]">
                    {i % 2 === 0 ? '⌂' : '✦'}
                  </div>
                </div>
                <p className="font-display text-[6.5px] leading-tight text-[#dfe4da]">{title}</p>
                <p className="mt-0.5 font-mono text-[5px] text-[#c8ff3d]">{price}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-md bg-[#c8ff3d] px-2 py-1.5 text-center font-mono text-[5.5px] font-medium uppercase tracking-[0.08em] text-[#0a0b0a]">
            Book a professional
          </div>
        </div>
        <div className="mt-auto flex items-center justify-around border-t border-[#242a22] px-3 py-1.5 font-mono text-[5px] text-[#717b6b]">
          <span className="text-[#c8ff3d]">Home</span>
          <span>Bookings</span>
          <span>Profile</span>
        </div>
      </Phone>

      <Phone className="left-[45%] top-[24%] h-[82%] w-[32%] rotate-[7deg] opacity-90">
        <div className="px-3 py-2">
          <p className="font-mono text-[5px] uppercase tracking-[0.14em] text-[#778071]">Booking confirmed</p>
          <div className="mt-2 space-y-1.5">
            {[
              ['01', 'Service selected', 'AC repair'],
              ['02', 'Slot confirmed', 'Today · 6:30 PM'],
              ['03', 'Payment', 'Razorpay'],
              ['04', 'Live tracking', 'placeholder in build'],
            ].map(([step, title, detail], i) => (
              <div key={step} className="flex gap-1.5">
                <span className={`font-mono text-[4px] ${i === 0 ? 'text-[#c8ff3d]' : 'text-[#5f6958]'}`}>{step}</span>
                <div className="flex-1 border-l border-[#2b3328] pl-1.5">
                  <p className="font-display text-[5px] leading-tight text-[#dfe4da]">{title}</p>
                  <p className={`font-mono text-[4px] ${i === 3 ? 'text-[#8b6f4a]' : 'text-[#6f7869]'}`}>{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 font-display text-[9px] text-[#eef0e9]">Booking record created</p>
          <p className="mt-0.5 font-mono text-[5px] text-[#7e8878]">status: pending</p>
          <div className="mt-2 flex justify-between border-b border-[#252b23] pb-1 font-mono text-[5px] text-[#8b9485]">
            <span>Realtime</span>
            <span className="text-[#c8ff3d]">Supabase channel</span>
          </div>
          <div className="mt-2 rounded border border-[#333b30] px-2 py-1 text-center font-mono text-[5px] text-[#aeb7a8]">
            View booking
          </div>
        </div>
      </Phone>

      <div className="absolute bottom-[14%] right-[8%] w-[27%] border border-[#2f362c] bg-[#0d100c]/90 p-2.5 backdrop-blur">
        <p className="font-mono text-[6px] uppercase tracking-[0.12em] text-[#c8ff3d]">Auth + state</p>
        <p className="mt-1 font-display text-[8px] leading-snug text-[#dfe4da]">Supabase · OAuth · OTP · Zustand</p>
      </div>
    </Canvas>
  )
}

function SwarmCity() {
  return (
    <Canvas label="SwarmCity / agent topology" code="GOOGLE ADK · FASTAPI">
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g stroke="#3d4737" strokeWidth="1" strokeDasharray="3 4">
          <path d="M200 148 L108 88" />
          <path d="M200 148 L292 84" />
          <path d="M200 148 L318 178" />
          <path d="M200 148 L200 238" />
          <path d="M200 148 L82 196" />
        </g>
        <g stroke="#c8ff3d" strokeWidth="1" opacity="0.55">
          <path d="M108 88 L200 148 L292 84" fill="none" strokeDasharray="2 6" />
          <path d="M82 196 L200 148 L318 178" fill="none" strokeDasharray="2 6" />
        </g>
        <g fill="#c8ff3d">
          <circle cx="108" cy="88" r="2" />
          <circle cx="292" cy="84" r="2" />
          <circle cx="318" cy="178" r="2" />
          <circle cx="200" cy="238" r="2" />
          <circle cx="82" cy="196" r="2" />
        </g>
        <rect x="152" y="124" width="96" height="48" rx="2" fill="#12160f" stroke="#c8ff3d" strokeWidth="1" />
        <text x="200" y="143" textAnchor="middle" fill="#c8ff3d" fontFamily="DM Mono, monospace" fontSize="7" letterSpacing="1">
          ORCHESTRATOR
        </text>
        <text x="200" y="157" textAnchor="middle" fill="#8b9485" fontFamily="DM Mono, monospace" fontSize="5.5">
          plan · route · handoff
        </text>
        {[
          { x: 108, y: 88, title: 'MOBILITY', detail: 'routes · transit' },
          { x: 292, y: 84, title: 'ENERGY', detail: 'grid · demand' },
          { x: 318, y: 178, title: 'SAFETY', detail: 'incidents' },
          { x: 200, y: 238, title: 'CITIZEN', detail: 'requests' },
          { x: 82, y: 196, title: 'ENVIRONMENT', detail: 'air · noise' },
        ].map((node) => (
          <g key={node.title}>
            <rect
              x={node.x - 34}
              y={node.y - 14}
              width="68"
              height="28"
              rx="2"
              fill="#0d100c"
              stroke="#394133"
              strokeWidth="1"
            />
            <text x={node.x} y={node.y - 3} textAnchor="middle" fill="#dfe4da" fontFamily="DM Mono, monospace" fontSize="5.5" letterSpacing="0.6">
              {node.title}
            </text>
            <text x={node.x} y={node.y + 7} textAnchor="middle" fill="#6f7869" fontFamily="DM Mono, monospace" fontSize="4.5">
              {node.detail}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-[9%] left-[6%] right-[6%] border border-[#2c332a] bg-[#0b0e0b]/95 px-2.5 py-2 font-mono text-[6px] leading-relaxed text-[#7d8777]">
        <div className="flex justify-between border-b border-[#222821] pb-1">
          <span className="text-[#c8ff3d]">trace / simulation.run</span>
          <span>langfuse</span>
        </div>
        <div className="mt-1 flex justify-between">
          <span>citizen.request → mobility.agent</span>
          <span className="text-[#aeb7a8]">handoff 01</span>
        </div>
        <div className="flex justify-between">
          <span>mobility.agent → tool.transit_api</span>
          <span className="text-[#aeb7a8]">tool call</span>
        </div>
      </div>
    </Canvas>
  )
}

function FinVault() {
  return (
    <Canvas label="FinVault / service boundaries" code=".NET · RABBITMQ · ANGULAR">
      <div className="absolute inset-x-[7%] top-[13%]">
        <div className="flex items-center justify-between border border-[#3a4236] bg-[#12160f] px-3 py-2">
          <div>
            <p className="font-mono text-[5.5px] uppercase tracking-[0.12em] text-[#c8ff3d]">Client</p>
            <p className="font-display text-[9px] text-[#eef0e9]">Angular workspace</p>
          </div>
          <div className="flex gap-1">
            {['accounts', 'transactions', 'insights'].map((item) => (
              <span key={item} className="border border-[#323a2e] px-1.5 py-0.5 font-mono text-[4.5px] text-[#879080]">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="mx-auto h-5 w-px bg-[#3b4437]" />
        <div className="mx-auto w-[46%] border border-[#c8ff3d]/40 bg-[#151a12] px-2 py-1.5 text-center">
          <p className="font-mono text-[5.5px] uppercase tracking-[0.12em] text-[#c8ff3d]">API boundary</p>
          <p className="font-display text-[7.5px] text-[#dfe4da]">REST · auth · validation</p>
        </div>
        <div className="mx-auto h-4 w-px bg-[#3b4437]" />
        <div className="grid grid-cols-3 gap-2">
          {[
            ['IDENTITY', 'users · sessions'],
            ['LEDGER', 'accounts · records'],
            ['PAYMENTS', 'workflows · events'],
          ].map(([title, detail]) => (
            <div key={title} className="border border-[#333b30] bg-[#101410] px-2 py-2">
              <p className="font-mono text-[5px] uppercase tracking-[0.1em] text-[#8b9485]">{title}</p>
              <p className="mt-0.5 font-display text-[6.5px] leading-tight text-[#dfe4da]">{detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="h-px flex-1 bg-[#c8ff3d]/30" />
          <span className="border border-[#c8ff3d]/30 px-2 py-0.5 font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#c8ff3d]">
            RabbitMQ / async events
          </span>
          <div className="h-px flex-1 bg-[#c8ff3d]/30" />
        </div>
        <div className="mt-2 grid grid-cols-[1fr_1.2fr] gap-2">
          <div className="border border-[#333b30] bg-[#101410] p-2">
            <p className="font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#8b9485]">Persistence</p>
            <p className="font-display text-[6.5px] text-[#dfe4da]">SQL Server</p>
          </div>
          <div className="border border-[#333b30] bg-[#101410] p-2">
            <p className="font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#8b9485]">Intelligence layer</p>
            <p className="font-display text-[6.5px] text-[#dfe4da]">RAG assistant · retrieval + LLM</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[7%] right-[6%] border border-[#2c332a] bg-[#0b0e0b] px-2 py-1 font-mono text-[5px] text-[#7d8777]">
        Docker Compose · local topology
      </div>
    </Canvas>
  )
}

function MediAssist() {
  return (
    <Canvas label="MediAssist / supervised tools" code="LANGGRAPH · GROQ · OLLAMA">
      <div className="absolute inset-x-[7%] top-[14%] grid grid-cols-[1.15fr_0.85fr] gap-3">
        <div className="border border-[#333b30] bg-[#101410] p-2.5">
          <div className="flex items-center justify-between border-b border-[#262d24] pb-1.5">
            <span className="font-display text-[7.5px] text-[#eef0e9]">MediAssist</span>
            <span className="font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#c8ff3d]">information only</span>
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="ml-auto max-w-[82%] rounded-sm bg-[#1d241a] px-2 py-1 font-mono text-[5px] leading-relaxed text-[#c8d0c3]">
              Summarise this discharge summary and highlight follow-up questions.
            </div>
            <div className="max-w-[88%] rounded-sm border border-[#2e362b] px-2 py-1 font-mono text-[5px] leading-relaxed text-[#8b9485]">
              I can extract the report, organise findings, and suggest questions for a clinician. I do not diagnose.
            </div>
            <div className="ml-auto max-w-[82%] rounded-sm bg-[#1d241a] px-2 py-1 font-mono text-[5px] text-[#c8d0c3]">
              /report_summary upload: discharge.pdf
            </div>
            <div className="flex gap-1">
              {['PDF tool', 'memory', 'doctor tool'].map((item) => (
                <span key={item} className="border border-[#31392d] px-1 py-0.5 font-mono text-[4px] text-[#798371]">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 border-t border-[#262d24] pt-1.5">
            <div className="h-3 flex-1 border border-[#2c3429] bg-[#0b0e0b] px-1 font-mono text-[4px] leading-[11px] text-[#5f6958]">
              Ask about a report…
            </div>
            <span className="flex h-3 w-3 items-center justify-center bg-[#c8ff3d] font-mono text-[6px] text-[#0a0b0a]">
              ↑
            </span>
          </div>
        </div>
        <div className="space-y-1.5">
          {[
            ['SUPERVISOR', 'routes intent'],
            ['DOCTOR TOOL', 'lookup'],
            ['APPOINTMENT', 'workflow'],
            ['REPORT TOOL', 'PyPDF'],
            ['SYMPTOM INFO', 'not diagnosis'],
          ].map(([title, detail], i) => (
            <div
              key={title}
              className={`relative border px-2 py-1.5 ${
                i === 0 ? 'border-[#c8ff3d]/40 bg-[#151a12]' : 'border-[#333b30] bg-[#101410]'
              }`}
            >
              <p className="font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#c8ff3d]">{title}</p>
              <p className="font-display text-[6px] text-[#dfe4da]">{detail}</p>
              {i < 4 && <span className="absolute -bottom-1.5 left-1/2 h-1.5 w-px bg-[#3b4437]" />}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[8%] left-[7%] right-[7%] border-t border-[#2c332a] pt-1.5 font-mono text-[5px] uppercase tracking-[0.1em] text-[#6f7869]">
        Conversational memory · document processing · supervisor orchestration
      </div>
    </Canvas>
  )
}

function NewsIntel() {
  return (
    <Canvas label="NewsIntel / text pipeline" code="TF-IDF · LINEAR SVM">
      <div className="absolute inset-x-[7%] top-[15%] grid grid-cols-[1.25fr_0.75fr] gap-3">
        <div className="border border-[#333b30] bg-[#101410] p-2.5">
          <div className="flex items-center justify-between border-b border-[#262d24] pb-1.5">
            <span className="font-mono text-[5px] uppercase tracking-[0.12em] text-[#7d8777]">article / input</span>
            <span className="font-mono text-[4.5px] text-[#c8ff3d]">BBC corpus</span>
          </div>
          <p className="mt-2 font-display text-[8px] leading-snug text-[#eef0e9]">
            Markets rally as <span className="bg-[#c8ff3d]/20 px-0.5 text-[#c8ff3d]">technology</span> firms report
            stronger <span className="bg-[#c8ff3d]/20 px-0.5 text-[#c8ff3d]">quarterly earnings</span>
          </p>
          <div className="mt-2 space-y-1 font-mono text-[4.5px] leading-relaxed text-[#6f7869]">
            <p>preprocess → tokenise → remove stopwords → stem</p>
            <p>vectorise → tf-idf weighted terms → feature matrix</p>
            <p>classify → support vector machine → label</p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {['tokenise', 'tf-idf', 'svm', 'inference'].map((item) => (
              <span key={item} className="border border-[#31392d] px-1 py-0.5 font-mono text-[4px] text-[#798371]">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="border border-[#333b30] bg-[#101410] p-2.5">
          <p className="font-mono text-[5px] uppercase tracking-[0.12em] text-[#7d8777]">Predicted label</p>
          <p className="mt-1 font-display text-[13px] leading-none text-[#c8ff3d]">Business</p>
          <div className="mt-3 space-y-2">
            {[
              ['Business', '82%'],
              ['Technology', '11%'],
              ['Sport', '4%'],
              ['Politics', '3%'],
            ].map(([label, width], i) => (
              <div key={label}>
                <div className="flex justify-between font-mono text-[4.5px] text-[#7d8777]">
                  <span>{label}</span>
                  <span>{i === 0 ? 'top' : ''}</span>
                </div>
                <div className="mt-0.5 h-1 w-full bg-[#242b21]">
                  <div className={i === 0 ? 'h-full bg-[#c8ff3d]' : 'h-full bg-[#4a5544]'} style={{ width }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 border-t border-[#262d24] pt-1.5 font-mono text-[4px] leading-relaxed text-[#5f6958]">
            Confidence shown for interface illustration only; scores vary by model run.
          </p>
        </div>
      </div>
      <div className="absolute bottom-[8%] left-[7%] right-[7%] flex items-center justify-between border-t border-[#2c332a] pt-1.5 font-mono text-[5px] text-[#6f7869]">
        <span>Streamlit inference surface</span>
        <span className="text-[#c8ff3d]">preprocess → features → model</span>
      </div>
    </Canvas>
  )
}

function TripMate() {
  return (
    <Canvas label="TripMate / collaborative planning" code="POSTGRESQL · GROQ">
      <div className="absolute inset-x-[7%] top-[14%] grid grid-cols-[0.95fr_1.05fr] gap-3">
        <div className="border border-[#333b30] bg-[#101410] p-2.5">
          <div className="flex items-center justify-between border-b border-[#262d24] pb-1.5">
            <span className="font-display text-[7.5px] text-[#eef0e9]">TripMate</span>
            <span className="font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#c8ff3d]">shared plan</span>
          </div>
          <div className="mt-2 space-y-1.5">
            {[
              ['Day 1', 'Arrive · old town · dinner'],
              ['Day 2', 'Museum · harbour walk'],
              ['Day 3', 'Day trip · flexible'],
            ].map(([day, item], i) => (
              <div key={day} className="flex gap-2">
                <span className={`font-mono text-[4.5px] ${i === 0 ? 'text-[#c8ff3d]' : 'text-[#6f7869]'}`}>{day}</span>
                <span className="border-l border-[#30382c] pl-2 font-mono text-[4.5px] text-[#9aa394]">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-2.5 border border-[#2d3429] bg-[#0b0e0b] p-1.5">
            <p className="font-mono text-[4.5px] leading-relaxed text-[#7d8777]">
              <span className="text-[#c8ff3d]">agent:</span> Keep day 3 flexible and reduce transit time.
            </p>
          </div>
          <div className="mt-1.5 flex gap-1">
            {['budget', 'weather', 'food'].map((item) => (
              <span key={item} className="border border-[#31392d] px-1 py-0.5 font-mono text-[4px] text-[#798371]">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden border border-[#333b30] bg-[#0d110c] p-2">
          <svg viewBox="0 0 180 150" className="h-full w-full" aria-hidden="true">
            <g stroke="#2f382b" strokeWidth="0.6" opacity="0.8">
              <path d="M0 30h180M0 70h180M0 110h180M30 0v150M75 0v150M120 0v150M160 0v150" />
            </g>
            <path d="M22 118 C55 90, 52 54, 88 48 S132 74, 150 30" fill="none" stroke="#c8ff3d" strokeWidth="1.2" strokeDasharray="3 4" />
            <g fill="#c8ff3d">
              <circle cx="22" cy="118" r="2.5" />
              <circle cx="88" cy="48" r="2.5" />
              <circle cx="150" cy="30" r="2.5" />
            </g>
            <g fill="#0d110c" stroke="#6f7a68" strokeWidth="0.8">
              <circle cx="56" cy="82" r="2" />
              <circle cx="118" cy="58" r="2" />
              <circle cx="135" cy="92" r="2" />
            </g>
            <text x="22" y="130" fill="#7d8777" fontFamily="DM Mono, monospace" fontSize="4.5">start</text>
            <text x="88" y="40" fill="#c8ff3d" fontFamily="DM Mono, monospace" fontSize="4.5">stay</text>
            <text x="150" y="22" fill="#7d8777" fontFamily="DM Mono, monospace" fontSize="4.5">day trip</text>
          </svg>
          <div className="absolute bottom-2 left-2 right-2 border border-[#2c332a] bg-[#0b0e0b]/90 px-1.5 py-1 font-mono text-[4.5px] text-[#7d8777]">
            shared state · PostgreSQL · AI suggestions
          </div>
        </div>
      </div>
      <div className="absolute bottom-[8%] left-[7%] right-[7%] border-t border-[#2c332a] pt-1.5 font-mono text-[5px] uppercase tracking-[0.1em] text-[#6f7869]">
        Collaborative itinerary · backend + AI integration · team project
      </div>
    </Canvas>
  )
}

function TrainingPulse() {
  return (
    <Canvas label="Training Pulse / learning analytics" code="GEMINI ENTERPRISE · GCP">
      <div className="absolute inset-x-[6%] top-[14%] border border-[#333b30] bg-[#101410] p-2.5">
        <div className="flex items-center justify-between border-b border-[#262d24] pb-1.5">
          <span className="font-display text-[8px] text-[#eef0e9]">Training Pulse</span>
          <span className="font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#c8ff3d]">batch intelligence</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            ['Report aggregation', 'Drive · GCS'],
            ['Batch progress', 'completion signals'],
            ['Next batch design', 'planning inputs'],
          ].map(([title, detail]) => (
            <div key={title} className="border border-[#2d3529] bg-[#0c100c] p-1.5">
              <p className="font-mono text-[4.5px] uppercase tracking-[0.08em] text-[#7d8777]">{title}</p>
              <p className="mt-1 font-display text-[5.5px] leading-tight text-[#dfe4da]">{detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 flex h-24 items-end gap-1.5 border border-[#2d3529] bg-[#0c100c] p-2">
          {[28, 44, 36, 62, 51, 74, 58, 82, 68, 90, 72, 86].map((height, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={`w-full ${i % 3 === 0 ? 'bg-[#c8ff3d]' : 'bg-[#3a4534]'}`}
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[4px] text-[#5f6958]">
          <span>signal</span>
          <span>illustrative view · no production metrics</span>
          <span>time</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {['Gemini Enterprise', 'Cloud Storage', 'Drive', 'Gmail', 'Chat', 'GitHub connector'].map((item) => (
            <span key={item} className="border border-[#31392d] px-1 py-0.5 font-mono text-[4px] text-[#798371]">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[8%] left-[6%] right-[6%] border-t border-[#2c332a] pt-1.5 font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#6f7869]">
        Enterprise workflows · approved information only
      </div>
    </Canvas>
  )
}

function SecureOps() {
  return (
    <Canvas label="SecureOps / capstone" code="AI SECURITY ASSISTANT">
      <div className="absolute inset-x-[7%] top-[14%] grid grid-cols-[1.15fr_0.85fr] gap-3">
        <div className="border border-[#333b30] bg-[#0b0e0b] p-2">
          <div className="flex items-center gap-1 border-b border-[#262d24] pb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5c6656]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5c6656]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff3d]" />
            <span className="ml-2 font-mono text-[4.5px] text-[#6f7869]">secureops / analysis.log</span>
          </div>
          <div className="mt-2 space-y-1 font-mono text-[4.5px] leading-relaxed">
            <p className="text-[#6f7869]">$ scan --target auth-service</p>
            <p className="text-[#9aa394]">→ collecting signals…</p>
            <p className="text-[#9aa394]">→ correlating access patterns</p>
            <p className="text-[#c8ff3d]">✓ summary ready for analyst review</p>
            <p className="text-[#6f7869]">$ explain --finding 03</p>
            <p className="text-[#9aa394]">→ context, severity, suggested next step</p>
            <p className="text-[#6f7869]">$ _</p>
          </div>
          <div className="mt-2 border border-[#2d3529] bg-[#101410] p-1.5">
            <p className="font-mono text-[4px] uppercase tracking-[0.1em] text-[#7d8777]">Assistant posture</p>
            <p className="mt-0.5 font-display text-[5.5px] text-[#dfe4da]">Triage support · human decision required</p>
          </div>
        </div>
        <div className="space-y-1.5">
          {[
            ['SIGNAL', 'unusual access'],
            ['CONTEXT', 'identity + time'],
            ['SUMMARY', 'plain language'],
            ['ACTION', 'analyst review'],
          ].map(([title, detail], i) => (
            <div key={title} className={`border px-2 py-1.5 ${i === 3 ? 'border-[#c8ff3d]/40' : 'border-[#333b30]'}`}>
              <p className="font-mono text-[4px] uppercase tracking-[0.1em] text-[#7d8777]">{title}</p>
              <p className="font-display text-[5.5px] text-[#dfe4da]">{detail}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[8%] left-[7%] right-[7%] border-t border-[#2c332a] pt-1.5 font-mono text-[4.5px] uppercase tracking-[0.1em] text-[#6f7869]">
        Capstone · implementation detail pending repository verification
      </div>
    </Canvas>
  )
}

function QrMenu() {
  return (
    <Canvas label="Restaurant menu / static prototype" code="REACT · VITE · TAILWIND">
      <Phone className="left-[37%] top-[11%] h-[104%] w-[33%] rotate-[2deg]">
        <div className="px-3 py-2">
          <p className="font-mono text-[4.5px] uppercase tracking-[0.14em] text-[#778071]">Menu · prototype</p>
          <p className="font-display text-[12px] leading-tight text-[#eef0e9]">The Restaurant</p>
          <p className="mt-0.5 font-mono text-[4.5px] text-[#6f7869]">114 dishes · 11 categories</p>
          <div className="mt-2 flex items-center gap-1.5 border border-[#2d332b] bg-[#171b16] px-2 py-1">
            <span className="font-mono text-[6px] text-[#6f7869]">⌕</span>
            <span className="font-mono text-[4.5px] text-[#6f7869]">Search the menu</span>
          </div>
          <div className="mt-2 flex gap-1 overflow-hidden">
            {['All', 'Starters', 'Mains', 'Breads', 'Drinks'].map((item, i) => (
              <span
                key={item}
                className={`border px-1 py-0.5 font-mono text-[3.5px] ${
                  i === 0 ? 'border-[#c8ff3d] text-[#c8ff3d]' : 'border-[#333a31] text-[#899283]'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-2 space-y-1.5">
            {[
              ['Paneer tikka', '₹240', 'popular'],
              ['Dal makhani', '₹210', ''],
              ['Butter chicken', '₹320', 'popular'],
              ['Garlic naan', '₹60', ''],
            ].map(([name, price, badge]) => (
              <div key={name} className="flex items-center gap-1.5 border border-[#2b3129] bg-[#141814] p-1">
                <div className="h-7 w-7 shrink-0 border border-[#30382c] bg-[#20271d] font-mono text-[7px] leading-7 text-center text-[#5d6857]">
                  ⌂
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <p className="font-display text-[5.5px] leading-tight text-[#dfe4da]">{name}</p>
                    {badge && <span className="border border-[#c8ff3d]/30 px-0.5 font-mono text-[3px] text-[#c8ff3d]">POP</span>}
                  </div>
                  <p className="font-mono text-[4.5px] text-[#c8ff3d]">{price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-[#262d24] pt-1.5">
            <span className="font-mono text-[4.5px] text-[#6f7869]">Call venue</span>
            <span className="border border-[#c8ff3d]/40 px-1.5 py-1 font-mono text-[4px] text-[#c8ff3d]">tel: link</span>
          </div>
        </div>
      </Phone>
      <div className="absolute left-[7%] top-[27%] w-[25%] border border-[#2f362c] bg-[#0d100c]/95 p-2">
        <p className="font-mono text-[5px] uppercase tracking-[0.12em] text-[#c8ff3d]">Catalogue</p>
        <p className="mt-1 font-display text-[15px] leading-none text-[#eef0e9]">114</p>
        <p className="font-mono text-[4.5px] text-[#6f7869]">dishes · 11 categories</p>
        <div className="mt-2 space-y-1">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-1 bg-[#2b3328]">
              <div className="h-full bg-[#c8ff3d]/60" style={{ width: `${82 - i * 9}%` }} />
            </div>
          ))}
        </div>
        <p className="mt-2 font-mono text-[4px] leading-relaxed text-[#5f6958]">search · filters · static data</p>
      </div>
      <div className="absolute bottom-[10%] left-[7%] border border-[#2f362c] bg-[#0d100c]/95 px-2 py-1.5 font-mono text-[4.5px] leading-relaxed text-[#7d8777]">
        <p className="text-[#c8ff3d]">React 19 · Vite · Tailwind 4</p>
        <p>no backend · Cloudinary imagery</p>
      </div>
      <div className="absolute right-[7%] top-[35%] w-[22%] border border-[#2f362c] bg-[#0d100c]/95 p-2">
        <p className="font-mono text-[5px] uppercase tracking-[0.12em] text-[#7d8777]">Scope note</p>
        <p className="mt-1 font-display text-[5.5px] leading-relaxed text-[#dfe4da]">
          WhatsApp ordering and pincode coverage are not in the inspected source.
        </p>
      </div>
    </Canvas>
  )
}

export default function ProjectVisual({ variant }: { variant: VisualVariant }) {
  switch (variant) {
    case 'zynkly':
      return <Zynkly />
    case 'swarmcity':
      return <SwarmCity />
    case 'finvault':
      return <FinVault />
    case 'mediassist':
      return <MediAssist />
    case 'newsintel':
      return <NewsIntel />
    case 'tripmate':
      return <TripMate />
    case 'trainingpulse':
      return <TrainingPulse />
    case 'secureops':
      return <SecureOps />
    case 'qrmenu':
      return <QrMenu />
  }
}

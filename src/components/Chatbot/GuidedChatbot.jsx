import { useEffect, useRef, useState } from 'react'

const WHATSAPP_NUMBER = '917200700907'

// Project facts supplied by HOPE CONSTRUCTION. Unassigned plot sizes remain separate.
const plots = [
  { id: 'golden-heaven-plot', name: 'Golden Heaven Plot', area: 1188, location: 'Chengalpattu' },
  { id: 'sameera-garden-1492', name: 'Sameera Garden', area: 1492, location: 'Chengalpattu' },
  { id: 'sameera-garden-1670', name: 'Sameera Garden', area: 1670, location: 'Chengalpattu' },
  { id: 'crown-city', name: 'Crown City', area: 1750, location: 'Chengalpattu' },
]
const houses = [
  { id: 'the-velora', name: 'The Velora', bhk: 2, description: 'Premium duplex villas · North-facing', area: '800 sq. ft. plot', builtUp: '1,050 sq. ft. built-up', availability: '3 houses advertised as available', location: 'Chengalpattu' },
  { id: 'golden-heaven-house', name: 'Golden Heaven House', bhk: 2, description: 'Semi-furnished villa', area: '1,134 sq. ft. land', builtUp: '1,050 sq. ft. built-up', location: 'Chengalpattu' },
]
const otherPlotSizes = [988, 1453, 2300, 3200]
const initialData = { category: '', bhk: '', budgetPreference: '', selectedProject: '', selectedPlotSize: '', name: '', phone: '', email: '' }

function makeMessage(role, text, extra = {}) { return { id: `${Date.now()}-${Math.random()}`, role, text, ...extra } }

export default function GuidedChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([makeMessage('bot', "Welcome to HOPE CONSTRUCTION! Let's help you find a property that matches your needs."), makeMessage('bot', 'What are you looking for?', { options: ['Plot Only', 'House Only', 'Plot + House'] })])
  const [data, setData] = useState(initialData)
  const [step, setStep] = useState('category')
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', phone: '+91 ', email: '' })
  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => { if (open && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight }, [messages, open])

  const add = (text, role = 'bot', extra) => setMessages((items) => [...items, makeMessage(role, text, extra)])
  const update = (patch) => setData((current) => ({ ...current, ...patch }))
  const selectProject = (project, plot = null) => {
    const title = plot ? `${project.name} · ${plot.area.toLocaleString('en-IN')} sq. ft.` : project.name
    const patch = { selectedProject: project.name, selectedPlotSize: plot ? `${plot.area} sq. ft.` : '' }
    update(patch)
    add(title, 'user')
    add('Great choice. Please share your contact details and our team can help with the next steps.')
    setStep('contact')
  }
  const showContact = (text = 'I can register that requirement for our sales team. Please share your contact details.') => {
    add(text)
    setStep('contact')
  }

  const choose = (choice) => {
    setError('')
    add(choice, 'user')
    if (step === 'category') {
      const category = choice === 'Plot Only' ? 'Plot Only' : choice === 'House Only' ? 'House Only' : 'Plot + House'
      update({ ...initialData, category })
      if (category === 'Plot Only') {
        add('Here are the named plot options currently listed. Choose a plot to ask our team for details.', 'bot', { projects: plots, otherSizes: otherPlotSizes })
        setStep('plot')
      } else {
        add('What type of home are you looking for?', 'bot', { options: ['1 BHK', '2 BHK', '3 BHK'] })
        setStep('bhk')
      }
      return
    }
    if (step === 'bhk') {
      const bhk = Number.parseInt(choice, 10)
      update({ bhk })
      add('What is your preferred budget? House prices are not listed, so you can enter any budget preference for our sales team.', 'bot', { textEntry: true, placeholder: 'e.g. ₹50 lakh or flexible' })
      setStep('budget')
      return
    }
    if (step === 'house') {
      selectProject(houses.find((item) => item.id === choice))
      return
    }
  }

  const submitText = (event) => {
    event.preventDefault()
    const value = inputRef.current?.value.trim()
    if (!value) return
    add(value, 'user')
    if (step === 'budget') {
      update({ budgetPreference: value })
      if (data.category === 'Plot + House') {
        showContact('No dedicated plot + house package is currently confirmed. I can register your preferred requirements so the team can assist.')
      } else if (data.bhk === 2) {
        add('These are the documented 2 BHK homes. Choose a home to enquire with our team.', 'bot', { projects: houses })
        setStep('house')
      } else {
        showContact(`No ${data.bhk} BHK configuration is currently listed. I can register your requirement for the sales team.`)
      }
    }
    inputRef.current.value = ''
  }

  const goBack = () => {
    setError('')
    if (step === 'plot' || step === 'bhk') {
      setMessages((items) => items.slice(0, 2)); setStep('category'); return
    }
    if (step === 'budget') {
      setMessages((items) => [...items.slice(0, 3), makeMessage('bot', 'What type of home are you looking for?', { options: ['1 BHK', '2 BHK', '3 BHK'] })])
      setStep('bhk'); return
    }
    if (step === 'house') {
      setMessages((items) => [...items.slice(0, 5), makeMessage('bot', 'What is your preferred budget? House prices are not listed, so you can enter any budget preference for our sales team.', { textEntry: true, placeholder: 'e.g. ₹50 lakh or flexible' })])
      setStep('budget'); return
    }
    if (step === 'contact') {
      if (data.category === 'Plot Only') {
        const cards = makeMessage('bot', 'Here are the named plot options currently listed. Choose a plot to ask our team for details.', { projects: plots, otherSizes: otherPlotSizes })
        setMessages((items) => [...items.slice(0, 3), cards]); setStep('plot')
      } else if (data.category === 'House Only' && data.bhk === 2) {
        const cards = makeMessage('bot', 'These are the documented 2 BHK homes. Choose a home to enquire with our team.', { projects: houses })
        setMessages((items) => [...items.slice(0, 7), cards]); setStep('house')
      } else {
        setMessages((items) => [...items.slice(0, -1), makeMessage('bot', 'What is your preferred budget? House prices are not listed, so you can enter any budget preference for our sales team.', { textEntry: true, placeholder: 'e.g. ₹50 lakh or flexible' })])
        setStep('budget')
      }
    }
  }
  const restart = () => {
    setData(initialData); setForm({ name: '', phone: '+91 ', email: '' }); setError(''); setStep('category')
    setMessages([makeMessage('bot', "Welcome to HOPE CONSTRUCTION! Let's help you find a property that matches your needs."), makeMessage('bot', 'What are you looking for?', { options: ['Plot Only', 'House Only', 'Plot + House'] })])
  }

  const submitLead = (event) => {
    event.preventDefault()
    const digits = form.phone.replace(/\D/g, '')
    if (!form.name.trim() || digits.length < 10 || digits.length > 13 || (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))) {
      setError('Enter your name, a valid mobile number, and a valid email if provided.')
      return
    }
    setError('')
    const details = [
      'Hello HOPE CONSTRUCTION, I would like to enquire about a property.',
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      `Category: ${data.category || 'Property enquiry'}`,
      data.bhk ? `Preferred BHK: ${data.bhk} BHK` : '',
      data.budgetPreference ? `Budget preference: ${data.budgetPreference}` : '',
      data.selectedProject ? `Selected project: ${data.selectedProject}` : '',
      data.selectedPlotSize ? `Plot size: ${data.selectedPlotSize}` : '',
    ].filter(Boolean).join('\n')
    window.location.assign(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`)
  }

  return <div className="fixed bottom-5 right-4 z-[1000] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
    <section inert={!open} className={`hope-chat-window ${open ? 'hope-chat-open' : 'hope-chat-closed'}`} aria-label="HOPE CONSTRUCTION property assistant" aria-hidden={!open}>
      <header className="flex shrink-0 items-center justify-between bg-[#111] px-4 py-4 text-white sm:px-5">
        <div className="flex items-center gap-3"><img src="/logo.webp" alt="" className="h-10 w-10 rounded-full bg-white object-contain p-1" /><div><p className="font-heading text-sm font-bold tracking-wide">HOPE CONSTRUCTION</p><p className="mt-0.5 text-[11px] text-white/70">Hope Is Our Scope · Property assistant</p></div></div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-full p-2 text-xl leading-none text-white/80 hover:bg-white/10">×</button>
      </header>
      <main ref={scrollRef} className="hope-chat-scroll min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#f2f2f2] px-3 py-4 sm:px-4" aria-live="polite">
        {messages.map((message) => <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          <div className={`max-w-[94%] rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed shadow-sm ${message.role === 'user' ? 'rounded-br-sm bg-[#171717] text-white' : 'rounded-bl-sm border border-[#e7c555] border-l-[3px] bg-white text-[#292929]'}`}>
            <p className="whitespace-pre-line">{message.text}</p>
            {message.options && <div className="mt-3 grid gap-2">{message.options.map((option) => <button key={option} disabled={message !== messages[messages.length - 1]} type="button" onClick={() => choose(option)} className="hope-choice-button rounded-lg border border-[#e4bd32] bg-white px-3 py-2.5 text-left font-semibold text-[#171717] transition hover:bg-[#fff7d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d7b34b] disabled:cursor-default">{option}<span className="float-right text-[#a77d00]">›</span></button>)}</div>}
            {message.projects && <div className="mt-3 space-y-3">{message.projects.map((project) => {
              const isPlot = typeof project.area === 'number'
              const areaLabel = isPlot ? `${project.area.toLocaleString('en-IN')} sq. ft.` : project.area
              return <article key={project.id} className="overflow-hidden rounded-xl border border-[#e6e0ce] bg-white text-[#333] shadow-sm">
                <div className="flex items-center justify-between gap-2 border-b border-[#f0e8ce] bg-gradient-to-r from-[#fff9e6] via-white to-[#fff1bd] px-3 py-2"><span className="font-heading text-sm font-bold text-[#171717]">{project.name}</span><span className="shrink-0 rounded-full bg-[#171717] px-2.5 py-1 text-[10px] font-semibold text-[#ffcf36]">{project.location}</span></div>
                <div className="p-3">
                  {isPlot ? <><p className="mt-1 text-xs">Plot area <strong>{areaLabel}</strong></p><button disabled={step !== 'plot'} type="button" onClick={() => selectProject(project, project)} className="hope-gold-button mt-3 w-full rounded-lg px-3 py-2 text-xs font-bold text-[#10243d] disabled:opacity-60">Enquire about this plot <span aria-hidden="true">›</span></button></> : <><p className="mt-1 text-xs">{project.description}</p><p className="mt-1 text-xs">{project.area} · {project.builtUp}</p>{project.availability && <p className="mt-1 text-xs">{project.availability}</p>}<p className="mt-1 text-xs font-medium text-slate-500">2 BHK</p><button disabled={step !== 'house'} type="button" onClick={() => selectProject(project)} className="hope-gold-button mt-3 w-full rounded-lg px-3 py-2 text-xs font-bold text-[#10243d] disabled:opacity-60">Enquire about this home <span aria-hidden="true">›</span></button></>}
              </div></article>
            })}{message.otherSizes && <div className="rounded-lg border border-[#eadba9] bg-[#fff9e8] p-3 text-xs"><strong className="text-[#171717]">Other advertised plot sizes</strong><p className="mt-1 text-slate-700">{message.otherSizes.map((size) => `${size.toLocaleString('en-IN')} sq. ft.`).join(' · ')}</p><p className="mt-1 text-[10px] text-slate-600">Projects for these sizes are not specified.</p><button type="button" onClick={() => { update({ selectedProject: 'Unassigned advertised plot size' }); add('Unassigned advertised plot size enquiry', 'user'); showContact() }} className="mt-2 font-semibold text-[#171717] underline decoration-[#d7b34b] underline-offset-2">Ask about these sizes</button></div>}</div>}
            {message.textEntry && <form onSubmit={submitText} className="mt-3 flex gap-2"><input ref={inputRef} aria-label="Budget preference" placeholder={message.placeholder} className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#d7b34b]" /><button className="rounded-lg bg-[#10243d] px-3 text-xs font-bold text-white">Continue</button></form>}
          </div>
        </div>)}
        {step === 'contact' && <form onSubmit={submitLead} className="ml-0 mr-auto w-[96%] max-w-[330px] space-y-2 rounded-2xl rounded-bl-sm border border-slate-100 bg-white p-3.5 shadow-sm">
          <p className="mb-2 text-xs font-bold text-[#10243d]">Your contact details</p>
          <label className="block text-[11px] font-medium text-slate-600">Name *<input required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#d7b34b]" /></label>
          <label className="block text-[11px] font-medium text-slate-600">Mobile number *<input required type="tel" maxLength={18} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#d7b34b]" /></label>
          <label className="block text-[11px] font-medium text-slate-600">Email (optional)<input type="email" maxLength={150} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#d7b34b]" /></label>
          {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
          <button className="hope-gold-button w-full rounded-lg px-3 py-2.5 text-xs font-bold text-[#171717]">Continue to WhatsApp</button>
        </form>}
        {step !== 'category' && step !== 'done' && <div className="flex gap-2 pl-1"><button onClick={goBack} type="button" className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 hover:border-[#d7b34b]">‹ Back</button><button onClick={restart} type="button" className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 hover:border-[#d7b34b]">Main menu</button></div>}
      </main>
      <footer className="flex shrink-0 items-center justify-between border-t border-[#343434] bg-[#171717] px-4 py-2.5 text-[10px] text-white/65"><span>Chengalpattu, Tamil Nadu</span><div className="flex gap-3"><button type="button" onClick={restart} className="font-semibold text-[#ffca28]">Restart</button><a href="tel:+917200700907" className="font-semibold text-[#ffca28]">Call us</a></div></footer>
    </section>
    <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close property assistant' : 'Open property assistant'} className="hope-chat-launcher flex items-center gap-2 rounded-full border border-white/20 px-4 py-3.5 text-xs font-bold tracking-wide text-white shadow-xl transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d7b34b]"><svg className="h-5 w-5 text-[#e3c15c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 11.5c0 4.14-4.03 7.5-9 7.5a10.4 10.4 0 0 0-4.25-.9L3 20l1.4-3.5A7 7 0 0 1 3 11.5C3 7.36 7.03 4 12 4s9 3.36 9 7.5Z" /></svg><span>{open ? 'Close assistant' : 'Find a property'}</span></button>
    <style>{`@keyframes hope-chat-enter{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes hope-chat-glow{0%,100%{box-shadow:0 8px 24px #11111124}50%{box-shadow:0 12px 32px #ffb70370}}@keyframes hope-bubble-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}.hope-chat-window{display:flex;flex-direction:column;width:min(410px,calc(100vw - 2rem));height:min(690px,calc(100dvh - 7rem));overflow:hidden;border:1px solid #d7d1bf;border-radius:20px;background:#fff;box-shadow:0 24px 70px #11111138;transform-origin:bottom right;transition:opacity .2s ease,transform .2s ease}.hope-chat-open{animation:hope-chat-enter .24s ease both}.hope-chat-closed{pointer-events:none;opacity:0;transform:translateY(10px) scale(.98)}.hope-chat-window header{background:linear-gradient(110deg,#111 0%,#252525 68%,#5a4711 100%);border-bottom:2px solid #ffb703}.hope-chat-scroll{scrollbar-width:thin;scrollbar-color:#c5b264 transparent}.hope-chat-scroll>div{animation:hope-bubble-in .24s ease both}.hope-choice-button{background:linear-gradient(105deg,#fff 0%,#fff 62%,#fff8df 100%);box-shadow:0 3px 10px #1111110c;transition:transform .18s ease,background .18s ease,box-shadow .18s ease}.hope-choice-button:hover:not(:disabled){transform:translateX(2px);box-shadow:0 5px 14px #ffb70335}.hope-gold-button{background:linear-gradient(110deg,#ffda66,#ffb703 48%,#e9a600);box-shadow:0 5px 16px #d7b34b38;transition:transform .18s ease,filter .18s ease,box-shadow .18s ease}.hope-gold-button:hover{transform:translateY(-1px);filter:saturate(1.12);box-shadow:0 8px 20px #d7b34b55}.hope-chat-launcher{animation:hope-chat-glow 3s ease-in-out infinite;background:linear-gradient(120deg,#111,#303030 58%,#8e6b0c)}@media(max-width:480px){.hope-chat-window{width:calc(100vw - 1.25rem);height:min(690px,calc(100dvh - 6rem));border-radius:16px}}@media(prefers-reduced-motion:reduce){.hope-chat-window,.hope-chat-scroll>div,.hope-gold-button,.hope-choice-button,.hope-chat-launcher{animation:none;transition:none}}`}</style>
  </div>
}

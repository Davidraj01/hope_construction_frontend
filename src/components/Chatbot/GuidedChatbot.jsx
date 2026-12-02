import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const fallbackQuestions = [
  { id: 'services', group: 'Services', question: 'What services do you provide?', answer: 'We offer these services:', details: ['Home building: houses, duplexes, and villas.', 'Plans and design: floor plans, 3D views, and approval drawings.', 'Turnkey building: work from the foundation to handover.', 'Structural work: foundations, concrete frames, roofs, and compound walls.', 'Renovation: homes, bathrooms, kitchens, and structural changes.', 'Property help: house and plot sales, advice, and site visits.', 'Interiors: floors, painting, ceilings, and modular kitchens.'], href: '/service', label: 'See all services' },
  { id: 'house-types', group: 'Services', question: 'What types of homes can you build?', answer: 'We build individual houses, 1 and 2 bedroom homes, duplexes, and villas.', href: '/service', label: 'Home building' },
  { id: 'planning', group: 'Services', question: 'Can you help plan my home?', answer: 'Yes. We offer floor plans, 3D home views, and building approval drawings.', href: '/service', label: 'Plans and design' },
  { id: 'turnkey', group: 'Services', question: 'What does turnkey building include?', answer: 'We can manage the build from the foundation to handover.', details: ['Civil work', 'Electrical work', 'Plumbing', 'Flooring', 'Painting'], href: '/service', label: 'Turnkey building' },
  { id: 'structural', group: 'Services', question: 'What structural work do you do?', answer: 'We build foundations, concrete frames, roof slabs, and compound walls.', href: '/service', label: 'Structural work' },
  { id: 'renovation', group: 'Services', question: 'Can you renovate my home?', answer: 'Yes. We work on home and bathroom renovations, kitchen updates, and structural changes.', href: '/service', label: 'Renovation work' },
  { id: 'interiors', group: 'Services', question: 'What interior work do you offer?', answer: 'We do flooring, painting, false ceilings, and modular kitchen installation.', href: '/service', label: 'Interior work' },
  { id: 'real-estate', group: 'Services', question: 'Can you help me find a plot or property?', answer: 'We offer help with house and plot sales, property advice, and site visits. Ask us about current availability.', href: '/service', label: 'Property services' },
  { id: 'commercial', group: 'Services', question: 'Do you build commercial properties?', answer: 'Please contact us with your project details. Our team can confirm if we can help.', href: '/contact', label: 'Ask about my project' },
  { id: 'customize', group: 'Services', question: 'Can I ask about a different project?', answer: 'Yes. Tell us what you want to build, where it is, and what work you need.', href: '/contact', label: 'Talk to our team' },
  { id: 'projects', group: 'Projects', question: 'Can I see your completed projects?', answer: 'Yes. Visit the Projects page to see our work.', href: '/project', label: 'View projects' },
  { id: 'experience', group: 'About Hope', question: 'How long have you been building?', answer: 'The website says Hope Construction has worked in Tamil Nadu since 2014.', href: '/about', label: 'About Hope Construction' },
  { id: 'approach', group: 'About Hope', question: 'How do you support customers?', answer: 'We provide project guidance and clear communication. Contact us to discuss what your project needs.', href: '/about', label: 'How we work' },
  { id: 'location', group: 'Getting Started', question: 'Where are you based?', answer: 'Our address is Sakthi Nagar, Thenur, Chengalpattu, Tamil Nadu, 603003.', href: '/contact', label: 'Contact us' },
  { id: 'quote', group: 'Getting Started', question: 'How do I ask for a quote?', answer: 'Send us your contact details and a short description of your project.', details: ['Your name, email, and phone number', 'Project location and type of work', 'Approximate size and preferred timeline, if known'], href: '/contact', label: 'Request a quote' },
  { id: 'timeline', group: 'Getting Started', question: 'How long will my project take?', answer: 'Timing depends on the project size, design, site, and chosen materials. Contact us to discuss your project.', href: '/contact', label: 'Ask about timing' },
  { id: 'cost', group: 'Getting Started', question: 'How much will my project cost?', answer: 'There is no fixed price on the website. The cost depends on your project and chosen finishes.', href: '/contact', label: 'Ask about cost' },
  { id: 'contact', group: 'Getting Started', question: 'How can I contact you?', answer: 'Call us, email us, or send a message through the Contact page.', details: ['+91 8012767276', '+91 7200700907', 'Hopeconstruction81@gmail.com'], href: '/contact', label: 'Contact Hope Construction' },
  { id: 'hours', group: 'Getting Started', question: 'When are you open?', answer: 'Monday to Saturday: 7 am to 8 pm. Sunday: 8 am to 6 pm.', href: '/contact', label: 'Contact us' },
  { id: 'blog', group: 'Website Help', question: 'Where can I find construction tips?', answer: 'Visit the Blog page for construction news and guides.', href: '/blog', label: 'Visit the blog' },
  { id: 'privacy', group: 'Website Help', question: 'Where can I read your privacy policy?', answer: 'The Privacy Policy page has information about privacy on this website.', href: '/privacy-policy', label: 'Read the privacy policy' },
  { id: 'terms', group: 'Website Help', question: 'Where can I read your terms?', answer: 'The Terms and Conditions page has the website terms.', href: '/terms-conditions', label: 'Read the terms' },
  { id: 'approval', group: 'Services', question: 'Can you help with building approval?', answer: 'Yes. We prepare building approval drawings and guide you through the process.', href: '/service', label: 'Plans and design' },
  { id: 'materials', group: 'Getting Started', question: 'Can I choose the materials?', answer: 'Yes. We can discuss material options to suit your design and budget.', href: '/contact', label: 'Discuss materials' },
  { id: 'service-area', group: 'Getting Started', question: 'Which areas do you serve?', answer: 'We serve Chengalpattu, Tambaram, Chennai, and nearby areas in Tamil Nadu.', href: '/contact', label: 'Check my location' },
  { id: 'site-visit', group: 'Getting Started', question: 'Can I arrange a site visit?', answer: 'Yes. Contact us with your location to arrange a visit.', href: '/contact', label: 'Arrange a site visit' },
]

const followUps = {
  services: ['house-types', 'planning', 'turnkey', 'renovation', 'interiors', 'real-estate'],
  'house-types': ['planning', 'turnkey'],
  planning: ['house-types', 'turnkey'],
  turnkey: ['structural', 'interiors'],
  structural: ['renovation', 'turnkey'],
  renovation: ['interiors', 'structural'],
  interiors: ['renovation', 'real-estate'],
  'real-estate': ['location', 'customize'],
  commercial: ['customize', 'quote'],
  customize: ['quote', 'timeline'],
  projects: ['experience', 'services'],
  experience: ['approach', 'projects'],
  approach: ['projects', 'contact'],
  location: ['quote', 'contact'],
  quote: ['cost', 'timeline', 'contact'],
  timeline: ['quote', 'cost'],
  cost: ['quote', 'timeline'],
  contact: ['hours', 'location'],
  hours: ['contact', 'location'],
  blog: ['privacy', 'terms'],
  privacy: ['terms', 'contact'],
  terms: ['privacy', 'contact'],
}

const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export default function GuidedChatbot() {
  const [open, setOpen] = useState(false)
  const [questions, setQuestions] = useState(fallbackQuestions)
  const [selected, setSelected] = useState(null)
  const answerRef = useRef(null)
  const questionById = Object.fromEntries(questions.map((item) => [item.id, item]))
  const groupedQuestions = questions.reduce((groups, item) => {
    const group = item.group || 'Explore the website'
    groups[group] = [...(groups[group] || []), item]
    return groups
  }, {})

  useEffect(() => {
    fetch(`${apiUrl}/api/chat/questions`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => {
        if (Array.isArray(data.questions) && data.questions.length) {
          const localById = Object.fromEntries(fallbackQuestions.map((item) => [item.id, item]))
          setQuestions(data.questions.map((item) => ({ ...item, ...localById[item.id] })))
        }
      })
      .catch(() => {})
  }, [])

  const chooseQuestion = (item) => {
    setSelected(item)
    requestAnimationFrame(() => answerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }

  return (
    <div className="fixed bottom-6 right-6 z-[1000] flex flex-col items-end gap-3">
      {open && (
        <section className="flex max-h-[min(78dvh,680px)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#FFB703]/50 bg-white shadow-2xl shadow-black/30 ring-1 ring-black/10" aria-label="Hope Construction website guide">
          <div className="relative flex shrink-0 items-center justify-between overflow-hidden bg-gradient-to-br from-[#111111] via-[#30250a] to-[#FFB703] px-5 py-4 text-white">
            <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-white/10" aria-hidden="true" />
            <div className="relative">
              <p className="font-heading text-sm font-extrabold uppercase tracking-wide">Hope Construction Guide</p>
              <p className="mt-1 text-xs text-white/80">Choose a question to find your way</p>
            </div>
            <button type="button" onClick={() => { setOpen(false); setSelected(null) }} aria-label="Close website guide" className="relative rounded-full px-2 py-1 text-xl leading-none text-white/80 transition hover:bg-white/15 hover:text-white">X</button>
          </div>

          <div className="scrollbar-custom min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-gradient-to-b from-[#fffdf7] via-white to-[#fff8e5] p-4" aria-label="Chatbot questions and answers">
            {selected && (
              <div ref={answerRef} className="scroll-mt-1 rounded-lg border border-[#e9c35e] border-l-4 border-l-[#FFB703] bg-gradient-to-br from-white to-[#fff3c4] p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-[#8a6500]">{selected.question}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-800">{selected.answer}</p>
                {selected.details?.length > 0 && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-800">{selected.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
                <Link to={selected.href} onClick={() => setOpen(false)} className="mt-3 inline-flex items-center rounded-sm bg-gradient-to-r from-[#FFB703] to-[#f6cf58] px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#111] shadow-sm transition hover:brightness-95">{selected.label} <span className="ml-2" aria-hidden="true">&gt;</span></Link>
                {(followUps[selected.id] || []).length > 0 && (
                  <div className="mt-4 border-t border-[#ecdcae] pt-3">
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a6500]">Related questions</p>
                    <div className="space-y-2">
                      {followUps[selected.id].map((id) => questionById[id]).filter(Boolean).map((item) => (
                        <button type="button" key={item.id} onClick={() => chooseQuestion(item)} className="block w-full rounded-md border border-[#eadcae] bg-white px-3 py-2 text-left text-xs text-gray-800 transition hover:border-[#FFB703] hover:bg-[#fff7d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFB703]">{item.question}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {Object.entries(groupedQuestions).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-2 px-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8a6500]">{group}</h3>
                <div className="space-y-2">
                  {items.map((item) => (
                    <button type="button" key={item.id} onClick={() => chooseQuestion(item)} aria-pressed={selected?.id === item.id} className="block w-full rounded-md border border-[#eadcae] bg-gradient-to-r from-white to-[#fff9e8] px-3 py-2.5 text-left text-sm text-gray-800 shadow-sm transition hover:border-[#FFB703] hover:from-[#fff7d8] hover:to-[#ffedac] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFB703] aria-pressed:border-[#d89b00] aria-pressed:from-[#ffedac]">
                      {item.question}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex shrink-0 items-center justify-between border-t border-[#ecdcae] bg-gradient-to-r from-[#171717] to-[#392a05] px-4 py-2 text-[10px] text-white/70">
            <span>Hope Construction - Website help</span>
            <span>{questions.length} quick answers</span>
          </div>
        </section>
      )}
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close website guide' : 'Open website guide'} className="flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-br from-[#FFCB45] via-[#FFB703] to-[#D98D00] px-5 py-4 text-xs font-bold uppercase tracking-widest text-[#111] shadow-xl shadow-[#9f6b00]/30 transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB703]">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 11.5c0 4.14-4.03 7.5-9 7.5a10.4 10.4 0 0 1-4.25-.9L3 20l1.4-3.5A7 7 0 0 1 3 11.5C3 7.36 7.03 4 12 4s9 3.36 9 7.5Z" /></svg>
        <span className="hidden sm:inline">Website Guide</span>
      </button>
    </div>
  )
}

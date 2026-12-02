import { useState } from 'react'
import ProjectButton from '../common/ProjectButton'

const WHATSAPP_NUMBER = '917200700907'

const ContactSec2 = () => {
    const [submitState, setSubmitState] = useState('idle')
    const handleSubmit = (event) => {
        event.preventDefault()
        const formElement = event.currentTarget
        const form = new FormData(formElement)
        const message = [
            `Hello Hope Construction, my name is ${form.get('name')}.`,
            `Email: ${form.get('email')}`,
            `Phone: ${form.get('phone')}`,
            `Subject: ${form.get('subject') || 'Project enquiry'}`,
            `Message: ${form.get('message')}`,
        ].join('\n')
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
        formElement.reset()
        setSubmitState('success')
    }
    return (
        <section id="lets-connect-today" className="scroll-mt-24 py-20 px-4 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24">
            {/* Left Content */}
            <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6 leading-tight">
                    GET IN TOUCH FOR<br />PROJECT GUIDANCE
                </h2>
                <p className="text-gray-600 mb-12 max-w-xl">
                    Contact our team today for reliable support, clear communication, and professional assistance with your construction needs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    {/* Item 1 */}
                    <div>
                        <div className="bg-[#ffb800] w-14 h-14 flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        </div>
                        <h4 className="font-bold text-lg mb-4 uppercase">CONTACT US</h4>
                        <p className="text-gray-600">Phone 01: +91 8012767276</p>
                        <p className="text-gray-600">Phone 02: +91 7200700907</p>
                    </div>

                    {/* Item 2 */}
                    <div>
                        <div className="bg-[#ffb800] w-14 h-14 flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                        </div>
                        <h4 className="font-bold text-lg mb-4 uppercase">MESSAGE US</h4>
                        <p className="text-gray-600 break-all">Hopeconstruction81@gmail.com</p>
                    </div>

                    <div className="sm:col-span-2 flex flex-wrap gap-x-6 gap-y-3" aria-label="Social media links">
                        <a className="font-semibold text-[#111] hover:text-[#b77900]" href="https://www.instagram.com/hope_construction_/" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a className="font-semibold text-[#111] hover:text-[#b77900]" href="https://www.facebook.com/profile.php?id=61588474895974" target="_blank" rel="noopener noreferrer">Facebook</a>
                        <a className="font-semibold text-[#111] hover:text-[#b77900]" href="https://wa.me/917200700907" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    </div>

                    {/* Item 3 */}
                    <div>
                        <div className="bg-[#ffb800] w-14 h-14 flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                        </div>
                        <h4 className="font-bold text-lg mb-4 uppercase">OPENING HOURS</h4>
                        <p className="text-gray-600">Mon - Sat: 7.00 am - 8.00 pm</p>
                        <p className="text-gray-600">Sunday: 8.00 am - 6.00 pm</p>
                    </div>

                    {/* Item 4 */}
                    <div>
                        <div className="bg-[#ffb800] w-14 h-14 flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 15 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
                        </div>
                        <h4 className="font-bold text-lg mb-4 uppercase">OUR OFFICE</h4>
                        <p className="text-gray-600">Sakthi Nagar, Thenur, Chengalpattu,</p>
                        <p className="text-gray-600">Tamil Nadu, India 603003</p>
                    </div>
                </div>
            </div>

            {/* Right Form */}
            <div className="flex-1 bg-[#e1edf4] p-8 md:p-12 h-fit">
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold uppercase mb-2">LET'S CONNECT TODAY</h3>
                    <p className="text-gray-600 text-sm">Send your details for quick and reliable assistance.</p>
                </div>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your name*"
                        className="w-full p-4 focus:outline-none border border-transparent focus:border-[#ffb800] transition-colors"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email address*"
                        className="w-full p-4 focus:outline-none border border-transparent focus:border-[#ffb800] transition-colors"
                        required
                    />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Your phone*"
                        className="w-full p-4 focus:outline-none border border-transparent focus:border-[#ffb800] transition-colors"
                        required
                    />
                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        className="w-full p-4 focus:outline-none border border-transparent focus:border-[#ffb800] transition-colors"
                    />
                    <textarea
                        name="message"
                        placeholder="Message*"
                        rows="5"
                        className="w-full p-4 focus:outline-none border border-transparent focus:border-[#ffb800] transition-colors resize-none"
                        required
                    ></textarea>

                    {submitState === 'success' && <p role="status" className="text-sm font-semibold text-green-700">WhatsApp is opening with your message. Tap Send in WhatsApp to contact our team.</p>}
                    {submitState !== 'idle' && submitState !== 'sending' && submitState !== 'success' && <p role="alert" className="text-sm font-semibold text-red-700">{submitState}</p>}

                    <div className="flex justify-start md:justify-end mt-4">
                        <button type="submit" disabled={submitState === 'sending'} className="flex items-center group w-fit cursor-pointer border-none bg-transparent p-0 disabled:opacity-60">
                            <ProjectButton className="pointer-events-none" />
                            <span className="bg-[#ffb800] py-4 px-8 font-bold text-[#111] text-[13px] tracking-[0.15em] uppercase transition-colors duration-300 group-hover:bg-[#111] group-hover:text-white h-[48px] flex items-center">
                                {submitState === 'sending' ? 'SENDING...' : 'SEND A MESSAGE'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default ContactSec2

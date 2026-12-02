import React from 'react'
import { Link } from 'react-router-dom'

const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/service' },
    { label: 'Projects', href: '/project' },
    { label: 'Contact', href: '/contact' },
]

const companyLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'News', href: '/blog' },
    { label: 'Contact', href: '/contact' },
]

const resourceLinks = [
    { label: 'Blog', href: '/blog' },
    { label: 'Services', href: '/service' },
    { label: 'Support', href: '/contact' },
]

const socials = [
    { label: 'Instagram', href: 'https://www.instagram.com/hope_construction_/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61588474895974' },
    { label: 'WhatsApp', href: 'https://wa.me/917200700907' },
]

const Footer = () => {
    return (
        <footer className="bg-[#0A0A0A] text-white overflow-hidden">

            {/* ══════════ MAIN FOOTER ══════════ */}
            <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-16 pt-16 md:pt-20 pb-12 md:pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">

                    {/* ── Brand Column ── */}
                    <div className="lg:col-span-2">
                        {/* Logo */}
                        <Link to="/" className="inline-flex items-center gap-4 mb-6 group" aria-label="Hope Construction Home">
                            <img src="/logo.png" alt="Hope Construction Logo" width="160" height="96" className="h-20 w-auto object-contain" />
                            <span className="font-heading font-black text-white text-[1.15rem] tracking-[0.04em] uppercase">
                                Hope Construction
                            </span>
                        </Link>

                        <p className="text-white/40 text-[13px] leading-[1.7] mb-5 max-w-[260px]">
                            Sakthi Nagar, Thenur,<br />
                            Chengalpattu, Tamil Nadu,<br />
                            India, 603003
                        </p>

                        <p className="text-white font-bold text-[14px] tracking-[0.02em] mb-2 flex flex-col sm:flex-row gap-2">
                            <a href="tel:+918012767276" className="hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1" aria-label="Call Hope Construction at +91 80127 67276">+91 8012767276</a>
                            <span className="hidden sm:inline text-white/50">,</span>
                            <a href="tel:+917200700907" className="hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1" aria-label="Call Hope Construction at +91 72007 00907">+91 7200700907</a>
                        </p>
                        <a
                            href="mailto:Hopeconstruction81@gmail.com"
                            className="text-white/50 text-[13px] hover:text-[#FFB703] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1"
                            aria-label="Email Hope Construction at Hopeconstruction81@gmail.com"
                        >
                            Hopeconstruction81@gmail.com
                        </a>
                    </div>

                    {/* ── Link Columns ── */}
                    <LinkColumn title="Quick Links" links={quickLinks} color="#FFB703" />
                    <LinkColumn title="Our Company" links={companyLinks} color="#00B4D8" />
                    <LinkColumn title="Resources" links={resourceLinks} color="#06D6A0" />
                </div>
            </div>

            {/* ══════════ BOTTOM BAR ══════════ */}
            <div className="border-t border-white/10">
                <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Social Links */}
                    <div className="flex items-center gap-6">
                        {socials.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/40 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] hover:text-[#FFB703] transition-colors duration-300"
                            >
                                {s.label}
                            </a>
                        ))}
                    </div>

                    <p className="text-white/30 text-[11px] sm:text-[12px] tracking-[0.04em]">
                        Copyright 2025 All rights reserved
                    </p>

                    {/* Legal Links */}
                    <div className="flex items-center gap-4 sm:gap-6">
                        {[
                            { label: 'Privacy Policy', href: '/privacy-policy' },
                            { label: 'Contact', href: '/contact' },
                            { label: 'Terms and Conditions', href: '/terms-conditions' }
                        ].map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                className="text-white/40 text-[10px] sm:text-[11px] font-medium tracking-[0.04em] hover:text-white/70 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1"
                                aria-label={item.label}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

        </footer>
    )
}

/* ── Reusable Link Column ── */
const LinkColumn = ({ title, links, color }) => (
    <div>
        <h4 className="font-heading font-bold text-[11px] sm:text-[12px] uppercase tracking-[0.14em] mb-6" style={{ color }}>
            // {title}
        </h4>
        <ul className="space-y-3">
            {links.map((link) => (
                <li key={link.label}>
                    <Link
                        to={link.href}
                        className="text-white/45 text-[13px] hover:text-white hover:translate-x-1 inline-block transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-2 py-1 -ml-2"
                        aria-label={link.label}
                    >
                        {link.label}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
)

export default Footer

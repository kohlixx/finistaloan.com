import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, FileText, Share2, UserCheck, Cookie, Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/privacy-policy")({
    head: () => ({
        meta: pageMeta(
            "Privacy Policy | FININSTA Financial Services",
            "Read the Privacy Policy of FININSTA Financial Services to understand how we collect, use, protect, and share your personal and financial information."
        )
    }),
    component: PrivacyPolicyPage
});

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const sections = [
    {
        icon: FileText,
        title: "1. Information We Collect",
        content: [
            "Personal & Contact Details: Full name, phone number, WhatsApp number, email address, and residential/office city when you submit an enquiry, call us, or fill out our website or Meta/Google lead forms.",
            "Financial & Loan Enquiry Details: Loan type (Home Loan, Personal Loan, Business Loan, Loan Against Property, etc.), required loan amount, employment/business type, monthly income range, and property location.",
            "Documentation (Voluntary): Identity, address, income, or property documents that you voluntarily share with our team for checking eligibility and processing your application with partner lenders.",
            "Technical Data: Basic browser type, device details, IP address, and page interaction analytics collected automatically to improve website performance."
        ]
    },
    {
        icon: ShieldCheck,
        title: "2. How We Use Your Information",
        content: [
            "To evaluate your loan or financial product eligibility and match you with suitable partner Banks and NBFCs.",
            "To contact you via phone call, WhatsApp, SMS, or email regarding your enquiry, documentation checklist, application status, and interest rate offers.",
            "To provide personalized financial consultancy, EMI guidance, and customer support.",
            "To comply with applicable Indian legal, regulatory, and KYC/verification requirements."
        ]
    },
    {
        icon: Share2,
        title: "3. Information Sharing & Disclosure",
        content: [
            "Partner Banks & NBFCs: As a financial consultancy and loan facilitator, we share your relevant enquiry details and documents strictly with authorized partner Banks, NBFCs, and lending institutions solely to process your loan or insurance request.",
            "No Sale of Data: We never sell, rent, or trade your personal information to unauthorized third-party marketers.",
            "Legal Compliance: Information may be disclosed if required by law, court order, or government/regulatory authorities."
        ]
    },
    {
        icon: Lock,
        title: "4. Data Security & Retention",
        content: [
            "We follow reasonable administrative, technical, and physical safeguards to protect your personal and financial data against unauthorized access, misuse, or disclosure.",
            "Your data is retained only for as long as necessary to fulfill your financial enquiry, provide ongoing assistance, or meet legal obligations.",
            "Please note that no method of electronic transmission or storage is 100% secure, though we strive to protect your information using industry-standard practices."
        ]
    },
    {
        icon: Cookie,
        title: "5. Cookies, Ads & Third-Party Links",
        content: [
            "Our website may use cookies and analytics/advertising tools (such as Google Analytics and Meta Pixel) to understand visitor traffic and deliver relevant financial offers.",
            "Our website may contain links to third-party bank portals or WhatsApp. We are not responsible for the privacy practices of external websites."
        ]
    },
    {
        icon: UserCheck,
        title: "6. Your Rights & Communication Consent",
        content: [
            "By submitting your contact details on our website or ad forms, you consent to receive service-related calls, SMS, emails, and WhatsApp messages from FININSTA, even if your number is registered on DND.",
            "You have the right to request access, correction, or deletion of your personal data, or opt out of promotional messages at any time by emailing us at info@fininstafinancialservices.com."
        ]
    }
];

function PrivacyPolicyPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-[#0A1325] via-[#0F254B] to-[#3482B9] py-10 lg:py-14 overflow-hidden">
                <div className="container-wide">
                    <motion.span
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="eyebrow block text-[#93C5FD] font-bold tracking-[0.15em] mb-1.5 text-xs uppercase"
                    >
                        Legal & Data Protection
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-heading text-2xl font-bold sm:text-3xl lg:text-4xl text-white"
                    >
                        Privacy Policy
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-2.5 max-w-2xl text-sm md:text-base text-blue-100/90"
                    >
                        Your trust matters to us. This policy explains how FININSTA Financial Services collects, uses, and safeguards your personal information.
                    </motion.p>

                    <p className="mt-3 text-xs text-blue-200/80">
                        Last Updated: November 2026
                    </p>
                </div>
            </section>

            {/* Main Policy Content */}
            <section className="py-12 md:py-16 bg-background">
                <div className="container-wide max-w-4xl space-y-6">
                    {/* Intro Note */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="rounded-2xl border border-[#3482B9]/20 bg-[#F8FBFE] p-6 text-sm md:text-base text-muted-foreground leading-relaxed"
                    >
                        <p>
                            Welcome to <strong className="text-[#0F254B]">FININSTA Financial Services</strong>. We are committed to protecting your privacy and handling your personal and financial information transparently in accordance with applicable Indian data protection laws. By accessing our website or submitting your details for loan and financial consultancy, you agree to the practices described below.
                        </p>
                    </motion.div>

                    {/* Policy Sections */}
                    {sections.map((section) => {
                        const Icon = section.icon;
                        return (
                            <motion.div
                                key={section.title}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-60px" }}
                                className="rounded-2xl border border-border/70 bg-card p-6 md:p-7 shadow-sm"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2.5 rounded-xl bg-[#3482B9]/10 text-[#3482B9]">
                                        <Icon size={20} />
                                    </div>
                                    <h2 className="font-heading text-lg md:text-xl font-bold text-[#0F254B]">
                                        {section.title}
                                    </h2>
                                </div>
                                <ul className="space-y-2.5 text-sm md:text-base text-muted-foreground leading-relaxed list-disc pl-5">
                                    {section.content.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        );
                    })}

                    {/* Contact / Grievance Box */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="rounded-2xl bg-[#0F254B] text-white p-6 md:p-8 shadow-lg"
                    >
                        <h2 className="font-heading text-xl font-bold mb-2">
                            7. Contact Us & Grievance Redressal
                        </h2>
                        <p className="text-sm text-blue-100/80 mb-5">
                            If you have any questions about this Privacy Policy, wish to update/delete your data, or want to opt out of communications, reach out to us:
                        </p>

                        <div className="grid gap-3 text-sm text-blue-50">
                            <div className="flex items-start gap-3">
                                <MapPin className="size-4 text-[#93C5FD] mt-1 shrink-0" />
                                <span>
                                    FININSTA, 9th Floor, TS-923, Galaxy Blue Sapphire Plaza, Sector 4, Ghaziabad, Uttar Pradesh 201016
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="size-4 text-[#93C5FD] shrink-0" />
                                <a href="tel:+917827881951" className="hover:text-[#93C5FD] transition-colors">
                                    +91 78278 81951
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="size-4 text-[#93C5FD] shrink-0" />
                                <a href="mailto:info@fininstafinancialservices.com" className="hover:text-[#93C5FD] transition-colors">
                                    info@fininstafinancialservices.com
                                </a>
                            </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-4 text-xs text-blue-200/80">
                            <span>Policy updates will be posted directly on this page.</span>
                            <Link to="/contact" className="text-[#93C5FD] font-semibold hover:underline">
                                Go to Contact Page →
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
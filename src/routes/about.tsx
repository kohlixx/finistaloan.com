import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { animate, motion, useInView, useScroll, useSpring } from "framer-motion";
import { Award, Briefcase, Building, Home, Linkedin, Sparkles, Target, Users } from "lucide-react";
import { CTA } from "@/components/site/Sections";

export const Route = createFileRoute("/about")({
    head: () => ({
        meta: pageMeta(
            "About FININSTA | Gaurav Kumar Chandna & Raghavendra Singh",
            "Learn about FININSTA Financial Services, led by Founder & Managing Director Gaurav Kumar Chandna and Director Raghavendra Singh. 15+ years of experience, ₹1000+ Cr disbursed, and 10,000+ happy clients."
        )
    }),
    component: AboutPage
});

const vfxEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

// 1. Word-by-Word Masked Blur-to-Sharp VFX Reveal
function AnimatedWords({
    text,
    className = "",
    delay = 0,
    stagger = 0.06,
    onLoad = false
}: {
    text: string;
    className?: string;
    delay?: number;
    stagger?: number;
    onLoad?: boolean;
}) {
    const words = text.split(" ");

    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: stagger,
                delayChildren: delay
            }
        }
    };

    const child = {
        hidden: {
            y: "110%",
            opacity: 0,
            filter: "blur(10px)",
            rotateX: 25
        },
        visible: {
            y: "0%",
            opacity: 1,
            filter: "blur(0px)",
            rotateX: 0,
            transition: {
                duration: 0.7,
                ease: vfxEase
            }
        }
    };

    return (
        <motion.span
            variants={container}
            initial="hidden"
            animate={onLoad ? "visible" : undefined}
            whileInView={onLoad ? undefined : "visible"}
            viewport={{ once: true, amount: 0.4 }}
            className={`inline-flex flex-wrap gap-x-[0.28em] gap-y-1 [perspective:800px] ${className}`}
        >
            {words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
                    <motion.span variants={child} className="inline-block will-change-transform">
                        {word}
                    </motion.span>
                </span>
            ))}
        </motion.span>
    );
}

// 2. Live Counting Number Motion Graphic
function CountUp({
    to,
    prefix = "",
    suffix = ""
}: {
    to: number;
    prefix?: string;
    suffix?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const [display, setDisplay] = useState("0");

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, to, {
            duration: 2,
            ease: vfxEase,
            onUpdate: (latest) => {
                setDisplay(Math.round(latest).toLocaleString("en-IN"));
            }
        });
        return () => controls.stop();
    }, [inView, to]);

    return (
        <span ref={ref}>
            {prefix}
            {display}
            {suffix}
        </span>
    );
}

const blurFadeUp = {
    hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.65, ease: vfxEase }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.14 }
    }
};

function AboutPage() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 25,
        restDelta: 0.001
    });

    return (
        <div className="relative">
            {/* Top Motion Scroll Progress Bar */}
            <motion.div
                style={{ scaleX }}
                className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#3482B9] via-[#93C5FD] to-[#3482B9]"
            />

            {/* 1. Hero Section with Ambient VFX Orbs & Light Sweep */}
            <section className="relative bg-gradient-to-r from-[#0A1325] via-[#0F254B] to-[#3482B9] py-12 lg:py-16 overflow-hidden">
                {/* Ambient Floating Glow Orbs */}
                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, 40, -20, 0], y: [0, -25, 20, 0], scale: [1, 1.15, 0.95, 1] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-[#3482B9]/30 blur-3xl"
                />
                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, -35, 25, 0], y: [0, 30, -15, 0], scale: [1, 0.9, 1.2, 1] }}
                    transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -bottom-24 right-10 size-80 rounded-full bg-[#93C5FD]/20 blur-3xl"
                />

                {/* Subtle Animated Light Sweep */}
                <motion.div
                    aria-hidden="true"
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />

                <div className="container-wide relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.6, ease: vfxEase }}
                        className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur-md"
                    >
                        <Sparkles className="size-3.5 text-[#93C5FD]" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#93C5FD]">
                            About The Company
                        </span>
                    </motion.div>

                    <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl lg:text-5xl leading-tight">
                        <AnimatedWords
                            text="Making Finance Simple, Fast, and Transparent."
                            onLoad
                            delay={0.15}
                            stagger={0.07}
                        />
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.75, ease: vfxEase, delay: 0.55 }}
                        className="mt-3 max-w-2xl text-sm md:text-base text-blue-100/90 leading-relaxed"
                    >
                        FININSTA is Delhi NCR’s most trusted financial consultancy, dedicated to bridging the gap between borrowers and top-tier banks with instant facilitation.
                    </motion.p>
                </div>
            </section>

            {/* 2. Leadership Section (Founder & Director) */}
            <section className="py-14 md:py-16 bg-background overflow-hidden">
                <div className="container-wide space-y-16 md:space-y-24">

                    {/* Profile 1: Gaurav Kumar Chandna */}
                    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
                        {/* VFX Portrait Frame */}
                        <motion.div
                            initial={{ opacity: 0, x: -60, scale: 0.92, filter: "blur(10px)" }}
                            whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.85, ease: vfxEase }}
                            className="w-full lg:w-2/5 relative"
                        >
                            {/* Glowing Aura Behind Image */}
                            <motion.div
                                aria-hidden="true"
                                animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.98, 1.03, 0.98] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#0F254B] via-[#3482B9] to-[#93C5FD] blur-xl opacity-40"
                            />

                            <motion.div
                                whileHover={{ y: -6 }}
                                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                                className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative bg-gradient-to-tr from-[#0F254B] to-[#3482B9] p-1 group"
                            >
                                <img
                                    src="/founder.png"
                                    alt="Gaurav Kumar Chandna - Founder & Managing Director FININSTA"
                                    className="w-full h-full object-cover object-top rounded-[14px] bg-white transition-transform duration-700 group-hover:scale-105"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                        e.currentTarget.parentElement!.innerHTML = `
                                            <div class="w-full h-full bg-[#F8FBFE] rounded-[14px] flex flex-col items-center justify-center p-6 text-center">
                                                <div class="size-20 rounded-full bg-[#3482B9]/10 flex items-center justify-center mb-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#3482B9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                                </div>
                                                <h3 class="text-xl font-bold text-[#0F254B]">Gaurav Kumar Chandna</h3>
                                                <p class="text-xs text-[#3482B9] mt-2 font-bold uppercase">(Add founder.png in public folder)</p>
                                            </div>
                                        `;
                                    }}
                                />
                                {/* Glossy Light Sweep on Hover */}
                                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12" />
                            </motion.div>
                        </motion.div>

                        {/* Founder Content */}
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                            className="w-full lg:w-3/5"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0F254B] mb-1.5">
                                <AnimatedWords text="Gaurav Kumar Chandna" stagger={0.08} />
                            </h2>

                            <motion.div variants={blurFadeUp} className="mb-4 flex items-center gap-3">
                                <p className="text-lg text-[#3482B9] font-semibold">
                                    Founder & Managing Director
                                </p>
                                <motion.span
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: 0.3, ease: vfxEase }}
                                    className="hidden sm:block h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-[#3482B9] to-transparent"
                                />
                            </motion.div>

                            <motion.div variants={blurFadeUp} className="prose text-muted-foreground mb-6 text-sm md:text-base leading-relaxed space-y-3">
                                <p>
                                    With over <strong>15+ years of extensive experience</strong> in the banking and finance sector, Gaurav Kumar Chandna established FININSTA with one primary vision: <strong>"Instant facilitation for finances."</strong>
                                </p>
                                <p>
                                    He identified that clients often struggle with the slow and complex processes of traditional banking. To solve this, he built a consultancy that prioritizes speed, transparency, and absolute client satisfaction.
                                </p>
                                <p>
                                    While FININSTA handles all financial portfolios, Gaurav holds a master-level core expertise in <strong>Home Loans</strong>, ensuring that families get the keys to their dream homes with the lowest interest rates and zero hassle.
                                </p>
                            </motion.div>

                            <motion.div variants={blurFadeUp} className="grid sm:grid-cols-2 gap-3 mb-6">
                                <motion.div
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className="bg-[#F8FBFE] p-3.5 rounded-xl border border-[#3482B9]/25 hover:border-[#3482B9] hover:shadow-lg hover:shadow-[#3482B9]/10 transition-colors flex items-center gap-3"
                                >
                                    <div className="p-2.5 bg-[#3482B9]/10 rounded-lg text-[#3482B9]"><Briefcase size={20} /></div>
                                    <div>
                                        <h4 className="font-bold text-[#0F254B] text-lg">15+ Years</h4>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider">Industry Experience</p>
                                    </div>
                                </motion.div>
                                <motion.div
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className="bg-[#F8FBFE] p-3.5 rounded-xl border border-[#3482B9]/25 hover:border-[#3482B9] hover:shadow-lg hover:shadow-[#3482B9]/10 transition-colors flex items-center gap-3"
                                >
                                    <div className="p-2.5 bg-[#3482B9]/10 rounded-lg text-[#3482B9]"><Home size={20} /></div>
                                    <div>
                                        <h4 className="font-bold text-[#0F254B] text-lg">Home Loans</h4>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider">Core Expertise</p>
                                    </div>
                                </motion.div>
                            </motion.div>

                            <motion.a
                                variants={blurFadeUp}
                                whileHover={{ scale: 1.05, boxShadow: "0 12px 24px -6px rgba(10, 102, 194, 0.45)" }}
                                whileTap={{ scale: 0.96 }}
                                href="https://www.linkedin.com/in/fininsta-financial-services-34723a445?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-[#0A66C2] hover:bg-[#004182] text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-md text-sm"
                            >
                                <Linkedin size={18} /> Connect on LinkedIn
                            </motion.a>
                        </motion.div>
                    </div>

                    {/* Profile 2: Raghavendra Singh (Director - Alternating Layout) */}
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-10 lg:gap-14 pt-12 md:pt-16 border-t border-border/60">
                        {/* VFX Portrait Frame */}
                        <motion.div
                            initial={{ opacity: 0, x: 60, scale: 0.92, filter: "blur(10px)" }}
                            whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.85, ease: vfxEase }}
                            className="w-full lg:w-2/5 relative"
                        >
                            {/* Glowing Aura Behind Image */}
                            <motion.div
                                aria-hidden="true"
                                animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.98, 1.03, 0.98] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#3482B9] via-[#0F254B] to-[#93C5FD] blur-xl opacity-40"
                            />

                            <motion.div
                                whileHover={{ y: -6 }}
                                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                                className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative bg-gradient-to-tr from-[#0F254B] to-[#3482B9] p-1 group"
                            >
                                <img
                                    src="/director.png"
                                    alt="Raghavendra Singh - Director FININSTA"
                                    className="w-full h-full object-cover object-top rounded-[14px] bg-white transition-transform duration-700 group-hover:scale-105"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                        e.currentTarget.parentElement!.innerHTML = `
                                            <div class="w-full h-full bg-[#F8FBFE] rounded-[14px] flex flex-col items-center justify-center p-6 text-center">
                                                <div class="size-20 rounded-full bg-[#3482B9]/10 flex items-center justify-center mb-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#3482B9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                                </div>
                                                <h3 class="text-xl font-bold text-[#0F254B]">Raghavendra Singh</h3>
                                                <p class="text-xs text-[#3482B9] mt-2 font-bold uppercase">(Add director.png in public folder)</p>
                                            </div>
                                        `;
                                    }}
                                />
                                {/* Glossy Light Sweep on Hover */}
                                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12" />
                            </motion.div>
                        </motion.div>

                        {/* Director Content */}
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-80px" }}
                            className="w-full lg:w-3/5"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0F254B] mb-1.5">
                                <AnimatedWords text="Raghavendra Singh" stagger={0.08} />
                            </h2>

                            <motion.div variants={blurFadeUp} className="mb-4 flex items-center gap-3">
                                <p className="text-lg text-[#3482B9] font-semibold">
                                    Director
                                </p>
                                <motion.span
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: 0.3, ease: vfxEase }}
                                    className="hidden sm:block h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-[#3482B9] to-transparent"
                                />
                            </motion.div>

                            <motion.div variants={blurFadeUp} className="prose text-muted-foreground mb-6 text-sm md:text-base leading-relaxed space-y-3">
                                <p>
                                    With over <strong>10+ years of focused experience in Home Loans</strong>, Raghavendra Singh plays a key leadership role in driving FININSTA’s lending operations and client success across Delhi NCR.
                                </p>
                                <p>
                                    Having successfully facilitated <strong>5,000+ loans</strong>, he brings deep expertise in bank credit policies, property documentation, and lender coordination — helping clients achieve fast, seamless approvals.
                                </p>
                                <p>
                                    His client-first approach ensures that every borrower receives clear guidance, competitive interest rates, and end-to-end support from application to disbursement.
                                </p>
                            </motion.div>

                            <motion.div variants={blurFadeUp} className="grid sm:grid-cols-2 gap-3">
                                <motion.div
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className="bg-[#F8FBFE] p-3.5 rounded-xl border border-[#3482B9]/25 hover:border-[#3482B9] hover:shadow-lg hover:shadow-[#3482B9]/10 transition-colors flex items-center gap-3"
                                >
                                    <div className="p-2.5 bg-[#3482B9]/10 rounded-lg text-[#3482B9]"><Home size={20} /></div>
                                    <div>
                                        <h4 className="font-bold text-[#0F254B] text-lg">10+ Years</h4>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider">Home Loan Expertise</p>
                                    </div>
                                </motion.div>
                                <motion.div
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className="bg-[#F8FBFE] p-3.5 rounded-xl border border-[#3482B9]/25 hover:border-[#3482B9] hover:shadow-lg hover:shadow-[#3482B9]/10 transition-colors flex items-center gap-3"
                                >
                                    <div className="p-2.5 bg-[#3482B9]/10 rounded-lg text-[#3482B9]"><Award size={20} /></div>
                                    <div>
                                        <h4 className="font-bold text-[#0F254B] text-lg">5,000+ Loans</h4>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider">Successfully Facilitated</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3. Milestones Section with Animated Counters & VFX Glow */}
            <section className="relative py-14 bg-[#0F254B] text-white overflow-hidden">
                <motion.div
                    aria-hidden="true"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.18, 0.3, 0.18] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[420px] rounded-full bg-[#3482B9] blur-[120px]"
                />

                <div className="container-wide relative z-10">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold font-heading mb-2">
                            <AnimatedWords text="A Legacy of Trust & Growth" className="justify-center" stagger={0.07} />
                        </h2>
                        <motion.p
                            initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.25, ease: vfxEase }}
                            className="text-gray-300/90 text-sm max-w-xl mx-auto"
                        >
                            Our numbers speak for the dedication and hard work we put into every single file that comes to our desk.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 35, scale: 0.9, filter: "blur(8px)" }}
                            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: 0.15, ease: vfxEase }}
                            whileHover={{ y: -8, borderColor: "rgba(147, 197, 253, 0.55)" }}
                            className="relative overflow-hidden bg-white/5 border border-white/15 p-7 rounded-2xl text-center backdrop-blur-md shadow-xl group"
                        >
                            <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12" />
                            <motion.div
                                whileHover={{ rotate: [0, -10, 10, 0] }}
                                transition={{ duration: 0.5 }}
                                className="inline-flex p-3 rounded-2xl bg-[#3482B9]/20 mb-3"
                            >
                                <Users className="size-9 text-[#93C5FD]" />
                            </motion.div>
                            <h3 className="text-4xl md:text-5xl font-numbers font-bold text-white mb-1">
                                <CountUp to={10000} suffix="+" />
                            </h3>
                            <p className="text-sm text-gray-300">Happy Clients Assisted</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 35, scale: 0.9, filter: "blur(8px)" }}
                            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: 0.3, ease: vfxEase }}
                            whileHover={{ y: -8, borderColor: "rgba(147, 197, 253, 0.55)" }}
                            className="relative overflow-hidden bg-white/5 border border-white/15 p-7 rounded-2xl text-center backdrop-blur-md shadow-xl group"
                        >
                            <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12" />
                            <motion.div
                                whileHover={{ rotate: [0, -10, 10, 0] }}
                                transition={{ duration: 0.5 }}
                                className="inline-flex p-3 rounded-2xl bg-[#3482B9]/20 mb-3"
                            >
                                <Building className="size-9 text-[#93C5FD]" />
                            </motion.div>
                            <h3 className="text-4xl md:text-5xl font-numbers font-bold text-white mb-1">
                                <CountUp to={1000} prefix="₹" suffix="+ Cr" />
                            </h3>
                            <p className="text-sm text-gray-300">Total Loans Disbursed</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 4. Vision Section with Pulsing Radar Rings & Cinematic Quote */}
            <section className="py-14 md:py-16 bg-background overflow-hidden">
                <div className="container-wide max-w-2xl text-center">
                    <div className="relative mx-auto mb-5 flex size-20 items-center justify-center">
                        <motion.span
                            aria-hidden="true"
                            animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full border-2 border-[#3482B9]/40"
                        />
                        <motion.span
                            aria-hidden="true"
                            animate={{ scale: [1, 2.1], opacity: [0.35, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.7 }}
                            className="absolute inset-0 rounded-full border border-[#3482B9]/30"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0, rotate: -180 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 110, damping: 14 }}
                            className="relative z-10 flex size-16 items-center justify-center rounded-full bg-[#F8FBFE] border border-[#3482B9]/30 shadow-md"
                        >
                            <Target className="size-9 text-[#3482B9]" />
                        </motion.div>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold font-heading text-[#0F254B] mb-3">
                        <AnimatedWords text="Our Core Vision" className="justify-center" stagger={0.08} />
                    </h2>

                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed italic">
                        <AnimatedWords
                            text='"To provide absolute instant facilitation for finances. We believe that borrowing money shouldn’t be a hurdle, it should be a stepping stone to your success."'
                            className="justify-center"
                            stagger={0.035}
                            delay={0.15}
                        />
                    </p>
                </div>
            </section>

            {/* 5. CTA Section */}
            <motion.div
                initial={{ opacity: 0, y: 45, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: vfxEase }}
            >
                <CTA />
            </motion.div>
        </div>
    );
}
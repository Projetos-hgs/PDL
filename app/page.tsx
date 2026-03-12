"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, useInView, AnimatePresence } from "framer-motion"
import {
  Shield, ChevronDown, Lock, Check, X, Quote,
  ChevronLeft, ChevronRight, Menu, Users, ClipboardCheck,
  Zap, Award, Target, TrendingUp, Sparkles, ArrowRight
} from "lucide-react"
import Image from "next/image"

// ─── Animation variants ──────────────────────────────────────────────────────
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
}
const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
}
const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
}
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}
const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
}

// ─── Scroll-animated section wrapper ─────────────────────────────────────────
function AnimatedSection({
  children, className = "", id, direction = "up"
}: {
  children: React.ReactNode
  className?: string
  id?: string
  direction?: "up" | "left" | "right"
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const variant = direction === "left" ? fadeInLeft : direction === "right" ? fadeInRight : fadeInUp

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variant}
      className={className}
    >
      {children}
    </motion.section>
  )
}

// ─── Section label pill ───────────────────────────────────────────────────────
function SectionLabel({ children, variant = "light" }: { children: React.ReactNode; variant?: "light" | "dark" }) {
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-5 ${
      variant === "dark"
        ? "border border-[#A78BFA]/30 bg-[#A78BFA]/10 text-[#A78BFA]"
        : "border border-[#7C3AED]/20 bg-[#7C3AED]/8 text-[#7C3AED]"
    }`}>
      {children}
    </span>
  )
}

// ─── CTA Button ───────────────────────────────────────────────────────────────
function CTAButton({ onClick, variant = "primary", size = "md" }: {
  onClick?: () => void
  variant?: "primary" | "secondary" | "outline"
  size?: "md" | "lg"
}) {
  const scrollToForm = () =>
    document.getElementById("form-hero")?.scrollIntoView({ behavior: "smooth" })

  const sizeClass = size === "lg"
    ? "py-5 px-10 text-sm"
    : "py-4 px-8 text-xs"

  const base = `font-bold rounded-2xl uppercase tracking-wider transition-all inline-flex items-center gap-2 ${sizeClass}`

  if (variant === "outline") {
    return (
      <motion.button onClick={onClick || scrollToForm} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
        className={`${base} border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white`}>
        QUERO DESENVOLVER MEUS LÍDERES <ArrowRight className="w-4 h-4" />
      </motion.button>
    )
  }
  if (variant === "secondary") {
    return (
      <motion.button onClick={onClick || scrollToForm} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
        className={`${base} border-2 border-white/20 text-white hover:bg-white/10`}>
        QUERO DESENVOLVER MEUS LÍDERES <ArrowRight className="w-4 h-4" />
      </motion.button>
    )
  }
  return (
    <motion.button onClick={onClick || scrollToForm} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      className={`${base} bg-[#7C3AED] text-white hover:bg-[#6D28D9] hover:shadow-[0_0_32px_rgba(124,58,237,0.4)]`}>
      QUERO DESENVOLVER MEUS LÍDERES <ArrowRight className="w-4 h-4" />
    </motion.button>
  )
}

// ─── Lead Capture Form ────────────────────────────────────────────────────────
function LeadForm({ id, title, subtitle, variant = "light" }: {
  id: string; title: string; subtitle: string; variant?: "light" | "dark"
}) {
  const router = useRouter()
  const [formData, setFormData] = useState({ nome: "", empresa: "", cargo: "", whatsapp: "", email: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isDark = variant === "dark"

  // Capture UTM params from the current URL
  const getUtmParams = useCallback(() => {
    if (typeof window === "undefined") return {}
    const params = new URLSearchParams(window.location.search)
    return {
      utm_source: params.get("utm_source") ?? undefined,
      utm_medium: params.get("utm_medium") ?? undefined,
      utm_campaign: params.get("utm_campaign") ?? undefined,
      utm_term: params.get("utm_term") ?? undefined,
      utm_content: params.get("utm_content") ?? undefined,
      page_url: window.location.href,
      page_path: window.location.pathname,
      referrer: document.referrer || undefined,
    }
  }, [])

  const formatWhatsApp = (v: string) => {
    const n = v.replace(/\D/g, "")
    if (n.length <= 2) return n
    if (n.length <= 7) return `(${n.slice(0, 2)}) ${n.slice(2)}`
    return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7, 11)}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const payload = {
      ...formData,
      ...getUtmParams(),
    }

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) throw new Error("Falha no envio")

      router.push(`/obrigado?nome=${encodeURIComponent(formData.nome)}`)
    } catch {
      setError("Ocorreu um erro. Por favor, tente novamente.")
      setIsSubmitting(false)
    }
  }

  const fields = [
    { name: "nome", label: "Nome", type: "text", placeholder: "Seu nome completo" },
    { name: "empresa", label: "Empresa", type: "text", placeholder: "Nome da empresa" },
    { name: "cargo", label: "Cargo", type: "text", placeholder: "Seu cargo atual" },
    { name: "whatsapp", label: "WhatsApp", type: "tel", placeholder: "(00) 00000-0000" },
    { name: "email", label: "E-mail", type: "email", placeholder: "seu@email.com" }
  ]

  return (
    <div id={id} className={`rounded-3xl overflow-hidden border ${isDark ? "bg-[#161616] border-white/8" : "bg-white border-black/5 shadow-2xl"}`}>
      <div className="h-1 bg-[#7C3AED]" />
      <div className="p-7 lg:p-9">
        <h3 className={`text-xl font-bold mb-1 ${isDark ? "text-white" : "text-[#0A0A0A]"}`}>{title}</h3>
        <p className={`text-sm mb-6 ${isDark ? "text-white/50" : "text-[#64748B]"}`}>{subtitle}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label className={`block text-xs uppercase tracking-wider mb-1.5 font-semibold ${isDark ? "text-white/50" : "text-[#94A3B8]"}`}>
                {field.label} <span className="text-[#7C3AED]">*</span>
              </label>
              <input
                type={field.type}
                required
                placeholder={field.placeholder}
                value={formData[field.name as keyof typeof formData]}
                onChange={(e) => {
                  const value = field.name === "whatsapp" ? formatWhatsApp(e.target.value) : e.target.value
                  setFormData(prev => ({ ...prev, [field.name]: value }))
                }}
                className={`w-full rounded-xl px-4 py-3.5 text-sm border focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[rgba(124,58,237,0.12)] transition-all ${
                  isDark
                    ? "bg-[#0F0F0F] border-white/8 text-white placeholder:text-white/25"
                    : "bg-[#F8FAFC] border-black/8 text-[#0A0A0A] placeholder:text-[#94A3B8]"
                }`}
              />
            </div>
          ))}

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="w-full bg-[#7C3AED] text-white font-bold rounded-xl py-4 text-xs uppercase tracking-widest hover:bg-[#6D28D9] hover:shadow-[0_0_30px_rgba(124,58,237,0.35)] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Enviando...
              </>
            ) : (
              <>QUERO DESENVOLVER MEUS LÍDERES <ArrowRight className="w-4 h-4" /></>
            )}
          </motion.button>

          {error && (
            <p className="text-red-400 text-xs text-center mt-1">{error}</p>
          )}

          <p className={`flex items-center justify-center gap-1.5 text-xs ${isDark ? "text-white/30" : "text-[#94A3B8]"}`}>
            <Lock className="w-3 h-3" />
            Seus dados estão seguros. Sem spam.
          </p>
        </form>
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function PDLLandingPage() {
  const [showStickyHeader, setShowStickyHeader] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const handleScroll = () => setShowStickyHeader(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const testimonials = [
    {
      quote: "Antes do PDL, tudo passava por mim. Hoje o time decide melhor, se organiza mais e eu consigo focar no crescimento.",
      author: "Gestor participante",
      role: "Diretor de Operações"
    },
    {
      quote: "O programa não é motivacional. É prático. Apliquei na semana seguinte e já vi mudança no time.",
      author: "Líder participante",
      role: "Gerente de Projetos"
    },
    {
      quote: "Aprendi a conduzir pessoas sem microgerenciar. Isso mudou completamente minha rotina como líder.",
      author: "Coordenador participante",
      role: "Coordenador de Equipe"
    }
  ]

  const painPoints = [
    { icon: Users, title: "Líderes promovidos sem preparo", description: "Profissionais técnicos excelentes que nunca foram desenvolvidos para gerir pessoas." },
    { icon: Target, title: "Times que dependem de você", description: "Cada decisão passa por você, travando o crescimento da empresa." },
    { icon: Zap, title: "Conflitos e falta de clareza", description: "Comunicação truncada, expectativas desalinhadas e cobrança excessiva." },
    { icon: TrendingUp, title: "Execução fraca na rotina", description: "Boa estratégia no papel, mas resultados inconsistentes na prática." }
  ]

  const leaderSkills = [
    "Clareza sobre o papel do líder",
    "Comunicação objetiva e alinhamento de expectativas",
    "Gestão de rotina e prioridades",
    "Tomada de decisão com segurança",
    "Condução de pessoas sem microgestão",
    "Postura de liderança no dia a dia",
    "Responsabilidade por resultado"
  ]

  const diagnosticSteps = [
    { icon: ClipboardCheck, step: "01", title: "Diagnóstico da empresa", description: "Entendemos o momento e os desafios do negócio" },
    { icon: Users, step: "02", title: "Avaliação das lideranças", description: "Identificamos o nível de maturidade atual" },
    { icon: Zap, step: "03", title: "Definição de prioridades", description: "Mapeamos os principais gargalos de gestão" },
    { icon: Check, step: "04", title: "Validação estratégica", description: "Alinhamos com a direção da empresa" }
  ]

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A] font-sans">

      {/* ── Sticky Header ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showStickyHeader && (
          <motion.header
            initial={{ y: -100 }} animate={{ y: 0 }} exit={{ y: -100 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/5 shadow-sm"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-32">
                  <Image
                    src="/hgs-academy-logo.png"
                    alt="HGS Academy"
                    fill
                    className="object-contain object-left"
                    style={{ filter: "invert(1) brightness(0.15)" }}
                  />
                </div>
                <span className="text-[10px] text-[#7C3AED] font-semibold uppercase tracking-widest leading-none border-l border-black/15 pl-3">PDL</span>
              </div>
              <button
                onClick={() => document.getElementById("form-hero")?.scrollIntoView({ behavior: "smooth" })}
                className="hidden md:block bg-[#7C3AED] text-white font-bold rounded-xl py-2.5 px-6 text-xs uppercase tracking-wider hover:bg-[#6D28D9] transition-all"
              >
                Falar com especialista
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* ── HERO SECTION ───────────────────────────────────────────────────── */}
      <section className="relative min-h-screen bg-[#0C0C0E] overflow-hidden flex flex-col">

        {/* Background: abstract network image */}
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5E036ojN275yiDKIMy5VwWogJ1SW4z.png"
            alt=""
            fill
            className="object-cover object-center opacity-25"
            priority
          />
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E] via-[#0C0C0E]/80 to-[#0C0C0E]/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0C0C0E]" />
        </div>

        {/* Executive portrait - right side, large screens */}
        <div className="absolute right-0 top-0 bottom-0 w-[45%] hidden xl:block pointer-events-none">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5eVFvzEVNnOg83OuFpm6YcBG3kcn4x.png"
            alt="Líder executiva"
            fill
            className="object-cover object-center"
            style={{ maskImage: "linear-gradient(to right, transparent 0%, black 35%, black 70%, transparent 100%)" }}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0C0C0E]/70" />
        </div>

        <div className="relative flex-1 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-16 pb-20 xl:pt-24 xl:pb-28">
          <div className="grid xl:grid-cols-[1fr_480px] gap-12 xl:gap-16 items-center min-h-[calc(100vh-9rem)]">

            {/* Left — Headline */}
            <motion.div
              initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center xl:text-left"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 border border-[#A78BFA]/30 bg-[#A78BFA]/10 rounded-full px-4 py-2 mb-8"
              >
                <Shield className="w-3.5 h-3.5 text-[#A78BFA]" />
                <div className="relative h-5 w-24">
                  <Image
                    src="/hgs-academy-logo.png"
                    alt="HGS Academy"
                    fill
                    className="object-contain object-left"
                  />
                </div>
                <span className="text-[#A78BFA]/70 text-[11px]">—</span>
                <span className="text-[#A78BFA] text-[11px] font-semibold uppercase tracking-widest">
                  Programa de Desenvolvimento de Liderança
                </span>
              </motion.div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-extrabold tracking-tight leading-[1.04] mb-6 text-balance">
                <span className="text-white/55">Sua empresa não precisa</span>
                <br />
                <span className="text-white/55">de mais esforço.</span>
                <br className="hidden sm:block" />
                <span className="text-white"> Precisa de{" "}
                  <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#C4B5FD] to-[#A78BFA]">
                    líderes
                    <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 160 10" fill="none" aria-hidden="true">
                      <path d="M2 7C30 3 60 2 80 5C100 8 130 8 158 4" stroke="url(#ul)" strokeWidth="3" strokeLinecap="round"/>
                      <defs>
                        <linearGradient id="ul" x1="0" y1="0" x2="160" y2="0">
                          <stop offset="0%" stopColor="#C4B5FD"/>
                          <stop offset="100%" stopColor="#7C3AED"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                  {" "}preparados.
                </span>
              </h1>

              <p className="text-lg lg:text-xl text-white/55 max-w-xl mx-auto xl:mx-0 mb-10 leading-relaxed">
                Desenvolva líderes capazes de{" "}
                <strong className="text-white/90 font-semibold">organizar pessoas, tomar decisões e sustentar resultados</strong>
                {" "}— sem que tudo dependa de você.
              </p>

              {/* Trust indicators */}
              <div className="flex flex-wrap justify-center xl:justify-start gap-5 text-sm text-white/45 mb-12">
                {[
                  { icon: Users, label: "+500 líderes desenvolvidos" },
                  { icon: ClipboardCheck, label: "Diagnóstico personalizado" },
                  { icon: Zap, label: "Resultado aplicável" }
                ].map(({ icon: Icon, label }) => (
                  <span key={label} className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#7C3AED]/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#A78BFA]" />
                    </span>
                    {label}
                  </span>
                ))}
              </div>

              {/* Scroll CTA — desktop */}
              <motion.button
                className="hidden xl:flex items-center gap-2 text-white/35 hover:text-white/60 transition-colors text-sm"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2.4 }}
                onClick={() => document.getElementById("pain-points")?.scrollIntoView({ behavior: "smooth" })}
              >
                <ChevronDown className="w-5 h-5" />
                Entenda o programa
              </motion.button>
            </motion.div>

            {/* Right — Form */}
            <motion.div
              initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              <LeadForm
                id="form-hero"
                title="Fale com a HGS Academy"
                subtitle="Nosso time entra em contato para entender sua realidade e avaliar o fit do programa."
                variant="dark"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ────────────────────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-[#FAFAFA]" id="pain-points">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel>O Problema</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#0A0A0A] text-balance max-w-3xl mx-auto">
              Isso acontece na sua empresa?
            </h2>
          </div>

          <motion.div
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-14"
          >
            {painPoints.map((point, i) => (
              <motion.div
                key={i} variants={scaleIn}
                className="group bg-white rounded-2xl p-6 xl:p-8 border border-black/5 shadow-sm hover:shadow-lg hover:border-[#7C3AED]/15 transition-all cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5 group-hover:bg-[#7C3AED]/10 transition-all">
                  <point.icon className="w-6 h-6 text-red-400 group-hover:text-[#7C3AED] transition-colors" />
                </div>
                <h3 className="font-bold text-[#0A0A0A] mb-2">{point.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{point.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <p className="text-lg text-[#64748B] mb-1">Se você se identificou, o problema não é o time.</p>
            <p className="text-2xl font-bold text-[#7C3AED] mb-8">É a liderança sem método.</p>
            <CTAButton variant="outline" />
          </div>
        </div>
      </AnimatedSection>

      {/* ── BELIEF BREAKER ─────────────────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-[#0C0C0E] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.12)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(167,139,250,0.06)_0%,transparent_65%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel variant="dark">O Erro Mais Comum</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white text-balance max-w-3xl mx-auto">
              Por que treinamentos tradicionais não funcionam?
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Traditional */}
            <motion.div
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="bg-[#161616] rounded-2xl p-8 lg:p-10 border border-white/5"
            >
              <h3 className="text-xs font-semibold text-red-400 uppercase tracking-widest mb-8 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-red-500/15 flex items-center justify-center flex-shrink-0">
                  <X className="w-3.5 h-3.5" />
                </span>
                Abordagem tradicional
              </h3>
              <div className="space-y-5">
                {[
                  "Palestras motivacionais genéricas",
                  "Treinamentos de prateleira, sem contexto",
                  "Frases prontas sem aplicação real",
                  "Certificado vazio sem mudança comportamental"
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex items-center gap-4 text-white/35">
                    <X className="w-4 h-4 text-red-400/60 flex-shrink-0" />
                    <span className="line-through decoration-red-400/30">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* PDL */}
            <motion.div
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="bg-gradient-to-br from-[#7C3AED]/15 to-[#5B21B6]/8 rounded-2xl p-8 lg:p-10 border border-[#7C3AED]/25"
            >
              <h3 className="text-xs font-semibold text-[#A78BFA] uppercase tracking-widest mb-8 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#7C3AED]/25 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                Abordagem PDL
              </h3>
              <div className="space-y-5">
                {[
                  "Método estruturado e aplicável",
                  "Conteúdo ajustado à realidade da empresa",
                  "Prática com feedback real e contínuo",
                  "Acompanhamento e resultados mensuráveis"
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex items-center gap-4 text-white">
                    <Check className="w-4 h-4 text-[#A78BFA] flex-shrink-0" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="mt-14 text-center text-xl md:text-2xl font-bold text-white"
          >
            Liderança se desenvolve com{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C4B5FD] to-[#A78BFA]">
              método, prática e acompanhamento.
            </span>
          </motion.p>
        </div>
      </AnimatedSection>

      {/* ── WHAT IS PDL ────────────────────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-white" direction="left">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-center">

            {/* Left — Image */}
            <div className="order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/10">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-V7eIZSJnoP8HJzgypuQT4lm2OHcG6w.png"
                  alt="Equipe de líderes em reunião"
                  fill
                  className="object-cover object-center"
                />
                {/* Stats overlay */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-white/96 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-xl flex items-center justify-between">
                    {[
                      { value: "+500", label: "Líderes desenvolvidos" },
                      { value: "95%", label: "Satisfação" },
                      { value: "4.9", label: "Avaliação média" }
                    ].map(({ value, label }, i) => (
                      <div key={i} className={`text-center ${i > 0 ? "border-l border-black/8 pl-5" : ""}`}>
                        <p className="text-2xl font-extrabold text-[#7C3AED]">{value}</p>
                        <p className="text-xs text-[#64748B] font-medium">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Content */}
            <div className="order-1 lg:order-2">
              <SectionLabel>O Programa</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0A0A0A] mb-6 text-balance">
                O que é o PDL?
              </h2>
              <p className="text-lg text-[#475569] mb-6 leading-relaxed">
                O <strong className="text-[#0A0A0A]">PDL da HGS Academy</strong> é um programa estruturado para desenvolver líderes que precisam conduzir pessoas, tomar decisões, organizar a rotina e sustentar o crescimento da empresa.
              </p>

              {/* Callout */}
              <div className="border-l-4 border-[#7C3AED] bg-[#7C3AED]/5 rounded-r-2xl p-5 mb-8">
                <p className="text-[#0A0A0A] font-medium leading-relaxed">
                  O PDL não é um programa fechado. É{" "}
                  <span className="text-[#7C3AED] font-bold">modelável</span>{" "}
                  — adaptado à realidade da sua empresa e ao nível de maturidade dos seus líderes.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {["Conduzir pessoas", "Tomar decisões", "Organizar a rotina", "Sustentar crescimento"].map((item) => (
                  <span key={item} className="bg-[#F5F3FF] border border-[#7C3AED]/15 rounded-full px-4 py-2 text-sm font-semibold text-[#5B21B6]">
                    {item}
                  </span>
                ))}
              </div>

              <CTAButton />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ── CUSTOMIZATION / DIAGNOSTIC ─────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-[#FAFAFA]" direction="right">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-start">

            {/* Left — Text */}
            <div>
              <SectionLabel>Diferencial</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0A0A0A] mb-6 text-balance">
                Um programa construído para a sua realidade
              </h2>
              <p className="text-lg text-[#475569] mb-5 leading-relaxed">
                Antes de qualquer entrega, o PDL passa por um{" "}
                <strong className="text-[#0A0A0A]">diagnóstico prévio</strong> que avalia o momento da empresa, o nível de maturidade das lideranças, os principais gargalos e os objetivos estratégicos.
              </p>
              <p className="text-[#475569] mb-8 leading-relaxed">
                Com base nesse diagnóstico, o conteúdo é ajustado, as prioridades são definidas e o formato é modelado — validado junto ao corpo estratégico da empresa.
              </p>
              {/* Puzzle image */}
              <div className="relative rounded-3xl overflow-hidden aspect-video shadow-xl shadow-black/8">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9lztJfCmHteuAR725sZPOMq4x7cKdK.png"
                  alt="Processo de diagnóstico e customização do PDL"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Right — Stepper */}
            <div className="lg:sticky lg:top-28">
              <motion.div
                variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 lg:p-10 border border-black/5 shadow-xl"
              >
                <p className="text-xs font-semibold text-[#7C3AED] uppercase tracking-widest mb-8">Como funciona o diagnóstico</p>
                <div className="space-y-0">
                  {diagnosticSteps.map((step, i) => (
                    <motion.div key={i} variants={fadeInUp} className="flex gap-5 relative">
                      {/* Connector line */}
                      {i < diagnosticSteps.length - 1 && (
                        <div className="absolute left-[22px] top-14 bottom-0 w-px bg-gradient-to-b from-[#7C3AED]/40 to-[#7C3AED]/10 h-8" />
                      )}
                      <div className="flex-shrink-0">
                        <div className="w-11 h-11 rounded-2xl bg-[#7C3AED] flex items-center justify-center shadow-md shadow-[#7C3AED]/30">
                          <step.icon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div className={`pb-8 ${i === diagnosticSteps.length - 1 ? "pb-0" : ""}`}>
                        <span className="text-[10px] font-bold text-[#A78BFA] uppercase tracking-widest">{step.step}</span>
                        <h3 className="font-bold text-[#0A0A0A] mb-1">{step.title}</h3>
                        <p className="text-sm text-[#64748B] leading-relaxed">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <p className="mt-6 text-center font-bold text-[#0A0A0A]">
                Não é um pacote pronto.{" "}
                <span className="text-[#7C3AED]">É desenhado para funcionar na sua empresa.</span>
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ── WHAT LEADERS LEARN ─────────────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-[#0C0C0E] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.1)_0%,transparent_60%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-center">

            {/* Left — Content */}
            <div>
              <SectionLabel variant="dark">Desenvolvimento</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white mb-10 text-balance">
                O que seu líder aprende na prática
              </h2>

              <motion.div
                variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="space-y-3 mb-10"
              >
                {leaderSkills.map((skill, i) => (
                  <motion.div key={i} variants={fadeInUp}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#161616] border border-white/5 hover:border-[#7C3AED]/25 transition-all"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#7C3AED]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-[#A78BFA]" />
                    </span>
                    <span className="text-white font-medium">{skill}</span>
                  </motion.div>
                ))}
              </motion.div>

              <div className="mb-8">
                <p className="text-xl font-bold text-white">O foco não é motivar.</p>
                <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C4B5FD] to-[#A78BFA]">
                  É fazer funcionar.
                </p>
              </div>
              <CTAButton variant="secondary" />
            </div>

            {/* Right — Growth image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/40"
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wVX9XQMQl4TYPoWI9dx6wPLP86bFpr.png"
                alt="Crescimento e resultados através da liderança desenvolvida"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E]/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* ── TESTIMONIALS ───────────────────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel>Resultados</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#0A0A0A] text-balance max-w-3xl mx-auto">
              Quem passou pelo PDL sentiu a diferença
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-3xl">
              <motion.div
                className="flex"
                animate={{ x: `-${currentTestimonial * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {testimonials.map((t, i) => (
                  <div key={i} className="w-full flex-shrink-0 px-1">
                    <div className="bg-[#FAFAFA] rounded-3xl p-8 lg:p-12 border border-black/5 relative overflow-hidden">
                      <Quote className="absolute top-8 right-8 w-16 h-16 text-[#7C3AED] opacity-8" aria-hidden="true" />
                      <blockquote>
                        <p className="text-xl lg:text-2xl text-[#475569] italic leading-relaxed mb-8">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-[#7C3AED] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                            {t.author.charAt(0)}
                          </div>
                          <div>
                            <span className="block font-bold text-[#0A0A0A]">{t.author}</span>
                            <span className="text-sm text-[#64748B]">{t.role}</span>
                          </div>
                        </div>
                      </blockquote>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-7">
              <button
                onClick={() => setCurrentTestimonial(prev => Math.max(0, prev - 1))}
                disabled={currentTestimonial === 0}
                aria-label="Depoimento anterior"
                className="w-11 h-11 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#64748B] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    aria-label={`Ir para depoimento ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${currentTestimonial === i ? "bg-[#7C3AED] w-8" : "bg-black/15 w-2"}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrentTestimonial(prev => Math.min(testimonials.length - 1, prev + 1))}
                disabled={currentTestimonial === testimonials.length - 1}
                aria-label="Próximo depoimento"
                className="w-11 h-11 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#64748B] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="text-center mt-12">
            <CTAButton />
          </div>
        </div>
      </AnimatedSection>

      {/* ── FOR WHO / NOT FOR WHO ───────────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-center text-[#0A0A0A] mb-14 text-balance">
            O PDL é para você?
          </h2>

          <div className="grid md:grid-cols-2 gap-7 max-w-5xl mx-auto">
            {/* For */}
            <motion.div
              variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="bg-white border border-emerald-200 rounded-3xl p-8 lg:p-10 shadow-sm"
            >
              <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest mb-8">
                <Check className="w-3.5 h-3.5" />
                PDL é para
              </span>
              <div className="space-y-5">
                {[
                  "Empresas em crescimento que precisam de estrutura de liderança",
                  "Times que precisam ganhar autonomia e maturidade",
                  "Gestores que sentem que tudo passa por eles",
                  "Líderes recém-promovidos sem referência de gestão"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                    <span className="text-[#0A0A0A]">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Not for */}
            <motion.div
              variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white border border-red-200 rounded-3xl p-8 lg:p-10 shadow-sm"
            >
              <span className="inline-flex items-center gap-2 bg-red-50 text-red-600 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest mb-8">
                <X className="w-3.5 h-3.5" />
                PDL não é para
              </span>
              <div className="space-y-5">
                {[
                  "Quem busca palestra motivacional sem comprometimento",
                  "Quem não está disposto a mudar a forma de liderar",
                  "Empresas que não têm líderes formais identificados",
                  "Quem espera resultado sem envolvimento do time"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-50 flex items-center justify-center mt-0.5">
                      <X className="w-3.5 h-3.5 text-red-500" />
                    </span>
                    <span className="text-[#475569]">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <CTAButton />
          </div>
        </div>
      </AnimatedSection>

      {/* ── FINAL CTA + FORM ────────────────────────────────────────────────── */}
      <AnimatedSection className="py-24 lg:py-32 bg-[#0C0C0E] relative overflow-hidden">
        {/* Background: abstract network */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5E036ojN275yiDKIMy5VwWogJ1SW4z.png"
            alt=""
            fill
            className="object-cover object-center opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E]/95 via-[#0C0C0E]/70 to-[#0C0C0E]/95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-center">

            {/* Left — CTA text */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 border border-[#A78BFA]/20 bg-[#A78BFA]/8 rounded-full px-4 py-2 mb-8">
                <Sparkles className="w-4 h-4 text-[#A78BFA]" />
                <span className="text-[#A78BFA] text-xs font-semibold uppercase tracking-widest">Próximo passo</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mb-6 text-balance">
                <span className="text-white">Enquanto tudo depende de você,</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C4B5FD] to-[#A78BFA]">
                  o crescimento fica travado.
                </span>
              </h2>

              <p className="text-lg text-white/55 mb-4 leading-relaxed">
                O PDL prepara líderes, ajusta comportamento e cria autonomia — de forma personalizada para a realidade da sua empresa.
              </p>
              <p className="text-white/80 mb-10 font-medium">
                Se você chegou até aqui, o próximo passo é simples.
              </p>

              {/* Social proof avatars */}
              <div className="flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex -space-x-3">
                  {["A", "B", "C", "D", "E"].map((l, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED]/50 to-[#5B21B6]/30 border-2 border-[#0C0C0E] flex items-center justify-center text-white/70 text-xs font-bold">
                      {l}
                    </div>
                  ))}
                </div>
                <p className="text-white/45 text-sm">+500 líderes já passaram pelo programa</p>
              </div>
            </div>

            {/* Right — Form */}
            <div>
              <LeadForm
                id="form-final"
                title="Quero desenvolver a liderança da minha empresa"
                subtitle="Contato direto para diagnóstico e modelagem do programa."
                variant="dark"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="bg-[#080808] border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-36">
                <Image
                  src="/hgs-academy-logo.png"
                  alt="HGS Academy"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <span className="text-[10px] text-[#A78BFA] font-semibold uppercase tracking-widest border-l border-white/15 pl-3">PDL — Programa de Liderança</span>
            </div>
            <p className="text-xs text-white/30">© 2025 HGS Academy. Todos os direitos reservados.</p>
            <a href="#" className="text-xs text-white/30 hover:text-white/55 transition-colors">
              Política de Privacidade
            </a>
          </div>
        </div>
      </footer>

      {/* ── Mobile sticky CTA ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {showStickyHeader && (
          <motion.div
            initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 bg-white/96 backdrop-blur-md border-t border-black/5 md:hidden z-50 shadow-xl"
          >
            <button
              onClick={() => document.getElementById("form-hero")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full bg-[#7C3AED] text-white font-bold rounded-2xl py-4 text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              QUERO DESENVOLVER MEUS LÍDERES <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

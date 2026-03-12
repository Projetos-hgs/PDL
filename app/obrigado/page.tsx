"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { CheckCircle, ArrowRight, MessageCircle } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function ObrigadoContent() {
  const searchParams = useSearchParams()
  const [nome, setNome] = useState("")

  useEffect(() => {
    const n = searchParams.get("nome")
    if (n) setNome(decodeURIComponent(n))
  }, [searchParams])

  return (
    <main className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background network image */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5E036ojN275yiDKIMy5VwWogJ1SW4z.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-12"
        >
          <div className="relative h-10 w-40">
            <Image src="/hgs-academy-logo.png" alt="HGS Academy" fill className="object-contain" />
          </div>
        </motion.div>

        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-8"
        >
          <div className="w-24 h-24 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/30 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-[#A78BFA]" strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight text-balance">
            {nome ? `${nome}, recebemos` : "Recebemos"} seu contato!
          </h1>
          <p className="text-lg text-white/60 mb-10 leading-relaxed max-w-lg mx-auto">
            Nossa equipe especializada vai analisar o perfil da sua empresa e entrar em contato em até{" "}
            <span className="text-[#A78BFA] font-semibold">1 dia útil</span> para conversar sobre o PDL.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
        >
          {[
            { step: "01", title: "Recebemos seus dados", desc: "Sua solicitação foi registrada com sucesso." },
            { step: "02", title: "Análise de perfil", desc: "Avaliamos o fit do programa com sua empresa." },
            { step: "03", title: "Contato direto", desc: "Um especialista entra em contato via WhatsApp ou e-mail." },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white/5 border border-white/8 rounded-2xl p-5 text-left"
            >
              <span className="text-[#7C3AED] text-xs font-bold uppercase tracking-widest block mb-2">
                Passo {item.step}
              </span>
              <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/5500000000000?text=Olá!%20Acabei%20de%20preencher%20o%20formulário%20do%20PDL%20e%20gostaria%20de%20saber%20mais."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#22c55e] text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:scale-105 text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Falar pelo WhatsApp agora
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white/70 text-sm transition-colors"
          >
            Voltar para o início <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 mt-16 text-white/20 text-xs"
      >
        © {new Date().getFullYear()} HGS Academy. Todos os direitos reservados.
      </motion.p>
    </main>
  )
}

export default function ObrigadoPage() {
  return (
    <Suspense>
      <ObrigadoContent />
    </Suspense>
  )
}

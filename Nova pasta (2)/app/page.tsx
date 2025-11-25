"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { Phone, Instagram, Play, Volume2 } from "lucide-react"

export default function DJGuedesPage() {
  const whatsappNumber = "5516997956109"
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de fazer um orçamento para um evento.`
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-hidden noise-bg">
      {/* Scan line effect */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <div className="absolute w-full h-[2px] bg-red-500/20 animate-scan" />
      </div>

      {/* Dynamic gradient background that follows mouse */}
      <div
        className="fixed inset-0 opacity-30 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(220, 38, 38, 0.4) 0%, transparent 50%)`,
        }}
      />

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Top marquee */}
      <div className="fixed top-0 left-0 right-0 bg-red-600 py-2 z-40 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-8 text-sm font-bold tracking-[0.3em] uppercase">
              DJ GUEDES ORIGINAL • CONTRATE AGORA • (16) 99795-6109 •
            </span>
          ))}
        </div>
      </div>

      {/* Main hero section */}
      <section className="relative min-h-screen flex items-center justify-center pt-12">
        {/* Giant typography background */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden select-none">
          <h1 className="text-[25vw] font-black text-stroke opacity-20 tracking-tighter">GUEDES</h1>
        </div>

        {/* Main image with glitch effect on hover */}
        <div
          className="relative z-10 w-full max-w-lg mx-auto px-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={`relative ${isHovered ? "animate-glitch" : ""}`}>
            {/* Red glow behind image */}
            <div className="absolute inset-0 bg-red-600 blur-3xl opacity-30 scale-75" />

            {/* Main image */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/whatsapp-20image-202025-11-25-20at-2000.jpeg"
                alt="DJ Guedes"
                fill
                className="object-cover object-top"
                priority
              />

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

              {/* Glitch color layers */}
              {isHovered && (
                <>
                  <div
                    className="absolute inset-0 bg-red-500 mix-blend-multiply opacity-50"
                    style={{ transform: "translateX(-3px)" }}
                  />
                  <div
                    className="absolute inset-0 bg-cyan-500 mix-blend-multiply opacity-50"
                    style={{ transform: "translateX(3px)" }}
                  />
                </>
              )}
            </div>
          </div>

          {/* Info overlay on image */}
          <div className="absolute bottom-8 left-8 right-8 z-20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-xs tracking-[0.3em] uppercase text-red-500 font-medium">
                Disponível para eventos
              </span>
            </div>
          </div>
        </div>

        {/* Side decorative elements */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-20">
          <div className="w-px h-32 bg-gradient-to-b from-transparent via-red-500 to-transparent" />
          <span className="text-xs tracking-[0.3em] uppercase -rotate-90 origin-center whitespace-nowrap text-muted-foreground">
            Since 2020
          </span>
          <div className="w-px h-32 bg-gradient-to-b from-transparent via-red-500 to-transparent" />
        </div>

        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-20">
          <a
            href="https://instagram.com"
            className="p-3 border border-border hover:border-red-500 hover:bg-red-500/10 transition-all"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <div className="w-px h-16 bg-border" />
          <span className="text-xs tracking-[0.3em] -rotate-90 origin-center text-muted-foreground">FOLLOW</span>
        </div>
      </section>

      {/* Name section with massive typography */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center">
            <span className="text-xs tracking-[0.5em] uppercase text-red-500 mb-4">O ORIGINAL</span>
            <h2 className="text-[15vw] md:text-[12vw] font-black leading-none tracking-tighter text-center">
              <span className="text-white">DJ</span>
              <br />
              <span className="text-red-600">GUEDES</span>
            </h2>
          </div>
        </div>

        {/* Decorative lines */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between px-8 pointer-events-none">
          <div className="w-1/4 h-px bg-gradient-to-r from-transparent to-red-500/50" />
          <div className="w-1/4 h-px bg-gradient-to-l from-transparent to-red-500/50" />
        </div>
      </section>

      {/* Services bento grid */}
      <section className="px-4 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Large card */}
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-secondary p-8 flex flex-col justify-end min-h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-8 left-8 flex items-center gap-3">
                <Play className="w-8 h-8 text-red-500" />
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Sets ao vivo</span>
              </div>
              <div className="relative z-10">
                <span className="text-red-500 text-sm tracking-[0.2em] uppercase mb-2 block">01</span>
                <h3 className="text-4xl md:text-5xl font-bold mb-4">Festas & Baladas</h3>
                <p className="text-muted-foreground max-w-md">
                  Sets personalizados que transformam qualquer festa em uma experiência inesquecível.
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl group-hover:scale-150 transition-transform duration-700" />
            </div>

            {/* Smaller cards */}
            <div className="relative group overflow-hidden bg-secondary p-6 flex flex-col justify-end min-h-[190px]">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="text-red-500 text-sm tracking-[0.2em] uppercase mb-2">02</span>
              <h3 className="text-2xl font-bold mb-2">Casamentos</h3>
              <p className="text-muted-foreground text-sm">Trilha sonora perfeita para seu grande dia.</p>
            </div>

            <div className="relative group overflow-hidden bg-secondary p-6 flex flex-col justify-end min-h-[190px]">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="text-red-500 text-sm tracking-[0.2em] uppercase mb-2">03</span>
              <h3 className="text-2xl font-bold mb-2">Corporativos</h3>
              <p className="text-muted-foreground text-sm">Profissionalismo e qualidade para sua empresa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="relative py-32 px-4 overflow-hidden">
        {/* Background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-5">
          <span className="text-[30vw] font-black tracking-tighter">CALL</span>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="text-xs tracking-[0.5em] uppercase text-red-500 mb-8 block">Entre em contato</span>

          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            FAÇA SEU
            <br />
            <span className="text-red-600">ORÇAMENTO</span>
          </h2>

          <p className="text-muted-foreground text-lg mb-12 max-w-lg mx-auto">
            Garanta o DJ Guedes no seu próximo evento. Atendemos toda a região.
          </p>

          {/* Phone number display */}
          <div className="mb-12">
            <span className="text-4xl md:text-6xl font-black tracking-wider text-white">
              (16) <span className="text-red-600">99795-6109</span>
            </span>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white px-12 py-5 font-bold tracking-wider uppercase transition-all animate-pulse-glow"
            >
              <Phone className="w-5 h-5" />
              <span>WhatsApp</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 border-2 border-white/20 hover:border-red-500 text-white px-12 py-5 font-bold tracking-wider uppercase transition-all"
            >
              <Instagram className="w-5 h-5" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bottom marquee */}
      <div className="border-t border-border py-6 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-8 text-6xl md:text-8xl font-black text-muted/30 tracking-tighter">
              GUEDES •
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-muted-foreground text-sm">© 2025 DJ Guedes Original</span>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Volume2 className="w-4 h-4 text-red-500" />
            <span>O som que faz a diferença</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

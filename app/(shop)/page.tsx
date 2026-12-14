'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRef, useState, useEffect } from 'react'
import TarjetaProducto from '@/components/TarjetaProducto'
import FlameLines from '@/components/FlameLines'
import { useIdioma } from '@/lib/idioma-store'
import ContadorEvento from '@/components/ContadorEvento'
import { supabase } from '@/lib/supabase'
import { Producto } from '@/types'

export default function Home() {
  const { t } = useIdioma()
  const th = t.home
  const videoRef = useRef<HTMLVideoElement>(null)
  const [destacados, setDestacados] = useState<Producto[]>([])
  const [nuevos, setNuevos] = useState<Producto[]>([])
  const [productosConVariantes, setProductosConVariantes] = useState<Set<string>>(new Set())

  useEffect(() => {
    Promise.all([
      supabase.from('productos').select('*').eq('activo', true),
      supabase.from('badges').select('id, nombre'),
      supabase.from('producto_variantes').select('producto_id'),
    ]).then(([{ data: prods }, { data: bdgs }, { data: vars }]) => {
      const todos = (prods as Producto[]) ?? []
      const badges = (bdgs ?? []) as { id: string; nombre: string }[]
      const idMasVendido = badges.find((b) => b.nombre.toLowerCase().includes('vendido'))?.id
      const idNuevo = badges.find((b) => b.nombre.toLowerCase().includes('nuevo') || b.nombre.toLowerCase().includes('nou'))?.id
      const alfa = (a: Producto, b: Producto) => a.nombre.localeCompare(b.nombre, 'es')
      setDestacados(todos.filter((p) => p.badge === idMasVendido).sort(alfa).slice(0, 2))
      setNuevos(todos.filter((p) => p.badge === idNuevo).sort(alfa).slice(0, 2))
      setProductosConVariantes(new Set((vars ?? []).map((v: { producto_id: string }) => v.producto_id)))
    })
  }, [])

  return (
    <div className="bg-[#4F1A2A]" style={{ fontFamily: "'Figtree', 'Jost', sans-serif" }}>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[80vh] mt-6 flex flex-col bg-[#4F1A2A] overflow-hidden">

        {/* Halo cálido izquierda — como en la portada Fausta */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 55% 80% at 8% 50%, rgba(251,132,102,0.22) 0%, transparent 68%)' }}
        />

        {/* Llamas — solo izquierda */}
        <div className="absolute left-0 top-0 h-full w-48 flex items-start justify-center z-20">
          <FlameLines width={180} height={900} amp={36} waves={1.3} gap={20} ph={0} opacity={0.6} />
        </div>

        {new Date() < new Date('2026-04-24T00:00:00') ? (
          <>
            <Image src="/sant_jordi_02.jpg" alt="Sant Jordi" fill className="object-cover opacity-55" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4F1A2A]/80 via-[#4F1A2A]/30 to-transparent" />
          </>
        ) : new Date() < new Date('2026-05-04T00:00:00') ? (
          <>
            <video
              ref={videoRef}
              src="https://sesuurpjtjcegcqupetq.supabase.co/storage/v1/object/public/productos/dia_de_la_madre.mp4"
              autoPlay loop muted playsInline
              onCanPlay={() => { if (videoRef.current) videoRef.current.playbackRate = 0.5 }}
              className="absolute inset-0 w-full h-full object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-[#4F1A2A]/20" />
          </>
        ) : (
          <>
            <Image src="/todas_las_velas.jpg" alt="Llum & Glow" fill className="object-cover opacity-55" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4F1A2A]/80 via-[#4F1A2A]/30 to-transparent" />
          </>
        )}

        {/* Contador */}
        <div className="relative z-30 bg-[#4F1A2A]/60 backdrop-blur-sm">
          <ContadorEvento />
        </div>

        {/* Texto hero */}
        <div className="relative z-30 flex-1 flex items-center justify-center text-center text-[#F6ECE3] px-6">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-['Bagel_Fat_One'] text-4xl md:text-6xl leading-tight mb-4 md:whitespace-nowrap">
              {th.heroTitulo}
            </h1>
            <p className="text-[#E8B4A2] text-sm leading-relaxed mb-6 max-w-md mx-auto">
              {th.heroTexto}
            </p>
            <Link
              href="/colecciones"
              className="inline-block bg-[#FB8466] text-[#4F1A2A] hover:bg-[#F6ECE3] text-[11px] uppercase tracking-widest font-semibold px-12 py-4 transition-all duration-300"
            >
              {th.descubrir}
            </Link>
          </div>
        </div>

        {/* Chevron */}
        <button
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce text-[#FB8466] drop-shadow-lg cursor-pointer"
          aria-label="Scroll down"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </section>

      {/* ── MÁS VENDIDOS + NUEVAS ────────────────────────── */}
      <section className="relative max-w-7xl mx-auto px-6 py-16 overflow-hidden">

        {/* Llamas — solo izquierda, muy sutiles */}
        <div className="absolute left-0 top-0 h-full w-24 flex items-center justify-center pointer-events-none">
          <FlameLines width={80} height={700} n={2} amp={14} waves={1.4} gap={12} ph={0.8} opacity={0.2} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Más vendidos */}
          <div>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#FB8466] mb-2">{th.losFavoritos}</p>
                <h2 className="font-['Bagel_Fat_One'] text-4xl text-[#F6ECE3]">{th.masVendidos}</h2>
              </div>
              <Link href="/tienda" className="text-[11px] uppercase tracking-widest text-[#E8B4A2] border-b border-[#E8B4A2] pb-0.5 hover:text-[#FB8466] hover:border-[#FB8466] transition-colors hidden md:block">
                {th.verTodos}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10">
              {destacados.slice(0, 2).map((p) => (
                <TarjetaProducto key={p.id} producto={p} tieneVariantes={productosConVariantes.has(p.id)} />
              ))}
            </div>
          </div>

          {/* Nuevas incorporaciones */}
          <div>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#FB8466] mb-2">{th.recienLlegadas}</p>
                <h2 className="font-['Bagel_Fat_One'] text-4xl text-[#F6ECE3]">{th.nuevasIncorporaciones}</h2>
              </div>
              <Link href="/tienda" className="text-[11px] uppercase tracking-widest text-[#E8B4A2] border-b border-[#E8B4A2] pb-0.5 hover:text-[#FB8466] hover:border-[#FB8466] transition-colors hidden md:block">
                {th.verTodas}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10">
              {nuevos.slice(0, 2).map((p) => (
                <TarjetaProducto key={p.id} producto={p} tieneVariantes={productosConVariantes.has(p.id)} />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── BANNER CENTRAL ───────────────────────────────── */}
      <section className="mt-2 mb-16 bg-[#6a2a3c] py-14 px-6 text-center relative overflow-hidden">
        {/* Halo + llamas izquierda en el banner */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 40% 90% at 6% 50%, rgba(251,132,102,0.15) 0%, transparent 65%)' }}
        />
        <div className="absolute left-0 top-0 h-full w-20 flex items-start justify-center pointer-events-none">
          <FlameLines width={70} height={280} n={2} amp={12} waves={1.3} gap={10} ph={1.2} opacity={0.3} />
        </div>
        <div className="relative z-10">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#FB8466] mb-4">{th.nuestraPromesa}</p>
          <h2 className="font-['Bagel_Fat_One'] text-4xl md:text-5xl text-[#F6ECE3] max-w-2xl mx-auto leading-tight mb-12">
            {th.ingredientesPuros}
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-20">
            {th.stats.map(({ valor, etiqueta }) => (
              <div key={etiqueta} className="text-center">
                <p className="font-['Bagel_Fat_One'] text-4xl text-[#FB8466] mb-1">{valor}</p>
                <p className="text-[10px] uppercase tracking-widest text-[#E8B4A2]">{etiqueta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HISTORIA DE MARCA ────────────────────────────── */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-80 md:h-auto min-h-[400px] bg-[#6a2a3c]">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/0/01/Scented_candle_candlelight.jpg"
            alt="Taller artesanal llum & glow"
            fill
            className="object-cover opacity-70"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="bg-[#3d0f1c] text-[#F6ECE3] flex items-center justify-center px-10 md:px-16 py-16 relative overflow-hidden">
          {/* Halo + llama izquierda del panel */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 50% 70% at 5% 45%, rgba(251,132,102,0.18) 0%, transparent 65%)' }}
          />
          <div className="absolute left-0 top-0 h-full w-16 flex items-start justify-center pointer-events-none">
            <FlameLines width={60} height={500} n={2} amp={10} waves={1.5} gap={10} ph={1.0} opacity={0.4} />
          </div>
          <div className="max-w-sm relative z-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#FB8466] mb-5">{th.elOrigen}</p>
            <h2 className="font-['Bagel_Fat_One'] text-4xl leading-tight mb-6">
              {th.historiaSubtitulo}
            </h2>
            <p className="text-[#d4a89a] text-sm leading-relaxed mb-5">
              {th.historiaPar1}
            </p>
            <p className="text-[#d4a89a] text-sm leading-relaxed mb-8">
              {th.historiaPar2}
            </p>
            <Link
              href="/nosotros"
              className="text-[11px] uppercase tracking-widest text-[#F6ECE3] border-b border-[#F6ECE3] pb-0.5 hover:text-[#FB8466] hover:border-[#FB8466] transition-colors"
            >
              {th.leerHistoria}
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}

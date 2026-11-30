"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"

type CertificateCardProps = {
  title: string
  issuer: string
  src: string
}

export default function CertificateCard({ title, issuer, src }: CertificateCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnEscape)
    closeButton.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", closeOnEscape)
      previousFocus?.focus()
    }
  }, [isOpen])

  return (
    <>
      <article className="group overflow-hidden rounded-[18px] border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-line2">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Preview certificate: ${title}`}
          className="block w-full text-left"
        >
          <span className="relative block aspect-[4/3] overflow-hidden bg-black/20">
            <Image
              src={src}
              alt={`${title} certificate`}
              fill
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
              className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </span>
          <span className="block p-5">
            <span className="block text-[14px] font-medium leading-[1.45] text-tx">{title}</span>
            <span className="mt-2 block font-mono text-[11px] text-tx3">{issuer}</span>
            <span className="mt-4 inline-block text-[12px] text-accent">Click to preview</span>
          </span>
        </button>
      </article>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} certificate preview`}
            className="relative w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButton}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close certificate preview"
              className="absolute -top-12 right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white/10"
            >
              <X size={20} />
            </button>
            <div className="relative h-[min(78vh,900px)] w-full">
              <Image
                src={src}
                alt={`${title} certificate`}
                fill
                sizes="95vw"
                unoptimized
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/75">{title} · {issuer}</p>
          </div>
        </div>
      ) : null}
    </>
  )
}

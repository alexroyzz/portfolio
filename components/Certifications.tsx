import { certifications } from "@/data/site"
import CertificateCard from "./CertificateCard"
import Reveal from "./Reveal"

export default function Certifications() {
  return (
    <section id="certifications" className="section border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 className="eyebrow">Certifications</h2>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certificate, i) => (
            <Reveal key={certificate.title} delay={i * 0.04}>
              <CertificateCard {...certificate} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

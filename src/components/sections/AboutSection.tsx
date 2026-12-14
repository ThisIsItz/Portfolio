import { Download, Lightbulb, Table, Target } from 'lucide-react'
import cvPdf from '@/assets/Itziar-Urbieta-CV.pdf'
import { AboutFeatureCard } from '@/components/common/AboutFeatureCard'
import { SectionHeading } from '@/components/common/SectionHeading'

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading prefix="About" highlight="Me" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <h3 className="text-2xl font-semibold">
              Shipping products that teams rely on every day
            </h3>
            <p className="text-muted-foreground">
              In 8+ years building SaaS products, I've worked on everything
              from large sales platforms to data-heavy dashboards and no-code
              tools. Most recently I worked as a product engineer at a
              startup, making product decisions with the CEO, designers and
              customers. Outside work, I design, build and
              publish my own Android apps end to end, one of them with 500+
              downloads.
            </p>

            <p className="text-muted-foreground">
              I'm careful, detail-oriented, and comfortable owning a problem
              from requirements to release. Today I use AI coding tools like
              Claude Code and GitHub Copilot to move faster, while the key
              decisions stay mine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="brand-button">
                Get In Touch
              </a>
              <a
                href={cvPdf}
                download
                className="font-grotesk flex items-center justify-center gap-2 px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                <Download className="size-4" />
                Download CV
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <AboutFeatureCard
              icon={Table}
              title="Complex Data & Dashboards"
              description="Building data-heavy interfaces: complex tables, filters, and admin workflows for large, real-world datasets."
            />

            <AboutFeatureCard
              icon={Lightbulb}
              title="Product Thinking"
              description="Deciding what to build with founders, designers and customers, then measuring whether it worked."
            />

            <AboutFeatureCard
              icon={Target}
              title="End-to-End Ownership"
              description="From building almost everything in a small team to owning product areas on a senior team, across sales, inventory, reporting and payments. Most recently, I shared ownership of a whole product with its founding engineer."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

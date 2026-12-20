import { experiences } from "@/data/experiences"
import Reveal from "@/components/motion/Reveal"
import ExperienceIndex from "@/components/home/ExperienceIndex"
import ProjectsDesk from "@/components/home/ProjectsDesk"

const expItems = experiences.map(({ slug, title, company, period, tag }) => ({ slug, title, company, period, tag }))

export default function Home() {
	return (
		<main>
			{/* Hero */}
			<section className="hero container">
				<div>
					<Reveal as="h1" lines className="display-xl">
						Faye Lin
					</Reveal>
					<Reveal delay={0.12}>
						<p className="body-lg" style={{ marginTop: 32, maxWidth: "52ch" }}>
							I&rsquo;m a third-year at UC Berkeley studying economics and data
							science. I build tools that make hard-to-reach information accessible,
							such as lease terms, rent comps, and game data.
						</p>
					</Reveal>
				</div>

				<Reveal delay={0.3} className="hero-facts">
					<div className="hero-fact">
						<p className="label">Located</p>
						<p>Berkeley, California</p>
					</div>
					<div className="hero-fact">
						<p className="label">Studying</p>
						<p>
							BA Economics, BA Data Science
							<br />
							Expected May 2028
						</p>
					</div>
					<div className="hero-fact">
						<p className="label">Currently</p>
						<p>
							Founder
							<br />
							CompLens
						</p>
					</div>
					<div className="hero-fact">
						<p className="label">Find me</p>
						<div className="hero-fact-links">
							<a href="https://www.linkedin.com/in/fayelin-aqua" target="_blank" rel="noopener noreferrer" className="link-underline">
								LinkedIn &#8599;
							</a>
							<a href="https://github.com/flinlabs" target="_blank" rel="noopener noreferrer" className="link-underline">
								GitHub &#8599;
							</a>
							<a href="/FayeLin_Resume.pdf" download className="link-underline">
								Resume &#8595;
							</a>
						</div>
					</div>
				</Reveal>
			</section>

			{/* Experience — first, most recent first */}
			<section className="section container" id="experience" style={{ paddingTop: "clamp(48px, 6vw, 80px)" }}>
				<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 }}>
					<Reveal>
						<p className="label">Experience</p>
					</Reveal>
					<Reveal delay={0.1}>
						<span className="label">2022 &rarr; 2026</span>
					</Reveal>
				</div>
				<Reveal delay={0.05}>
					<ExperienceIndex items={expItems} />
				</Reveal>
			</section>

			{/* Projects — the desk */}
			<section className="section container" id="projects">
				<div style={{ marginBottom: "clamp(36px, 5vw, 64px)" }}>
					<Reveal as="h2" lines className="display-lg">
						Projects
					</Reveal>
				</div>
				<ProjectsDesk />
			</section>
		</main>
	)
}

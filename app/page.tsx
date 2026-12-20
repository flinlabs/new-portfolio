import Reveal from "@/components/motion/Reveal"
import WorkIndex from "@/components/home/WorkIndex"
import { TransitionLink } from "@/components/motion/PageTransition"
import { selectedWork } from "@/lib/work"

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
						<p>Founder of CompLens</p>
						<p style={{ marginTop: 6, maxWidth: "30ch", textWrap: "balance" }}>Leading a cohort of student entrepreneurs at UC Berkeley SCET</p>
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

			{/* Selected work: top internships and projects */}
			<section className="section container" id="work" style={{ paddingTop: "clamp(48px, 6vw, 80px)" }}>
				<Reveal>
					<p className="label" style={{ marginBottom: 28 }}>
						Selected work
					</p>
				</Reveal>
				<Reveal delay={0.05}>
					<WorkIndex items={selectedWork} />
				</Reveal>
				<Reveal delay={0.1}>
					<div className="work-more">
						<TransitionLink href="/experience" className="link-underline">
							All experience &rarr;
						</TransitionLink>
						<TransitionLink href="/projects" className="link-underline">
							All projects &rarr;
						</TransitionLink>
					</div>
				</Reveal>
			</section>
		</main>
	)
}

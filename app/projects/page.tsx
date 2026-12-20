import type { Metadata } from "next"
import Image from "next/image"
import { projects } from "@/data/projects"
import Reveal from "@/components/motion/Reveal"
import { TransitionLink } from "@/components/motion/PageTransition"

export const metadata: Metadata = { title: "Projects" }

const pastels = ["var(--lav)", "var(--powder)", "var(--butter)", "var(--mint)", "var(--blush)"]

// pinned per project so colors survive reordering; ESRT work reads mint
// (matching its experience row), WAL-SEA powder blue
const slugWash: Record<string, string> = {
	complens: "var(--lav)",
	"lease-intelligence": "var(--mint)",
	"morimens-team-builder": "var(--sand)",
	characters: "var(--blush)",
	candi: "var(--butter)",
	walsea: "var(--powder)",
	"urchin-camera": "var(--blush)",
}

// Wide, horizontal cards. In three columns both span two columns, which with
// five regular cards fills three full rows (2+1, 1+2, 1+1+1). In two columns
// only the lead card spans, which keeps the rows full there too.
const features: Record<string, string> = {
	complens: "project-cell is-feature is-lead",
	"lease-intelligence": "project-cell is-feature",
}

const featureClass = (slug: string) => features[slug] ?? "project-cell"

export default function ProjectsPage() {
	return (
		<main className="container" style={{ minHeight: "70dvh" }}>
			<div className="page-head">
				<Reveal as="h1" lines className="display-lg">
					Projects
				</Reveal>
			</div>
			<div className="project-grid">
				{projects.map((p, i) => (
					<Reveal key={p.slug} delay={i * 0.06} className={featureClass(p.slug)}>
						<TransitionLink
							href={`/projects/${p.slug}`}
							className="project-card"
							style={{ "--wash": slugWash[p.slug] ?? pastels[i % pastels.length] } as React.CSSProperties}
						>
							<span className="card-inner">
								<span className="card-wash" aria-hidden="true" />
								{(p.cover ?? p.images?.[0]) ? (
									<Image
										src={(p.cover ?? p.images?.[0])!}
										alt={p.title}
										width={800}
										height={600}
										className="card-photo"
										sizes={features[p.slug] ? "(max-width: 700px) 92vw, (max-width: 1100px) 92vw, 40vw" : "(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw"}
									/>
								) : (
									p.thumbnail && <Image src={p.thumbnail} alt="" width={40} height={40} className="card-logo" />
								)}
								<h2>{p.title}</h2>
								<p>{p.summary}</p>
								<span className="card-meta">
									<span>{p.period}</span>
									<span>&#8599;</span>
								</span>
							</span>
						</TransitionLink>
					</Reveal>
				))}
			</div>
			<div style={{ paddingBottom: "clamp(88px, 10vw, 150px)" }} />
		</main>
	)
}

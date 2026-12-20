import { projects } from "@/data/projects"
import { notFound } from "next/navigation"
import Image from "next/image"
import TagChips from "@/components/TagChips"
import ArtGallery from "@/components/ArtGallery"
import Reveal from "@/components/motion/Reveal"
import { TransitionLink } from "@/components/motion/PageTransition"

export function generateStaticParams() {
	return projects.map(p => ({ slug: p.slug }))
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	const index = projects.findIndex(p => p.slug === slug)
	if (index === -1) notFound()
	const project = projects[index]
	const next = projects[(index + 1) % projects.length]
	const hasDemo = slug === "lease-intelligence"
	const cover = project.cover ?? project.images?.[0]

	return (
		<main className="container">
			{/* On the demo page the aside spans only the header and overview and does
			    not stick, so the full-width demo below it has the whole row. */}
			<div className={hasDemo ? "detail detail-has-wide" : "detail"}>
				<div className="page-head">
					<Reveal>
						<TransitionLink href="/projects" className="back-link">
							<span aria-hidden="true">&larr;</span> Projects
						</TransitionLink>
					</Reveal>
					<Reveal delay={0.05}>
						<TagChips tag={project.tag} />
					</Reveal>
					<Reveal as="h1" lines className="display-lg" delay={0.1} style={{ marginTop: 24 }}>
						{project.title}
					</Reveal>
					{project.subtitle && (
						<Reveal delay={0.2}>
							<p className="page-head-sub">{project.subtitle}</p>
						</Reveal>
					)}
				</div>

				<aside className="detail-aside" aria-label="Details">
					<Reveal delay={0.15} className="detail-top">
						{cover && (
							<div className="detail-photo">
								<span className="snap-tape snap-tape-l" aria-hidden="true" />
								<span className="snap-tape snap-tape-r" aria-hidden="true" />
								<Image src={cover} alt="" width={800} height={600} sizes="(max-width: 1100px) 90vw, 330px" />
							</div>
						)}
						<dl className="detail-facts">
							<div>
								<dt>When</dt>
								<dd>{project.period}</dd>
							</div>
							{project.location && (
								<div>
									<dt>Where</dt>
									<dd>{project.location}</dd>
								</div>
							)}
							{project.links && project.links.length > 0 && (
								<div>
									<dt>Links</dt>
									<dd className="detail-links">
										{project.links.map(link => (
											<a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="link-underline">
												{link.label} &#8599;
											</a>
										))}
									</dd>
								</div>
							)}
						</dl>
					</Reveal>
					{(project.awards || project.tech) && (
						<Reveal delay={0.2} className="detail-extra">
							<dl className="detail-facts">
								{project.awards && (
									<div>
										<dt>Awards</dt>
										<dd>
											<ul className="detail-list">
												{project.awards.split(/\s*·\s*/).map(a => (
													<li key={a}>{a}</li>
												))}
											</ul>
										</dd>
									</div>
								)}
								{project.tech && (
									<div>
										<dt>Stack</dt>
										<dd className="detail-chips">
											{project.tech
												.replace(/\.$/, "")
												.split(/,\s*(?:and\s+)?/)
												.map(t => (
													<span key={t} className="chip">
														{t}
													</span>
												))}
										</dd>
									</div>
								)}
							</dl>
						</Reveal>
					)}
				</aside>

				<div className="article">
					<Reveal className="article-section">
						<h2>Overview</h2>
						{project.overview.split("\n\n").map((para, i) => (
							<p key={i}>{para}</p>
						))}
					</Reveal>

					{hasDemo && (
						<Reveal className="article-section is-wide">
							<h2>Demo</h2>
							<p>
								This is the real app, running in your browser on fabricated data. Every tenant, address,
								and figure is invented. Ask a question, or open the dashboard and click a lease to see its
								abstract.
							</p>
							<div className="demo-frame">
								<iframe
									src="/lease-intelligence-demo/index.html"
									title="Lease Intelligence sandbox demo"
									className="demo-embed"
									loading="lazy"
								/>
								<div className="demo-embed-foot">
									<span>sandbox demo &middot; dummy data &middot; no backend</span>
									<a href="/lease-intelligence-demo/index.html" target="_blank" rel="noopener noreferrer" className="link-underline">
										Open full screen &#8599;
									</a>
								</div>
							</div>
						</Reveal>
					)}

					{project.gallery?.map(section => (
						<Reveal key={section.title} className="article-section">
							<h2>{section.title}</h2>
							{section.body.map((para, i) => (
								<p key={i}>{para}</p>
							))}
							<ArtGallery images={section.images} context={section.title} />
						</Reveal>
					))}

					{project.problem && (
						<Reveal className="article-section">
							<h2>Problem</h2>
							<p>{project.problem}</p>
						</Reveal>
					)}

					{project.approach && (
						<Reveal className="article-section">
							<h2>Approach</h2>
							<ul className="article-list">
								{project.approach.map(a => (
									<li key={a}>{a}</li>
								))}
							</ul>
						</Reveal>
					)}

					{project.outcomes && (
						<Reveal className="article-section">
							<h2>Results</h2>
							<ul className="article-list">
								{project.outcomes.map(o => (
									<li key={o}>{o}</li>
								))}
							</ul>
						</Reveal>
					)}

					{project.images && project.images.length > 0 && !hasDemo && !project.gallery && (
						<Reveal className="article-section detail-shots">
							{project.images.map(src => (
								<div key={src} className="detail-shot">
									<Image src={src} alt={project.title} width={1600} height={1200} sizes="(max-width: 1100px) 92vw, 820px" style={{ width: "100%", height: "auto", display: "block" }} />
								</div>
							))}
						</Reveal>
					)}
				</div>
			</div>

			<TransitionLink href={`/projects/${next.slug}`} className="next-link">
				<span className="label" style={{ display: "block", marginBottom: 12 }}>
					Next project
				</span>
				<span className="next-link-title">{next.title} &#8599;</span>
			</TransitionLink>
		</main>
	)
}

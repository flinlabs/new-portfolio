import { experiences } from "@/data/experiences"
import { notFound } from "next/navigation"
import Image from "next/image"
import TagChips from "@/components/TagChips"
import Reveal from "@/components/motion/Reveal"
import { TransitionLink } from "@/components/motion/PageTransition"

export function generateStaticParams() {
	return experiences.map(e => ({ slug: e.slug }))
}

export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	const index = experiences.findIndex(e => e.slug === slug)
	if (index === -1) notFound()
	const exp = experiences[index]
	const next = experiences[(index + 1) % experiences.length]

	return (
		<main className="container">
			<div className="detail">
				<div className="page-head">
					<Reveal>
						<TransitionLink href="/experience" className="back-link">
							<span aria-hidden="true">&larr;</span> Experience
						</TransitionLink>
					</Reveal>
					<Reveal delay={0.05}>
						<TagChips tag={exp.tag} />
					</Reveal>
					<Reveal as="h1" lines className="display-lg" delay={0.1} style={{ marginTop: 24 }}>
						{exp.company}
					</Reveal>
					<Reveal delay={0.2}>
						<p className="page-head-sub">{exp.title}</p>
					</Reveal>
				</div>

				<aside className="detail-aside" aria-label="Details">
					<Reveal delay={0.15} className="detail-top">
						<div className="detail-photo">
							<span className="snap-tape snap-tape-l" aria-hidden="true" />
							<span className="snap-tape snap-tape-r" aria-hidden="true" />
							<Image src={`/${exp.slug}-photo.jpg`} alt="" width={800} height={600} sizes="(max-width: 1100px) 90vw, 320px" priority />
						</div>
						<dl className="detail-facts">
							<div>
								<dt>When</dt>
								<dd>{exp.period}</dd>
							</div>
							{(exp.website || exp.related) && (
								<div>
									<dt>Links</dt>
									<dd className="detail-links">
										{exp.related && (
											<TransitionLink href={exp.related.href} className="link-underline">
												{exp.related.label} project &rarr;
											</TransitionLink>
										)}
										{exp.website && (
											<a href={exp.website} target="_blank" rel="noopener noreferrer" className="link-underline">
												{exp.websiteLabel} &#8599;
											</a>
										)}
									</dd>
								</div>
							)}
						</dl>
					</Reveal>
					{exp.skills && exp.skills.length > 0 && (
						<Reveal delay={0.2} className="detail-extra">
							<dl className="detail-facts">
								<div>
									<dt>Skills</dt>
									<dd className="detail-chips">
										{exp.skills.map(s => (
											<span key={s} className="chip">
												{s}
											</span>
										))}
									</dd>
								</div>
							</dl>
						</Reveal>
					)}
				</aside>

				<div className="article">
					<Reveal className="article-section">
						<h2>Overview</h2>
						<p>{exp.overview}</p>
					</Reveal>

					<Reveal className="article-section">
						<h2>Role</h2>
						<ul className="article-list">
							{exp.responsibilities.map(r => (
								<li key={r}>{r}</li>
							))}
						</ul>
					</Reveal>

					<Reveal className="article-section">
						<h2>Results</h2>
						<ul className="article-list">
							{exp.achievements.map(a => (
								<li key={a}>{a}</li>
							))}
						</ul>
					</Reveal>

					{exp.challenges && exp.challenges.length > 0 && (
						<Reveal className="article-section">
							<h2>Challenges</h2>
							<ul className="article-list">
								{exp.challenges.map(c => (
									<li key={c}>{c}</li>
								))}
							</ul>
						</Reveal>
					)}

					{exp.featured && (
						<Reveal className="article-section">
							<h2>Presentation</h2>
							<p className="article-kicker">{exp.featured.title}</p>
							<p>{exp.featured.body}</p>
						</Reveal>
					)}
				</div>
			</div>

			<TransitionLink href={`/experience/${next.slug}`} className="next-link">
				<span className="label" style={{ display: "block", marginBottom: 12 }}>
					Next role
				</span>
				<span className="next-link-title">{next.company} &#8599;</span>
			</TransitionLink>
		</main>
	)
}

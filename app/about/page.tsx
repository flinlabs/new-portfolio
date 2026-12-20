import type { Metadata } from "next"
import Reveal from "@/components/motion/Reveal"

export const metadata: Metadata = { title: "About" }

const skills: Record<string, string[]> = {
	"Languages & Frameworks": ["Python", "Java", "SQL / MySQL", "VBA", "React", "TypeScript", "Tailwind CSS", "Next.js"],
	"AI & ML": ["RAG / Retrieval Augmented Generation", "Microsoft Azure", "Azure AI Foundry", "Semantic Kernel", "SharePoint / SPFx", "Ollama", "Llama", "LangChain", "AnythingLLM", "AWS Bedrock", "ChromaDB", "Docker"],
	"Tools & Platforms": ["Git / GitHub", "Excel", "SolidWorks", "Glide", "Airtable"],
	"Domain": ["Commercial real estate", "Venture capital", "AI product development", "Financial modeling", "Market research", "Due diligence", "Prompt engineering"],
}

const coursework = ["Data Structures & Algorithms (CS 61B)", "Data Analysis & Modeling", "Linear Algebra", "Probability & Statistics"]

export default function About() {
	return (
		<main className="container">
			<div className="page-head">
				<Reveal as="h1" lines className="display-xl">
					About
				</Reveal>
			</div>

			<div className="about-grid">
				<div>
					<Reveal as="p" lines className="about-lede">
						I build AI products that make hard-to-reach information accessible.
						I&rsquo;ve built a RAG system over 880 commercial leases at Empire State
						Realty Trust, started a rent comp startup called CompLens, published
						research in IEEE Xplore, and founded an ocean conservation nonprofit.
					</Reveal>
					<Reveal delay={0.1}>
						<div className="about-body">
							<p>
								My focus is AI product work. I like taking a problem from the first
								conversation with the people who have it through to a tool they use,
								and I have done that as an intern, as a founder, and on my own
								projects. At CGP Group I shadowed recruiters and mapped their workflow
								before building CANDI. At Skyline I owned the product requirements as
								well as the engineering. At ESRT I presented the architecture and
								rollout plan to leadership alongside the working prototype.
							</p>
							<p>
								I also make things because I enjoy it. I built a team builder for
								Morimens, a game I play, and I draw original characters based on
								Chinese folklore. Right now I am building CompLens, my real estate
								startup.
							</p>
						</div>
					</Reveal>
				</div>

				<div>
					<Reveal>
						<div className="exp-snapshot about-snapshot">
							<span className="snap-tape snap-tape-l" />
							<span className="snap-tape snap-tape-r" />
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/faye-portrait.jpg" alt="Faye Lin" />
						</div>
					</Reveal>
					<Reveal className="article-section" style={{ paddingTop: 0, borderTop: "none" }}>
						<h2>Education</h2>
						<p>UC Berkeley</p>
						<p className="muted" style={{ fontSize: 14, marginTop: 4 }}>
							BA Data Science &middot; BA Economics &middot; Expected May 2028
						</p>
						<div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
							{coursework.map(c => (
								<span key={c} className="chip">
									{c}
								</span>
							))}
						</div>
					</Reveal>

					{Object.entries(skills).map(([category, items]) => (
						<Reveal key={category} className="article-section">
							<h2 style={{ fontSize: 20 }}>{category}</h2>
							<div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
								{items.map(skill => (
									<span key={skill} className="chip">
										{skill}
									</span>
								))}
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</main>
	)
}

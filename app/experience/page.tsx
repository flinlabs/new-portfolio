import type { Metadata } from "next"
import Reveal from "@/components/motion/Reveal"
import WorkIndex from "@/components/home/WorkIndex"
import { allExperience } from "@/lib/work"

export const metadata: Metadata = { title: "Experience" }

export default function ExperienceIndexPage() {
	return (
		<main className="container" style={{ minHeight: "70dvh" }}>
			<div className="page-head">
				<Reveal as="h1" lines className="display-lg">
					Experience
				</Reveal>
			</div>
			<Reveal delay={0.05}>
				<WorkIndex items={allExperience} compact />
			</Reveal>
			<div style={{ paddingBottom: "clamp(88px, 10vw, 150px)" }} />
		</main>
	)
}

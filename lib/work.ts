import { experiences } from "@/data/experiences"
import { projects } from "@/data/projects"
import type { WorkItem } from "@/components/home/WorkIndex"

// Row colors, pinned per slug so they survive reordering. Projects use the
// same wash as their card on the Projects page.
const experienceColor: Record<string, string> = {
	iir: "var(--butter)",
	esrt: "var(--mint)",
	skydeck: "var(--powder)",
	cgp: "var(--blush)",
	loeb: "var(--lav)",
	"link-multifamily": "var(--sand)",
	aquameridian: "var(--butter)",
}

const projectColor: Record<string, string> = {
	complens: "var(--lav)",
	"morimens-team-builder": "var(--sand)",
	characters: "var(--blush)",
}

// How each project reads in a work list, next to internships.
const projectRow: Record<string, { subtitle: string; image: string; fit: "cover" | "contain" }> = {
	"morimens-team-builder": { subtitle: "Personal project", image: "/morimens-team.webp", fit: "contain" },
	complens: { subtitle: "Founder", image: "/complens-app.webp", fit: "contain" },
	characters: { subtitle: "Character art and design", image: "/oc-naru-clover.webp", fit: "cover" },
}

export function experienceItem(slug: string): WorkItem {
	const e = experiences.find(x => x.slug === slug)
	if (!e) throw new Error(`Unknown experience: ${slug}`)
	return {
		key: `experience-${e.slug}`,
		href: `/experience/${e.slug}`,
		period: e.period,
		title: e.title,
		subtitle: e.company,
		tag: e.tag,
		color: experienceColor[e.slug] ?? "var(--sand)",
		image: `/${e.slug}-photo.jpg`,
		caption: `${e.company.split("(")[0].trim()} · ${e.period}`,
	}
}

export function projectItem(slug: string): WorkItem {
	const p = projects.find(x => x.slug === slug)
	const row = projectRow[slug]
	if (!p || !row) throw new Error(`Unknown project: ${slug}`)
	return {
		key: `project-${p.slug}`,
		href: `/projects/${p.slug}`,
		period: p.period,
		title: p.title,
		subtitle: row.subtitle,
		tag: p.tag,
		color: projectColor[p.slug] ?? "var(--sand)",
		image: row.image,
		fit: row.fit,
		caption: `${p.title} · ${p.period}`,
	}
}

// The home page's selected work, in the owner's chosen order.
export const selectedWork: WorkItem[] = [
	experienceItem("iir"),
	experienceItem("esrt"),
	projectItem("morimens-team-builder"),
	experienceItem("skydeck"),
	projectItem("complens"),
]

export const allExperience: WorkItem[] = experiences.map(e => experienceItem(e.slug))

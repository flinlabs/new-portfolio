"use client"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import Image from "next/image"
import { TransitionLink } from "@/components/motion/PageTransition"
import { Chip } from "@/components/TagChips"

// One row in a work list. Experience rows and project rows share this shape so
// the home page can mix internships and projects in one list.
export type WorkItem = {
	key: string
	href: string
	period: string
	title: string
	subtitle: string
	tag: string
	color: string
	image: string
	// screenshots are shown whole on a pastel ground; photos fill the frame
	fit?: "cover" | "contain"
	caption: string
}

const seasons: Record<string, string> = {
	Dec: "Winter", Jan: "Winter", Feb: "Winter",
	Mar: "Spring", Apr: "Spring", May: "Spring",
	Jun: "Summer", Jul: "Summer", Aug: "Summer",
	Sep: "Fall", Oct: "Fall", Nov: "Fall",
}

export function seasonOf(period: string) {
	const month = period.match(/Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec/)?.[0]
	const year = period.match(/20\d\d/)?.[0] ?? ""
	if (period.includes("Present")) return `Since ${year}`
	const season = month ? seasons[month] : ""
	return `${season} ${year}`.trim()
}

export default function WorkIndex({ items, compact = false }: { items: WorkItem[]; compact?: boolean }) {
	const [active, setActive] = useState(0)
	const current = items[active]
	const previewRef = useRef<HTMLDivElement>(null)
	const listRef = useRef<HTMLDivElement>(null)

	// cursor-following 3D tilt on each row
	useEffect(() => {
		const list = listRef.current
		if (!list) return
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

		const cleanups: (() => void)[] = []
		list.querySelectorAll<HTMLElement>(".exp-row").forEach(row => {
			gsap.set(row, { transformPerspective: 900 })
			const rx = gsap.quickTo(row, "rotationX", { duration: 0.45, ease: "power3.out" })
			const ry = gsap.quickTo(row, "rotationY", { duration: 0.45, ease: "power3.out" })
			const yTo = gsap.quickTo(row, "y", { duration: 0.35, ease: "power3.out" })
			const zTo = gsap.quickTo(row, "z", { duration: 0.35, ease: "power3.out" })
			const move = (e: PointerEvent) => {
				const r = row.getBoundingClientRect()
				rx(((e.clientY - r.top) / r.height - 0.5) * -5)
				ry(((e.clientX - r.left) / r.width - 0.5) * 2.5)
			}
			const enter = () => {
				yTo(-3)
				zTo(14)
			}
			const leave = () => {
				rx(0)
				ry(0)
				yTo(0)
				zTo(0)
			}
			row.addEventListener("pointermove", move)
			row.addEventListener("pointerenter", enter)
			row.addEventListener("pointerleave", leave)
			cleanups.push(() => {
				row.removeEventListener("pointermove", move)
				row.removeEventListener("pointerenter", enter)
				row.removeEventListener("pointerleave", leave)
			})
		})
		return () => cleanups.forEach(fn => fn())
	}, [items])

	return (
		<div className={compact ? "exp-compact" : "exp-layout"}>
			<div ref={listRef} className="exp-list">
				{items.map((item, i) => (
					<TransitionLink
						key={item.key}
						href={item.href}
						className="exp-row"
						onNavigate={() => setActive(i)}
					>
						<span className="exp-row-flood" style={{ background: item.color }} aria-hidden="true" />
						{item.image && (
							// Phones have no hover, so each row carries its own polaroid there.
							// Hidden on wider screens, where the sticky preview (or, on the
							// Experience page, nothing) does this job.
							<span className={`exp-row-thumb ${item.fit === "contain" ? "is-screenshot" : ""}`} aria-hidden="true">
								<span className="exp-row-thumb-frame" style={{ background: item.color }}>
									<Image src={item.image} alt="" fill sizes="(max-width: 900px) 92vw, 1px" style={{ objectFit: item.fit ?? "cover" }} />
								</span>
							</span>
						)}
						<span className="exp-row-year" onPointerEnter={() => setActive(i)}>
							{seasonOf(item.period)}
						</span>
						<span onPointerEnter={() => setActive(i)}>
							<span className="exp-row-role">{item.title}</span>
							<span className="exp-row-company">{item.subtitle}</span>
						</span>
						<span className="exp-row-tags">
							{item.tag
								.split(/\s*[·•]\s*/)
								.slice(0, 2)
								.map(t => (
									<Chip key={t} text={t} />
								))}
						</span>
					</TransitionLink>
				))}
			</div>

			{!compact && (
			<div ref={previewRef} className="exp-preview" aria-hidden="true">
				<div className="exp-preview-inner">
					{items.map((item, i) => (
						<div
							key={item.key}
							className={`exp-preview-slide ${i === active ? "is-active" : ""} ${item.fit === "contain" ? "is-screenshot" : ""}`}
							style={{ background: item.color }}
						>
							<Image src={item.image} alt="" fill sizes="(max-width: 900px) 92vw, 480px" style={{ objectFit: item.fit ?? "cover" }} />
						</div>
					))}
				</div>
				<div className="exp-preview-caption">
					<span>{current.caption}</span>
					<span>
						{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
					</span>
				</div>
			</div>
			)}
		</div>
	)
}

"use client"
import { useLayoutEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { navGate } from "@/lib/gate"

gsap.registerPlugin(ScrollTrigger, SplitText)

type RevealProps = {
	children: React.ReactNode
	/** Split into masked lines (for display type) instead of a fade-up */
	lines?: boolean
	delay?: number
	className?: string
	as?: "div" | "section" | "span" | "h1" | "h2" | "p"
	style?: React.CSSProperties
}

export default function Reveal({ children, lines = false, delay = 0, className, style, as: Tag = "div" }: RevealProps) {
	const ref = useRef<HTMLElement>(null)

	useLayoutEffect(() => {
		const el = ref.current
		if (!el) return
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

		let split: SplitText | null = null
		let cancelled = false
		const ctx = gsap.context(() => {}, el)

		if (!lines) gsap.set(el, { autoAlpha: 0, y: 20 })
		else gsap.set(el, { autoAlpha: 0 })

		const build = async () => {
			// Hold until a page transition has finished fading in, so
			// entrance animations never play while the page is hidden.
			await Promise.all([navGate(), document.fonts.ready])
			if (cancelled) return
			ctx.add(() => {
				if (lines) {
					gsap.set(el, { autoAlpha: 1 })
					// autoSplit re-splits when the element's width changes (scrollbar
					// appearing, late layout shifts), otherwise the frozen line divs
					// re-wrap internally and leave orphaned short lines mid-paragraph.
					split = SplitText.create(el, {
						type: "lines",
						mask: "lines",
						autoSplit: true,
						// Only whole lines are split, so the text stays readable as is.
						// The default ("auto") puts aria-label on the element, which is
						// not allowed on a <p>.
						aria: "none",
						onSplit: self =>
							gsap.from(self.lines, {
								yPercent: 115,
								duration: 0.7,
								stagger: 0.06,
								delay,
								ease: "power4.out",
								scrollTrigger: { trigger: el, start: "top 88%", once: true },
							}),
					})
				} else {
					gsap.to(el, {
						autoAlpha: 1,
						y: 0,
						duration: 0.6,
						delay,
						ease: "power3.out",
						scrollTrigger: { trigger: el, start: "top 90%", once: true },
					})
				}
			})
		}
		build()

		return () => {
			cancelled = true
			ctx.revert()
			split?.revert()
		}
	}, [lines, delay])

	return (
		<Tag
			ref={(node: HTMLElement | null) => {
				ref.current = node
			}}
			className={className}
			style={style}
		>
			{children}
		</Tag>
	)
}

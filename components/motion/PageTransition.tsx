"use client"
import { createContext, useCallback, useContext, useEffect, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { armNavGate, openNavGate } from "@/lib/gate"

gsap.registerPlugin(ScrollTrigger)

type TransitionContextType = {
	navigate: (href: string) => void
}

const TransitionContext = createContext<TransitionContextType>({ navigate: () => {} })

export function useTransition() {
	return useContext(TransitionContext)
}

export function TransitionProvider({ nav, children }: { nav: React.ReactNode; children: React.ReactNode }) {
	const router = useRouter()
	const pathname = usePathname()
	const pageRef = useRef<HTMLDivElement>(null)
	const leaving = useRef(false)
	const failsafe = useRef<ReturnType<typeof setTimeout> | null>(null)

	// Fade the new page in once its route has rendered.
	const enter = useCallback(() => {
		if (!leaving.current) return
		if (failsafe.current) {
			clearTimeout(failsafe.current)
			failsafe.current = null
		}
		const page = pageRef.current!
		// Two frames for the new page to lay out before anything is measured.
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				window.scrollTo(0, 0)
				window.__lenis?.scrollTo(0, { immediate: true, force: true })
				ScrollTrigger.refresh()
				openNavGate()
				gsap.fromTo(
					page,
					{ autoAlpha: 0, y: 14 },
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.35,
						ease: "power3.out",
						onComplete: () => {
							gsap.set(page, { clearProps: "transform,opacity,visibility" })
							leaving.current = false
							window.__lenis?.start()
						},
					},
				)
			})
		})
	}, [])

	const navigate = useCallback(
		(href: string) => {
			if (href === pathname || leaving.current) return
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
				router.push(href)
				return
			}
			leaving.current = true
			armNavGate()
			window.__lenis?.stop()
			gsap.to(pageRef.current, {
				autoAlpha: 0,
				y: -8,
				duration: 0.18,
				ease: "power2.in",
				onComplete: () => {
					router.push(href)
					// If the route never resolves, bring the page back rather than leave it blank.
					failsafe.current = setTimeout(() => enter(), 4000)
				},
			})
		},
		[pathname, router, enter],
	)

	useEffect(() => {
		if (leaving.current) enter()
	}, [pathname, enter])

	return (
		<TransitionContext.Provider value={{ navigate }}>
			{nav}
			<div ref={pageRef}>{children}</div>
		</TransitionContext.Provider>
	)
}

type TransitionLinkProps = {
	href: string
	children: React.ReactNode
	className?: string
	style?: React.CSSProperties
	onNavigate?: () => void
	"aria-current"?: "page" | undefined
}

export function TransitionLink({ href, children, onNavigate, ...rest }: TransitionLinkProps) {
	const { navigate } = useTransition()
	return (
		<Link
			href={href}
			{...rest}
			onClick={e => {
				if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
				e.preventDefault()
				onNavigate?.()
				navigate(href)
			}}
		>
			{children}
		</Link>
	)
}

// navGate keeps entrance animations honest: it is re-armed when a page
// transition starts and resolves as the new page fades in, so above-the-fold
// reveals never play while the page is still hidden. On first load it is
// already open.
let navPromise: Promise<void> = Promise.resolve()
let resolveNav: (() => void) | null = null

export function armNavGate() {
	navPromise = new Promise(res => {
		resolveNav = res
	})
}

export function openNavGate() {
	resolveNav?.()
	resolveNav = null
}

export function navGate(): Promise<void> {
	return navPromise
}

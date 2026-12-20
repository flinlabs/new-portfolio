export type GalleryImage = {
	src: string
	w: number
	h: number
	caption?: string
	/** optional source/reference link appended to the caption */
	refLink?: { label: string; url: string }
	/** full = own row (default), half = 2-up, third = 3-up, tiny = 4-up emote strip */
	size?: "full" | "half" | "third" | "tiny"
}

export type GallerySection = {
	title: string
	body: string[]
	images: GalleryImage[]
}

export type Project = {
	slug: string
	title: string
	subtitle?: string
	location?: string
	tag: string
	period: string
	summary: string
	overview: string
	problem?: string
	approach?: string[]
	outcomes?: string[]
	tech?: string
	awards?: string
	links?: { label: string; url: string }[]
	thumbnail?: string
	// The photo for the card and the detail sidebar. When set, it is not part of
	// `images`, so the article shows only the other shots.
	cover?: string
	images?: string[]
	/** art-forward layout: replaces problem/approach/outcomes with captioned sections */
	gallery?: GallerySection[]
}

export const projects: Project[] = [
	{
		slug: "complens",
		title: "CompLens",
		subtitle: "Address in, rent comp memo out",
		location: "Berkeley, CA",
		tag: "AI · Product · Real Estate",
		period: "Jul 2026 – Present",
		summary: "CompLens is the real estate startup I am building solo. Enter an address and it returns a rent comp memo with nearby multifamily properties ranked by rent per square foot, Census demographics, and a map.",
		overview: "CompLens turns pulling rent comps by hand into one search. Enter an address and it returns a comp memo with nearby multifamily properties ranked by rent per square foot, Census demographics, and a map.\n\nA two-model Claude pipeline reads asking rents from each property's official leasing site before it turns to aggregators, so the comps reflect what landlords are quoting.",
		problem: "Rent comps are pulled by hand. Aggregator data is stale or padded with fees, every leasing site presents pricing differently, and analysts end up assembling screenshots and spreadsheets for each address they underwrite.",
		approach: [
			"Built the full stack, with a React and Vite frontend on Vercel and Supabase for auth and Postgres.",
			"Integrated Google Maps APIs for geocoding, nearby-property discovery, and the map view.",
			"Designed a two-model Claude pipeline that prioritizes official leasing sites over aggregators when sourcing asking rents.",
			"Added Census demographics to each memo for neighborhood context.",
		],
		outcomes: [
			"One search produces a comp memo that used to take an afternoon of manual pulls.",
			"Comps are ranked by rent per square foot, and each figure carries its source.",
			"Live now, with coverage still expanding.",
		],
		tech: "React, Vite, Vercel, Supabase (auth + Postgres), Google Maps APIs, Claude (two-model pipeline).",
		links: [
			{ label: "complens-ai.vercel.app", url: "https://complens-ai.vercel.app/" },
		],
		thumbnail: "/complens-logo.png",
		images: ["/complens-app.webp", "/complens-comps.webp", "/complens-neighborhood.webp"],
	},
	{
		slug: "morimens-team-builder",
		title: "Morimens Team Builder",
		subtitle: "A fan-made team builder and investment guide for a gacha deck-building RPG",
		tag: "Engineering · Product · Games",
		period: "Jun 2026 – Present",
		summary: "An unofficial companion tool for the gacha RPG Morimens. It builds geared teams from a player's roster, recommends who to pull and where to stop investing, and exports lineups as codes the game can import.",
		overview: "Morimens Team Builder is an unofficial fan tool for the gacha deck-building RPG Morimens. Most of what a player needs to know about the game is spread across community databases, tier lists, and written guides. This tool brings that knowledge together and applies it to each player's roster.\n\nIt has three parts. Inventory records a player's characters, Wheels of Destiny, covenants, and posses, along with how far each one is invested, and it can import a collection file from SKeyDB, a community database for the game. Teams generates geared lineups from that inventory, either as a single team or as the five teams with no shared characters or wheels that the D-Tide mode requires, and every slot can be edited afterward. Meta gives investment advice based on the same inventory, covering who to pull next, where to stop investing in a character, which wheels to chase, and how close the roster is to community established meta lineups.",
		problem: "Team building in Morimens depends on knowledge that is spread across a community database, best-in-slot tables, tier lists, and character guides. A newer player has to cross-reference all of them against their roster to answer basic questions, such as which team to run, who to pull next, and when to stop investing in a character.",
		approach: [
			"Built an inventory that records characters, wheels, covenants, and posses with full investment detail, saves in the browser, and imports collection files from SKeyDB.",
			"Wrote a rule-based generation engine that scores each character's investment, checks realm rules and role coverage, and assigns wheels, covenants, and posses from the player's inventory.",
			"Added two generation modes, a single team with alternates and a five-team D-Tide lineup with no shared characters or wheels, and both build around any characters pinned by hand.",
			"Built a Meta tab that ranks pull targets by how much each would improve the best available team, marks the investment level where each character is worth stopping, and lists the wheels those teams need.",
			"Added support for the game's lineup codes, so a team can be exported straight into Morimens or imported from the game or a friend.",
			"Maintain the game data by hand, combining records from the SKeyDB community database with annotations transcribed from community guides and tier lists for every character.",
		],
		outcomes: [
			"Live and updated as new characters are released.",
			"Covers more than 60 characters and 150 wheels, with investment notes for every character.",
			"Every team shows a score with its full calculation, along with an explanation of what each member contributes.",
			"Backed by more than 200 automated tests on the generation rules.",
		],
		tech: "Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Zustand, Vitest, and Node data-sync scripts.",
		links: [
			{ label: "morimens-team-builder.vercel.app", url: "https://morimens-team-builder.vercel.app" },
			{ label: "GitHub", url: "https://github.com/flinlabs/morimens-team-builder" },
		],
		images: ["/morimens-team.webp", "/morimens-inventory.webp"],
	},
	{
		slug: "characters",
		title: "Miányuè & Naru",
		subtitle: "Original characters built from Chinese legends",
		tag: "Art · Character Design · Worldbuilding",
		period: "2026 – Present",
		summary:
			"Two original characters built from Chinese legends. Miányuè is a moon god who fell from the sky the night he was born, and Naru is a deer xian who guards a lingzhi spring. Each has a full written lore reference behind the art.",
		overview:
			"A personal project for learning about and experimenting with Chinese folklore and mythology, through two original characters. Miányuè is the twelfth moon of Chángxī, from the Classic of Mountains and Seas. Naru is a deer xian with a trace of Fuzhu in his blood, keeping watch over the mushroom of immortality. Each has a complete written lore reference, and the design details are drawn from the source stories.\n\nSome pieces follow formats from Morimens, the game my team builder was made for, as studies of its art direction. Naru came first and was redesigned partway through. Miányuè is more recent, so his section is still growing.",
		gallery: [
			{
				title: "Miányuè (眠月)",
				body: [
					"Chángxī appears in the Classic of Mountains and Seas, in its book on the Great Wilderness of the West, as a wife of the god Dìjùn who gave birth to twelve moons and was the first to bathe them. Later readers took the twelve moons as the twelve months of the year, and she is sometimes linked with Cháng'é, the goddess who lives on the moon, though the oldest texts treat them as separate figures.",
					"Tiāngǒu, the heavenly dog, was folk belief's explanation for eclipses. When the sun or moon darkened, it was said to be eating them, and people beat drums and gongs and set off firecrackers to frighten it into letting go. The lunar months, in turn, carry old poetic flower names, such as apricot for the second, lotus for the sixth, and osmanthus for the eighth. The twelfth month, Làyuè, the month of the year-end sacrifices, belongs to wintersweet, which blooms pale yellow in the depths of winter.",
					"Miányuè is built where those legends meet. He is the twelfth of Chángxī's moons, born during an eclipse and caught mid-fall by Tiāngǒu. The bite left the crescent scar, the moonlight that entered the wound turned that eye silver, and the phases of the moon run down his spine.",
				],
				images: [
					{ src: "/oc-mianyue-portrait.webp", w: 1200, h: 1600, caption: "Portrait.", size: "half" },
					{ src: "/oc-mianyue-ref.webp", w: 1800, h: 1350, caption: "Reference sheet.", size: "half" },
				],
			},
			{
				title: "Naru (纳露)",
				body: [
					"Lingzhi is a real mushroom, a hard, woody bracket fungus that dries without rotting, which made it the mushroom of immortality in Chinese tradition. It is said to grant long life and spiritual clarity, its shape inspired the curved ruyi scepter, and it appears in art alongside the god of longevity. Sacred deer are drawn beside him because they alone can locate the fungus, acting as gatekeepers who thicken the mountain mists so that only the virtuous reach the holy peaks.",
					"Xian are the immortals of Daoist belief, reached through years of cultivation, and in folk religion animals can cultivate too. Deer are tied especially closely to long life. The Daoist text Baopuzi holds that they live a thousand years, and the word for deer, lù, sounds exactly like the word for prosperity. The Classic of Mountains and Seas adds the Fuzhu of Mount Ao'an, a white deer with four antlers and a creature of elemental purity, whose rare appearance was read as an omen of storms and floods, and who in folklore builds hidden domains deep in remote woodlands to contain them.",
					"Naru draws on all of it. He is a deer xian about a century old, barely past fawnhood, who guards a lingzhi spring behind a waterfall, and his emotions carry into the weather, with mist when he is anxious and light rain when he cries. He was redesigned partway through, with new eye colors (purple over blue, replacing the original green), a gradient in his hair, and a hanfu-inspired outfit built in separable layers.",
				],
				images: [
					{ src: "/oc-naru-og-ref.webp", w: 1800, h: 1073, caption: "The original reference sheet, before the redesign.", size: "half" },
					{ src: "/oc-naru-moss.webp", w: 1400, h: 1354, caption: "Full-render painting study.", size: "half" },
					{ src: "/oc-naru-papercut.webp", w: 1400, h: 1400, caption: "Baby Naru in a flat storybook style.", size: "half" },
					{ src: "/oc-naru-fox.webp", w: 1600, h: 900, caption: "An encounter with a fox spirit.", size: "half" },
					{ src: "/oc-naru-ref.webp", w: 1800, h: 1149, caption: "The redesigned reference sheet.", size: "half" },
					{ src: "/oc-naru-outfits.webp", w: 2000, h: 1203, caption: "Outfit reference, broken down layer by layer.", size: "half" },
					{ src: "/oc-naru-splash.webp", w: 1400, h: 1400, caption: "Splash illustration of the redesign, in progress.", size: "half" },
					{ src: "/oc-naru-home.webp", w: 1600, h: 900, caption: "Background painting of his forest, in progress.", size: "half" },
				],
			},
			{
				title: "The Morimens studies",
				body: [
					"These pieces are studies of Morimens' art direction. They reproduce its formats, including the Wheel of Destiny cards, the chibi, stamp, and papercut portraits, and a set of chat emotes.",
				],
				images: [
					{ src: "/oc-mianyue-wheel.webp", w: 900, h: 1800, caption: "Wheel of Destiny card for Miányuè, with wintersweet, the flower of the twelfth month.", refLink: { label: "reference", url: "https://morimens.huijiwiki.com/wiki/%E8%85%90%E6%9C%BD%E8%B5%A0%E7%A4%BC#/media/%E6%96%87%E4%BB%B6:%E8%85%90%E6%9C%BD%E8%B5%A0%E7%A4%BC.png" }, size: "third" },
					{ src: "/oc-naru-wheel.webp", w: 900, h: 1800, caption: "Wheel of Destiny card for Naru, a white deer in green and gold.", refLink: { label: "reference", url: "https://morimens.huijiwiki.com/wiki/%E6%84%BF%E4%B8%96%E7%95%8C%E5%8C%96%E4%BD%9C%E8%8A%AC%E8%8A%B3#/media/%E6%96%87%E4%BB%B6:%E6%84%BF%E4%B8%96%E7%95%8C%E5%8C%96%E4%BD%9C%E8%8A%AC%E8%8A%B3.png" }, size: "third" },
					{ src: "/oc-naru-clover.webp", w: 1000, h: 1000, caption: "Papercut-style portrait.", refLink: { label: "reference", url: "https://morimens.huijiwiki.com/wiki/%E6%96%87%E4%BB%B6:PlayerAvatar_S_013.png" }, size: "third" },
					{ src: "/oc-naru-chibi.webp", w: 800, h: 800, caption: "Chibi portrait.", refLink: { label: "reference", url: "https://morimens.huijiwiki.com/wiki/%E6%96%87%E4%BB%B6:PlayerAvatar_Style_Blocks_C04.png" }, size: "third" },
					{ src: "/oc-naru-stamp.webp", w: 800, h: 800, caption: "Stamp portrait.", refLink: { label: "reference", url: "https://morimens.huijiwiki.com/wiki/%E6%96%87%E4%BB%B6:PlayerAvatar_Style_Stamp_B04.png" }, size: "third" },
					{ src: "/oc-emote-squish.webp", w: 512, h: 512, refLink: { label: "Aurita", url: "https://morimens.huijiwiki.com/wiki/%E6%96%87%E4%BB%B6:Emoji_ORT_R_08.png" }, size: "tiny" },
					{ src: "/oc-emote-please.webp", w: 512, h: 512, refLink: { label: "Lily", url: "https://morimens.huijiwiki.com/wiki/%E6%96%87%E4%BB%B6:Emoji_LL_K_01.png" }, size: "tiny" },
					{ src: "/oc-emote-love.webp", w: 512, h: 512, refLink: { label: "Pandia", url: "https://morimens.huijiwiki.com/wiki/%E6%96%87%E4%BB%B6:Emoji_PDY_M_09.png" }, size: "tiny" },
					{ src: "/oc-emote-question.webp", w: 512, h: 512, caption: "Chat emotes of Naru, drawn over existing Morimens emotes.", refLink: { label: "Saya", url: "https://morimens.huijiwiki.com/wiki/%E6%96%87%E4%BB%B6:Emoji_SY_10.png" }, size: "tiny" },
				],
			},
		],
		images: ["/oc-naru-clover.webp"],
	},
	{
		slug: "lease-intelligence",
		title: "Lease Intelligence",
		subtitle: "Self-serve Q&A over 880 commercial leases",
		location: "Empire State Realty Trust, New York, NY",
		tag: "AI · Product · Real Estate",
		period: "Jun – Aug 2026",
		summary: "An AI RAG system I built at Empire State Realty Trust. It answers questions about any of the company's 880 commercial leases with a cited answer, and includes a dashboard for expirations, rent steps, and renewals.",
		overview: "Lease Intelligence is an AI retrieval-augmented generation (RAG) system I built at Empire State Realty Trust. Before it, answering a lease question meant finding the lease, reading it, and asking legal to confirm. With it, anyone on the team can ask a question in plain English about any of 880 leases and get an answer cited to the source document.\n\nThe app has two views. Ask is a chat interface where Claude writes cited answers from lease abstracts retrieved through Harvey AI. Dashboard shows letter-of-credit expirations, rent steps, renewal windows, and options across the portfolio, along with a browsable abstract for every lease.",
		problem: "Two manual workflows took most of the team's time. The first was abstracting every executed lease, and the second was answering one-off questions that each meant pulling the document. Neither scaled across 880 leases.",
		approach: [
			"Automated lease abstraction in Harvey AI with Agents and Playbooks, producing RAG-based narrative abstracts and tabular abstracts verified against Yardi.",
			"Built Ask, a chat interface where Claude answers over Harvey retrieval and cites the exact lease language.",
			"Built Dashboard, with portfolio-wide views of LOC expirations, rent steps, renewals, and options, plus a per-lease abstract browser.",
			"Shipped the prototype as a FastAPI and React app on Azure App Service behind Entra ID single sign-on.",
		],
		outcomes: [
			"The Harvey AI abstraction automations are already approved for external auditor use.",
			"Cut lease abstraction time by roughly 50%.",
			"Covered all 880 leases with searchable, cited abstracts.",
			"Modeled an 86% licensing-cost reduction versus per-seat Harvey licenses ($227.3K vs $4.9–32.8K per year).",
			"Presented the prototype and rollout plan to company leadership.",
		],
		tech: "Claude (Anthropic API), Harvey Agents + Playbooks, FastAPI, React, Azure App Service, Entra ID, Yardi.",
		thumbnail: "/lease-intelligence-logo.png",
		images: ["/lease-intelligence-app.webp"],
	},
	{
		slug: "candi",
		title: "CANDI",
		subtitle: "Candidate Analysis & Discovery Intelligence",
		location: "Shanghai, China",
		tag: "AI · Product · Engineering",
		period: "Jun – Aug 2025",
		summary: "A toolkit I built for the recruiters at CGP Group, made up of a low-code workspace and a Chrome extension that scores any LinkedIn profile against a job description in real time.",
		overview: "CANDI is a recruiting toolkit I started during my internship at CGP Group in Shanghai. The first part is a Glide and Airtable app that puts requirements capture, candidate scoring, interview insights, and report generation in one workflow. The second is a Chrome extension I built afterward. A recruiter pastes a job description, opens a LinkedIn profile, and gets a match score with a plain-English explanation of fit and gaps.",
		problem: "Recruiters worked across disconnected tools. Requirements were captured inconsistently, screening notes were built by hand in Sheets, the same data was re-entered into the applicant tracking system, and status updates were spread across chats and email.",
		approach: [
			"Shadowed recruiters and mapped the workflow from sourcing and screening through notes, the hiring-manager report, and entry into the applicant tracking system.",
			"Built the CANDI Glide and Airtable MVP with AI prompt packs for criteria extraction, per-criterion scoring, and report generation.",
			"Piloted with recruiting teams in Singapore and Vietnam on live roles, and revised the interface and outputs based on their use.",
			"Built a Chrome extension that reads the open LinkedIn profile, takes a job description as text, and returns a match score with reasoning.",
		],
		outcomes: [
			"Screening time per candidate dropped from ~25–30 minutes to ~12–15.",
			"Hiring-manager report prep dropped from ~45–60 minutes to ~10–15.",
			"Recruiters can evaluate candidates directly on LinkedIn.",
			"Gave the recruiting team one shared record of requirements.",
		],
		tech: "Glide, Airtable, Glue, Claude, Chrome Extensions.",
		links: [
			{ label: "Chrome Extension (GitHub)", url: "https://github.com/flinlabs/candi-recruitment-extension" },
		],
		thumbnail: "/candi-logo.png",
		images: ["/candi-app.webp"],
	},
	{
		slug: "walsea",
		title: "WAL-SEA",
		subtitle: "A Homebuilt, Multifunctional ROV for Near-Shore Ecosystems",
		location: "Del Monte Beach & Tanker's Reef, Monterey Bay, CA",
		tag: "Engineering · Environmental · Science",
		period: "2021 – 2024",
		summary: "An underwater robot I designed, built, and field-tested over three years to survey and remove the urchins collapsing kelp forests. It surveys an area four times faster than divers. The project was an ISEF finalist and is published in IEEE Xplore.",
		overview: "WAL-SEA is a homebuilt remotely operated vehicle that surveys and removes purple sea urchins, whose unchecked populations are collapsing kelp forests.\n\nOver three years I designed and built it in four phases (beta prototypes, the main platform, mission modules, and full assembly), tested it in the ocean, competed at ISEF, and published the research in IEEE Xplore.",
		problem: "88.3% of kelp forests in Monterey Bay are collapsing under purple sea urchin overpopulation, which followed sea star wasting disease and marine heatwaves. Diver-only culling is too slow and too costly to scale.",
		approach: [
			"Solved water intrusion with compression-fit cable penetrators, and tuned buoyancy with high-density foam and ballast weights.",
			"Built two modular attachments. The survey module carries a 4K/30fps camera and dimmable subsea lighting, and the vacuum module has a stainless scraper, a tilting thruster, and a collection net.",
			"Ran 7 ocean deployments at Del Monte Beach in varying surge, depth, and visibility.",
		],
		outcomes: [
			"Surveys 1 acre in about 20 minutes, compared with 75 minutes for divers, which is roughly four times faster.",
			"Can collect about six times as many urchins as divers over a week (an estimated 20,300 compared with 3,200), because it works continuously.",
			"Operates reliably at 40–60 ft on hour-long missions, recording 4K footage.",
			"The vacuum module scraped and collected multiple urchins per pass.",
			"Generated urchin density maps from overlapping survey transects for targeted restoration.",
		],
		tech: "SolidWorks, Arduino, Pixhawk, Raspberry Pi, Handbuilt ROV.",
		awards: "ACSEF Grand Award winner · ISEF Finalist · Regeneron STS Top 300 Scholar · Published in IEEE Xplore",
		links: [
			{ label: "Research Paper", url: "https://ieeexplore.ieee.org/document/10347506" },
		],
		cover: "/walsea-rov.jpg",
		images: ["/walsea-survey.jpg", "/walsea-urchins.jpg"],
	},
	{
		slug: "urchin-camera",
		title: "In Situ Urchin Behavior Study",
		subtitle: "Self-Built Underwater Camera System for Continuous Monitoring",
		location: "San Carlos Beach & Lovers Point, Monterey Bay, CA",
		tag: "Science · Environmental · Engineering",
		period: "2018 – 2019",
		summary: "Built a low-cost underwater camera rig as a middle schooler and ran 48-hour observation sessions to study purple urchin behavior. ACSEF first place, Broadcom MASTERS Top 300.",
		overview: "I wanted to know how fast purple urchins repopulate after removal, and how their behavior changes with light, food, and time of day. Commercial monitoring systems such as MBARI's SeeStar cost $2,500+ and were built for the deep sea, so I built my own.\n\nOver three design phases I developed a modular rig of PVC piping and cameras, with custom housings and extended battery packs, that records for long durations at 30–54 ft in real ocean conditions.",
		problem: "Kelp forests were collapsing after sea star wasting disease and marine heatwaves drove a purple urchin population boom. No affordable system existed to measure urchin movement or repopulation continuously, in place, at shallow coastal depths.",
		approach: [
			"Phase I used a simple PVC frame and an Olympus TG-4 with a strobe. It achieved a 16-hour overnight timelapse but was limited by shot count.",
			"Phase II used a custom 6\" PVC housing with polycarbonate discs and external battery packs. It solved battery life but was too bulky to deploy easily.",
			"Phase III was a streamlined rig with GoPro Hero 7s, a hybrid Olympus setup, and compact anchoring. It recorded at 0.5-second intervals by day and 2-minute intervals at night.",
		],
		outcomes: [
			"Recorded continuously for 16–48 hours at 30–54 ft.",
			"Urchins move only inches every 10 minutes and repopulate mainly from rocky crevices.",
			"Urchins move at night and avoid light.",
			"Movement did not predict feeding, as urchins moved at night but did not always eat kelp in proportion.",
		],
		tech: "Olympus TG-4 + Inon D-2000 strobe, GoPro Hero 3/7, DBPower 4K action camera, custom PVC frame.",
		awards: "ACSEF First Place · NASA + NOAA Special Awards · Broadcom MASTERS Top 300",
		links: [
			{ label: "See Abstract", url: "https://docs.google.com/document/d/1Fm0MtHLB4b5l-ydHrzrUPMOUSWRXsZChAUHnEgSGvBY/edit?usp=drivesdk" },
		],
		cover: "/urchin-camera.jpg",
	},
]

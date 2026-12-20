export type Experience = {
	slug: string
	title: string
	company: string
	tag: string
	period: string
	summary: string
	overview: string
	responsibilities: string[]
	achievements: string[]
	skills?: string[]
	website?: string
	websiteLabel?: string
	related?: { label: string; href: string }
	challenges?: string[]
	featured?: { title: string; body: string }
	logo?: string
}

export const experiences: Experience[] = [
	{
		slug: "iir",
		title: "Program Lead",
		company: "Innovators in Residence (UC Berkeley SCET)",
		tag: "Leadership · Design · Entrepreneurship",
		period: "Aug 2026 – Present",
		summary: "Leading the Spring 2027 cohort of Innovators in Residence, an application-only program at UC Berkeley SCET for students who are already building startups.",
		overview: "Innovators in Residence (IIR) is an application-only DeCal at UC Berkeley's Sutardja Center for Entrepreneurship & Technology (SCET), for students who are already building startups or have worked at a VC firm, incubator, or Challenge Lab. It is modeled on the Entrepreneur in Residence roles at venture firms. I was selected to lead the Spring 2027 cohort, and I designed and built the program's website, branding, and application process.",
		responsibilities: [
			"Recruit and interview prospective members and mentors for the Spring 2027 cohort, and facilitate the program's student-run course.",
			"Designed and built the program website, including the program overview, an event archive with photo galleries, a mentor and speaker sign-up, and a monthly newsletter sign-up.",
			"Hand-drew the clock tower illustration at the center of the program's logo, and carried its navy and gold identity across the website, application forms, newsletter, and link previews.",
			"Designed the application process, with an early-bird round, a final deadline, interview weeks, and decision dates for each round.",
			"Recruited judges and mentors for the #SFTechWeek Innovation Intelligence Hackathon, an official a16z SF Tech Week event run with DECODE.",
		],
		achievements: [
			"Launched the program website, built to meet campus accessibility and privacy requirements.",
			"Opened applications for the Spring 2027 cohort, with early-bird and final rounds.",
			"Helped bring judges and mentors to the Innovation Intelligence Hackathon, which ended in a Demo Day at UC Berkeley on October 11, 2026.",
		],
		skills: ["Program leadership", "Recruiting & interviewing", "Web design", "Brand identity", "Illustration", "HTML / CSS / JavaScript", "Vercel", "Tally", "beehiiv"],
		website: "https://innovators-in-residence.vercel.app",
		websiteLabel: "IIR Website",
	},
	{
		slug: "esrt",
		logo: "/esrt-logo.png",
		title: "AI Tools Intern",
		company: "Empire State Realty Trust (ESRT)",
		tag: "AI · Product · Engineering · Real Estate · Finance",
		period: "Jun – Aug 2026",
		summary: "Built AI tooling for ESRT's lease operations, including Lease Intelligence, a conversational AI tool for querying ESRT's commercial lease terms in plain English.",
		overview: "Empire State Realty Trust (ESRT) owns and operates the Empire State Building and a wider New York commercial and residential portfolio. As an AI Tools Intern on its Lease Administration team, I automated lease abstraction in Harvey AI and built Lease Intelligence, an AI RAG system that lets other teams ask questions about the company's 880 leases.",
		responsibilities: [
			"Taught myself Harvey AI, a legal AI platform, and built lease abstraction automations with its Agents and Playbooks. They produce two abstracts per lease, with one optimized for semantic retrieval and the other formatted verbatim for entry into Yardi Voyager.",
			"Designed and built Lease Intelligence, an AI RAG system that answers plain-English questions about ESRT's commercial leases for teams across Asset Management, Legal, Finance, and AR.",
			"Built it as a Claude (Anthropic API) synthesis layer over Harvey-managed retrieval, on FastAPI and React, deployed to Azure App Service and Static Web Apps, and secured with Entra ID and Managed Identity.",
			"Built an Excel/VBA alert system for letter of credit expirations.",
		],
		achievements: [
			"The Harvey AI abstraction automations are already approved for external auditor use.",
			"Cut lease abstraction time by roughly 50%.",
			"Delivered a working Lease Intelligence prototype that gives 50+ employees self-serve access to all 880 leases.",
			"Modeled an 86% licensing-cost reduction versus per-seat Harvey licenses ($227.3K vs $4.9–32.8K per year).",
			"Presented the production architecture and rollout plan to ESRT leadership.",
			"Saved up to 2 hours a week of manual letter of credit review.",
		],
		challenges: [
			"Production deployment was out of scope because cybersecurity review and system dependencies could not clear in one summer. I built a sandbox prototype on production-shaped architecture and documented the path to implementation.",
			"My direct manager left partway through the internship, and I continued the work without day-to-day guidance.",
			"The source documents were OCR'd PDFs that needed formatting cleanup before field-by-field Yardi entry. Getting Harvey to produce verbatim, Yardi-shaped tables from them took careful playbook design, with human review kept in the loop.",
		],
		skills: ["Harvey AI", "Claude / Anthropic API", "RAG / Retrieval Augmented Generation", "FastAPI", "React", "Microsoft Azure", "Entra ID", "Yardi Voyager", "VBA", "Excel", "Python"],
		related: { label: "Lease Intelligence", href: "/projects/lease-intelligence" },
		website: "https://www.esrtreit.com/",
		websiteLabel: "ESRT's Website",
	},
	{
		slug: "skydeck",
		logo: "/skydeck-logo.png",
		title: "AI Voice Engineering & Product Intern",
		company: "Skyline - Berkeley SkyDeck",
		tag: "AI · Product · Engineering · Real Estate",
		period: "Jan – Mar 2026",
		summary: "Built a real-time AI voice agent for CRE brokers to automate client qualification calls, targeting savings of up to 1.5 hours of call time per day.",
		overview: "Skyline is a Berkeley SkyDeck-backed startup in commercial real estate. I built a real-time voice agent that runs a broker's introductory qualification calls and creates the client profile, and I owned both the engineering and the product side.",
		responsibilities: [
			"Defined the speech-to-text, LLM, and text-to-speech architecture, and evaluated ElevenLabs, Deepgram, Whisper, and Gemini to choose the stack.",
			"Built the React frontend with Tailwind CSS and shadcn/ui, including the Listening, Thinking, and Speaking states.",
			"Owned product requirements and system design from scoping through implementation.",
		],
		achievements: [
			"Delivered a working prototype, from pipeline architecture through the frontend.",
			"Designed for 7–10 minute qualification calls, targeting up to 1.5 hours of call time saved per broker per day.",
		],
		skills: ["React", "Tailwind CSS", "TypeScript", "Python", "STT / LLM / TTS pipeline", "ElevenLabs", "Deepgram", "Whisper", "Gemini", "AI product development"],
	},
	{
		slug: "cgp",
		logo: "/cgp-logo.png",
		title: "Data Insights Intern",
		company: "Cornerstone Global Partners (CGP Group)",
		tag: "AI · Product · Engineering",
		period: "Jun – Aug 2025",
		summary: "Built CANDI, a candidate insights platform, and a browser extension for real-time job-candidate matching, cutting manual screening overhead for a global recruiting firm.",
		overview: "Cornerstone Global Partners (CGP Group) is a recruiting firm, and I joined its GLINT Summer Global Internship in Shanghai to build AI tools for its recruiters. I built a browser extension that scores candidates against a job description, and CANDI, a platform that turns interview transcripts into hiring-manager reports.",
		responsibilities: [
			"Built a browser extension that matches candidates to job descriptions and returns a match score with an explanation, so recruiters can sort candidates without parsing each resume.",
			"Built the CANDI MVP, which covers transcript parsing, objection tracking, candidate scoring, red and green flags, push/pull/stay factors, interview prep, and report generation.",
			"Worked with the data science team to fit the AI workflows into existing recruiting processes.",
		],
		achievements: [
			"CANDI automates the post-interview pipeline from transcript to hiring-manager report.",
			"Hiring-manager report prep dropped from ~45–60 minutes to ~10–15.",
			"Screening time per candidate dropped from ~25–30 minutes to ~12–15.",
		],
		skills: ["Chrome Extensions", "JavaScript", "Python", "Prompt engineering", "Glide", "Airtable", "AI product development"],
		related: { label: "CANDI", href: "/projects/candi" },
		website: "https://www.linkedin.com/company/cornerstone-global-partners/",
		websiteLabel: "CGP's LinkedIn",
	},
	{
		slug: "loeb",
		logo: "/loeb-logo.png",
		title: "NextGen Angel Investor Apprentice",
		company: "Loeb.nyc",
		tag: "Finance",
		period: "Dec 2024 – Jan 2025",
		summary: "Conducted structured due diligence on seven early-stage startups and researched emerging venture opportunities in IP platforms and Shopify A/B testing.",
		overview: "Loeb.nyc is a family office. I was selected for its NextGen Angel Investor Apprentice program, which covers angel investing, venture capital, and startup funding, and I worked with founders, VCs, and Loeb.nyc leadership to evaluate early-stage startups across consumer, AI, and tech.",
		responsibilities: [
			"Ran due diligence on early-stage startups, covering unit economics, market sizing, and valuation benchmarks.",
			"Researched intellectual property platforms and Shopify A/B testing as investment areas, including market opportunity and competitive positioning.",
			"Assessed founder-market fit, scaling potential, and exit strategies for each company.",
			"Took part in portfolio diversification and risk management discussions with program mentors and Loeb.nyc leadership.",
		],
		achievements: [
			"Completed due diligence on seven early-stage startups.",
			"Developed a repeatable framework for evaluating early-stage investments.",
		],
		skills: ["Venture capital", "Due diligence", "Market research", "Financial modeling", "Competitive analysis"],
		website: "https://loeb.nyc",
		websiteLabel: "Loeb.nyc's Website",
	},
	{
		slug: "link-multifamily",
		logo: "/link-multifamily-logo.png",
		title: "Real Estate Acquisition & Portfolio Management Intern",
		company: "Link Multifamily",
		tag: "Real Estate · Finance",
		period: "Jun – Aug 2024",
		summary: "Underwrote multifamily acquisitions and ran monthly financial audits across a $100M+ portfolio at a Dallas multifamily investment firm.",
		overview: "Link Multifamily is a Dallas-based multifamily investment and management firm. I worked on both acquisitions and asset management, underwriting new deals and auditing the existing portfolio each month.",
		responsibilities: [
			"Underwrote acquisitions from T12 statements, rent rolls, debt terms, renovation budgets, CapEx schedules, and pro-forma models.",
			"Ran monthly financial audits across the portfolio, reconciling ledger data with bank statements.",
			"Traced the causes of ledger-to-bank discrepancies to support asset management decisions.",
		],
		achievements: [
			"Kept monthly reporting accurate across a $100M+ portfolio.",
			"Spoke on retrieval-augmented generation at the annual Linfinity Fest, to an audience of nearly 100 industry guests.",
		],
		featured: {
			title: "AI Applications in Real Estate · Linfinity Fest",
			body: "A panel change opened a slot with less than 24 hours' notice. I prepared three slides and gave a seven-minute talk on retrieval-augmented generation at the annual Linfinity Fest, presenting live tech integrations alongside a Google AI specialist and corporate real estate veterans. The audience of nearly 100 industry guests included real estate GPs, active investors, and senior lenders from Texas Old Capital.",
		},
		skills: ["Underwriting", "Pro-forma modeling", "T12 / rent roll analysis", "CapEx budgeting", "Financial auditing", "Variance analysis", "Excel"],
	},
	{
		slug: "aquameridian",
		logo: "/aquameridian-logo.png",
		title: "Founder & Executive Director (U.S. Chapter)",
		company: "AquaMeridian US",
		tag: "Environmental · Science",
		period: "Jun 2022 – Present",
		summary: "Founded and scaled the U.S. chapter of an international ocean conservation nonprofit over 4 years, leading a 12-person student team across coastal cleanups, STEM workshops, and community partnerships engaging 300+ members.",
		overview: "I founded the U.S. chapter of AquaMeridian, an international marine conservation initiative, and have led it for four years as a student-run organization. The chapter runs coastal cleanups, STEM workshops, and an Annual Student Leadership Forum, with DOER Marine and CASA (Community Action for a Sustainable Alameda) as core partners for every beach cleanup.",
		responsibilities: [
			"Recruited, trained, and mentored a 12-person student leadership team, with a succession plan so the chapter can run independently.",
			"Directed strategy, fundraising, and day-to-day operations across all programs.",
			"Built partnerships with DOER Marine and CASA for all beach cleanups, and collaborated with Mission Blue, Shine4Love Teens Club, and the Monterey Bay Giant Kelp Restoration Project (G2KR).",
			"Organized monthly beach cleanups and submitted the debris data to global ocean health databases.",
			"Hosted educational events including \"Robotics for the Real World\" (National Robotics Week, with CP Mentorship), a climate resilience talk with Lauren Eisele, \"Giant Kelp S.O.S.\" with G2KR, and a school talk with AquaMeridian Hong Kong founder Sharon Kwok.",
			"Organized the Lunar New Year Jar Painting Extravaganza, a fundraiser sponsored by Apple Store East Bay for G2KR and Village of the Stars.",
			"Launched the Annual Student Leadership Forum in 2025, connecting students and industry speakers on environmental leadership and careers.",
			"Partnered with the Alameda County Science & Engineering Fair (ACSEF) in 2026, leading local fundraising and returning as a Grand Awards Judge for the energy and computational biology categories.",
			"Launched and sponsored the Ocean Award at ACSEF 2026, which recognizes and funds high school projects in marine conservation.",
		],
		achievements: [
			"Grew the chapter to 300+ community members over four years.",
			"Raised $8,500+ from corporate sponsors and individual donors.",
			"Mobilized 150+ volunteers and collected 2,000+ lbs of marine debris.",
			"Reached 200+ students through education panels and STEM workshops.",
			"Featured in the Alameda Post for student-led environmental leadership.",
		],
		skills: ["Program management", "Fundraising", "Community organizing", "STEM education", "Operations"],
		website: "https://aquameridian-us.org",
		websiteLabel: "AquaMeridian's Website",
	},
]


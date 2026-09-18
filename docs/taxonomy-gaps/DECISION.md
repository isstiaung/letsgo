# Taxonomy expansion: decisions

Date: 2026-09-18. Inputs: the four lens reports in this folder (classifications, founder ideas,
frontier and horizontals, life and business). Decisions below are the parent session's; the
lens reports are evidence, not the decision.

## Why the first taxonomy fell short

It was generated from one prompt with no external reference. Checked against GICS, NAICS, YC,
Crunchbase and CB Insights it covered software-friendly verticals well and missed: physical
capital goods, leisure as an industry, condition-specific consumer health, everything defined by
a technology or a horizontal capability (XR, neurotech, identity, trust and safety, adtech,
personal software), and whole consumer life stages (death, celebrations, hobbies, beauty
services, betting). Of the founder's own 71 ideas only 25 had a clean home.

## New sectors (23)

Each becomes a file in `shared/taxonomy/` with 11 to 14 sub-sectors. The lens blocks named
are the starting drafts; writers merge and verify.

| id | label | scope in one line | draft blocks |
|---|---|---|---|
| xr-spatial-computing | XR & spatial computing | Headsets, smart glasses, optics, XR dev tools, 3D capture, enterprise AR, VR fitness, virtual stores, location-based VR, sensory interfaces | frontier |
| neurotechnology | Neurotechnology & BCI | Invasive and non-invasive BCI, neurostimulation, sleep and dream neurotech, neural data, neuro-rehab, consumer EEG | frontier, founder |
| quantum-frontier-compute | Quantum, photonics & frontier compute | Quantum hardware and software, photonic and neuromorphic compute, cryogenics, post-quantum tooling, HPC | frontier, classifications |
| trust-safety-integrity | Trust, safety & brand protection | Digital risk and brand protection, impersonation, counterfeit detection, anti-piracy, content moderation, fraud, deepfake detection, content provenance and C2PA, scam protection, news credibility | frontier, founder |
| digital-identity-verification | Digital identity & verification | KYC/KYB, biometrics, age assurance, reusable and government digital ID, passkeys, document verification, agent identity | frontier, classifications |
| advertising-adtech | Advertising & adtech | Ad exchanges and DSPs, retail media, OOH and DOOH, radio and print, affiliate, influencer marketing, measurement and attribution, ad fraud, creative automation | frontier, life, founder |
| personal-software-prosumer | Personal software & prosumer tools | Notes, email and calendar clients, browsers, launchers, personal finance, photo management, personal automation and APIs, consumer AI assistants, study tools, consumer privacy | frontier, founder, classifications |
| consumer-health-longevity | Consumer health & longevity | Preventive diagnostics and full-body scans, longevity clinics and biotech, GLP-1 and metabolic care, chronic-condition programs, dental, personalised nutrition, supplements, sleep, wearables-driven health, Ayurveda and complementary medicine | frontier, founder, classifications |
| womens-health-femtech | Women's health & femtech | Fertility and IVF, pregnancy and postpartum, menstrual and menopause care, contraception, PCOS, breast health, sexual wellness, maternal health at scale | life |
| beauty-grooming-aesthetics | Beauty, grooming & aesthetics services | Salons and barbers, spas, medical aesthetics and dermatology clinics, hair restoration, nails and lashes, salon software and supply, at-home services | life |
| disability-accessibility | Disability & accessibility | Assistive technology, mobility devices and prosthetics, accessibility software and compliance, hearing and vision aids, disability services and employment, inclusive design tooling | frontier, life |
| assessment-credentialing | Assessment, testing & credentialing | Standardised testing, proctoring, skills assessment and benchmarking, certifications and licensing exams, work simulations, human-vs-AI evaluation, judgement training | founder |
| physical-security | Physical security | Guarding and manned security, video surveillance and analytics, access control and locks, alarm monitoring, cash logistics, perimeter and screening, security software for guards, consumer security products | frontier, life, founder |
| death-care-estates-grief | Death care, estates & legacy | Funeral homes and cremation, cemeteries, pre-need, wills and probate, estate administration, digital legacy and memorialisation, grief support, body donation | life, founder |
| celebrations-gifting-weddings | Weddings, celebrations & gifting | Wedding planning and marketplaces, venues, catering, gifting and registries, party supplies, cakes and bespoke, festival commerce, greeting and personalised goods | life |
| hobbies-crafts-collectibles | Hobbies, crafts & collectibles | Trading cards and collectibles marketplaces, tabletop and board games, crafts and DIY supplies, model-making, photography gear, gardening, book clubs and reading, musical instrument learning | life |
| betting-gambling-lotteries | Betting, gambling & lotteries | Sportsbooks, casinos and iGaming, lotteries, fantasy sports, prediction markets, odds and data feeds, affiliates, responsible-gambling tooling, sweepstakes | life, classifications |
| regulated-substances-nightlife | Alcohol, cannabis, nicotine & nightlife | Breweries, distilleries and wine, alcohol delivery, cannabis cultivation and retail, nicotine and vaping, bars and nightclubs, nightlife booking, compliance for regulated goods | life, classifications |
| facilities-workplace-services | Facilities & workplace services | Cleaning and janitorial, integrated FM, elevators and building systems, uniforms and linen, pest control, workplace management software, catering and vending, office fit-out, coworking operations | life |
| capital-goods-machinery | Capital goods & machinery | Electrical equipment, industrial machinery OEMs, construction and mining equipment, agricultural machinery, HVAC and pumps, rail rolling stock, equipment rental and leasing, spare parts | classifications |
| maritime-shipping-ocean | Maritime, shipping & ocean | Shipping lines, ports and terminals, shipbuilding, ship management and crewing, maritime software, ocean data, offshore services, marine insurance, blue economy | classifications |
| leisure-attractions-recreation | Leisure, attractions & recreation | Theme parks, museums and cultural venues, cruise, resorts and timeshare, golf and ski, adventure parks, zoos and aquariums, family entertainment centres, attraction ticketing and operations | classifications, life |
| forestry-paper-packaging-print | Forestry, paper, packaging & print | Forestry and timber, pulp and paper, packaging converters, commercial and digital print, labels, publishing production, sustainable packaging materials | classifications |

Consolidation rule: where an existing sub-sector belongs in a new sector (the four adtech
fragments, funerals under spirituality, private-security guarding under defense, home
modification under elder care, the vendor half of KYC under legal, the frontier lens re-homing
list), the existing id is KEPT where it is, its description gains one sentence pointing to the
new sector, and the new sector gets its own, fuller sub-sector. Never delete an id that has
been swiped on.

## Existing sectors

Every existing sector gets the sub-sector additions merged from the four lens proposal tables
(see `ADDITIONS.md`, produced by the synthesis pass), deduplicated, with the same bar as before:
verified examples, dated tailwinds, ids unique across the whole taxonomy. Known cross-sector
duplicates flagged by the classifications lens (the same `rooftop-distributed-solar` id in two
sectors, autonomous vehicles and drones tripled, field service tripled, creator economy six
times) are resolved by keeping one full entry and pointing the others to it in one sentence.

## A second axis: not industry-shaped

Roughly a third of the founder's ideas are business-model or capability plays (roll-ups,
outcome-based pricing, income-share financing, a horizontal AI capability, a consumer hardware
invention, a moonshot). These will never sit in an industry taxonomy. They enter the funnel
through the seed inbox (next build), which tags them and maps them to the nearest sector
without forcing the fit.

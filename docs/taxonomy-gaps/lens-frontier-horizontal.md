# Lens: frontier technology and horizontal categories

Audit of `current-taxonomy.md` (56 sectors, 753 sub-sectors) through one lens: the things an industry-first taxonomy structurally under-represents because they cut across verticals or are defined by a technology or capability rather than a buyer. Date of audit: 2026-09-18. Funding, regulatory and standards signals were checked by web search; where a claim could not be confirmed it is phrased without a number.

**Verdict in one paragraph.** The taxonomy is strong wherever the buyer is an industry (hospitals, farms, banks, factories) and weak wherever the founder's identity is a technology or a horizontal capability. Ten categories where a founder would say "I build in X" have no sector today: XR/spatial computing, quantum and frontier compute, neurotechnology, trust and safety, digital identity, advertising technology, personal/prosumer software, longevity and human performance, accessibility and assistive technology, and physical security. A further ~38 capability-defined sub-sectors (computer vision platforms, simulation, digital twins, vibe coding, PETs, post-quantum cryptography, consumer robotics, exoskeletons, marine robotics, AI-native devices, atmospheric water, ocean energy, geoengineering, and so on) fall between existing homes. The pattern is consistent: the vertical mention exists (for example "verify ages" inside consumer-social T&S, "luxury authentication" inside fashion resale, "counterfeit-prone" inside auto parts) but the vendor category that serves all those verticals does not.

---

## 1. Coverage table

Status key: **covered** = a sub-sector an operator in that space would pick without hesitation; **partial** = the theme is mentioned inside a sub-sector aimed at a different buyer, or only one slice is covered; **none** = no sub-sector a founder in this space would recognise as home.

| # | Category | Status | Closest existing home(s) | What is missing |
|---|---|---|---|---|
| 1 | Spatial computing and XR (headsets, smart glasses, AR/VR software) | partial | fashion-beauty/virtual-try-on-fit-sizing; consumer-social-communities/gaming-social-virtual-worlds; defense-public-safety/training-simulation-personnel; hardware-iot/consumer-electronics-audio | No home for headset and smart-glasses makers, XR optics and displays, XR dev tools and spatial mapping, enterprise AR, XR training vendors, haptics and neural input, VR fitness, virtual stores, location-based VR |
| 2 | 3D content, capture and world models | partial | fashion-beauty/design-product-development-plm (3D sampling); gaming/game-engines-dev-tools | No home for reality capture (Matterport, Polycam), 3D asset generation (Meshy, Tripo), world models (World Labs Marble) |
| 3 | Neurotechnology and brain-computer interfaces | partial | mental-health-wellness/sleep-stress-wearables-biofeedback ("neurostimulation and biofeedback hardware"); life-sciences-biotech/medical-devices-hardware | No BCI (Neuralink, Synchron, Paradromics, Precision), no non-invasive EEG wearables, no neuroprosthetics, no neuromodulation, no neurodiagnostics |
| 4 | Quantum computing (hardware, software, error correction) | none | semiconductors-electronics/photonics-optical-interconnect (interconnect only); semiconductors-electronics/fabless-design-ai-accelerators | Entire quantum stack absent: QPUs, control electronics, error correction, algorithms, cryogenics, quantum cloud |
| 5 | Quantum sensing, networking and post-quantum cryptography | none | cybersecurity/data-security-privacy; telecom-connectivity/network-equipment-optical-silicon | No quantum sensing/metrology, no QKD or quantum networking, no PQC migration vendors despite NIST FIPS 203/204/205 (Aug 2024) |
| 6 | Photonics and unconventional compute (photonic, neuromorphic, thermodynamic, biological) | partial | semiconductors-electronics/photonics-optical-interconnect; fabless-design-ai-accelerators; hardware-iot/edge-ai-hardware | Photonic compute, neuromorphic and analog in-memory chips, thermodynamic/probabilistic compute, biological and DNA compute have no home |
| 7 | Data-centre physical infrastructure (cooling, power, modular, orbital) | partial | ai-infra-tooling/gpu-cloud-compute; real-estate-proptech/industrial-logistics-real-estate ("data-centre shells"); energy-utilities/nuclear-fusion-geothermal | No home for liquid cooling, DC power electronics, modular/edge DC builders, orbital data centres (Starcloud) |
| 8 | Robotics: consumer and home | none | robotics-automation/autonomous-mobile-service-robots (commercial only); hardware-iot/smart-home-consumer-devices | Robot vacuums, mowers, pool robots, home humanoids (1X NEO), companion robots have no home |
| 9 | Robotics: humanoid, surgical, agricultural, warehouse | covered | robotics-automation/humanoids-general-purpose, surgical-medical-robotics, agricultural-robotics, warehouse-fulfillment-robotics | Fine as is |
| 10 | Robotics: delivery (sidewalk, road) | partial | robotics-automation/autonomous-mobile-service-robots ("sidewalks"); logistics-supply-chain/last-mile-parcel-delivery | Sidewalk and road delivery robots (Starship, Serve, Coco) are a distinct operator model not named anywhere |
| 11 | Robotics: exoskeletons and wearable robotics | none | elder-care-aging/home-modification-mobility-equipment; manufacturing-industrial/ehs-safety-compliance | Medical, industrial and consumer exoskeletons (Wandercraft, German Bionic, Hypershell) absent |
| 12 | Robotics: marine and underwater | none | defense-public-safety/border-maritime-security (defence USVs only); energy-utilities/oil-gas-upstream-midstream | Commercial USVs/ROVs/AUVs for ocean data, offshore inspection, seabed survey absent |
| 13 | Autonomous systems | covered | mobility-transport/autonomous-vehicles-robotaxi; robotics-automation/autonomous-vehicles; defense-public-safety/autonomous-systems-defense-tech; aerospace-space/drones-uas | Duplicated across four sectors, but covered |
| 14 | Simulation (physics/CAE, synthetic environments for autonomy) | partial | manufacturing-industrial/plm-cad-engineering; aerospace-space/space-software-simulation-training; robotics-automation/robot-foundation-models-software | Simulation as a product company (Applied Intuition at $15B, PhysicsX near $1B, Synopsys-Ansys closing Jul 2025) has no home |
| 15 | Digital twins | partial | hardware-iot/smart-buildings-energy-metering; manufacturing-industrial/industrial-iot-condition-monitoring; real-estate-proptech/smart-buildings-facilities | The term never appears; no home for twin platforms (Willow, Bentley iTwin, Cintoo) |
| 16 | 3D printing and additive manufacturing (industrial) | covered | manufacturing-industrial/additive-manufacturing-3d-printing; construction-built-environment/offsite-modular-prefab | Fine |
| 17 | Desktop and prosumer 3D printing | partial | manufacturing-industrial/additive-manufacturing-3d-printing (industrial framing); hardware-iot/hardware-design-prototyping | Bambu Lab, Formlabs, Prusa serve a consumer/prosumer market with a different channel and price point |
| 18 | Voice and speech infrastructure (STT/TTS, voice agents) | covered | ai-infra-tooling/voice-multimodal-infra; customer-support-cx/ai-voice-agents; music-audio/voice-ai-audio-generation | Fine |
| 19 | Speech interfaces, dictation, accent and speech clarity | partial | enterprise-saas-productivity/meetings-scheduling-ai-notetakers; customer-support-cx/agent-assist-quality-coaching | Personal dictation (Wispr Flow, in talks at $2B), accent conversion (Sanas), noise/voice clarity (Krisp) absent |
| 20 | Translation and localisation services (LSPs, TMS, MT) | partial | media-entertainment-creators/ai-generated-media-synthetic (dubbing); gaming/game-services-outsourcing (localization) | The $70B language-services market (DeepL, Smartling, Lilt, Lokalise, TransPerfect, RWS) has no home |
| 21 | Computer vision products and platforms | partial | hardware-iot/edge-ai-hardware; agriculture-agtech/food-processing-grading; automotive-ev/adas-autonomy-components; defense-public-safety/law-enforcement-technology | No horizontal CV platform or vision-application home (Roboflow, Landing AI, Viso, retail/safety analytics) |
| 22 | Generative media: image, video, 3D | partial | media-entertainment-creators/ai-generated-media-synthetic (dubbing-led); creator-tools-production | Video/image model companies (Runway $3B, Luma $4B+, Black Forest Labs) have no clean home |
| 23 | Synthetic media: avatars and digital humans | partial | media-entertainment-creators/ai-generated-media-synthetic ("avatars") | Acceptable; would sit better beside generative video |
| 24 | Content authenticity, provenance, watermarking, deepfake detection | none | media-entertainment-creators/rights-licensing-royalties (content ID); cybersecurity/email-phishing-human-risk | C2PA (Pixel 10 native, Sep 2025), EU AI Act Art. 50 transparency (Aug 2026), Truepic, Reality Defender, GetReal, Digimarc: nothing |
| 25 | Trust and safety: content moderation vendors and T&S ops | partial | consumer-social-communities/trust-safety-moderation; gaming/player-support-trust-safety; marketplaces-gig/trust-safety-fraud-for-marketplaces; customer-support-cx/bpo-outsourced-support | Vendor category is split by buyer; no home for Hive, ActiveFence, Cinder, Checkstep, Thorn Safer, moderator wellbeing |
| 26 | Brand protection, digital risk protection, impersonation | partial | legal-compliance/ip-trademark-patent-management ("brand protection"); cybersecurity/email-phishing-human-risk | ZeroFox, Doppel ($600M+ valuation Nov 2025), Red Points, BrandShield, Memcyco absent |
| 27 | Counterfeit and product authentication | partial | automotive-ev/auto-parts-aftermarket ("counterfeit-prone"); fashion-beauty/resale-rental-circular-fashion ("luxury authentication") | No vendor home (Entrupy, Authentic Vision, Systech, Arylla) |
| 28 | Anti-piracy and content protection | partial | media-entertainment-creators/rights-licensing-royalties ("anti-piracy") | MUSO, Irdeto, Friend MTS, OpSec: a one-word mention |
| 29 | Consumer scam and fraud protection (calls, SMS, impersonation) | partial | elder-care-aging/estate-financial-fraud-protection; cybersecurity/fraud-bot-abuse-prevention (B2B) | Truecaller, Hiya, Aura, Bitdefender Scamio: no consumer-protection home |
| 30 | Identity verification and KYC vendors | partial | fintech-payments/fraud-risk-identity; legal-compliance/kyc-aml-financial-crime; hr-recruiting-future-of-work/background-checks-onboarding; dating-relationships/safety-verification-background-checks; govtech-civic/digital-identity-public-infrastructure | Same vendor (Persona $2B, Veriff, Sumsub, Socure) appears in five buyer sectors; no vendor home |
| 31 | Age assurance | partial | consumer-social-communities/trust-safety-moderation ("verify ages"); gaming/real-money-gaming-compliance | UK Online Safety Act age checks live Jul 2025, Persona/Yoti/k-ID: no home |
| 32 | Biometrics (face, palm, voice, liveness) | partial | fintech-payments/fraud-risk-identity ("biometric checks"); defense-public-safety/border-maritime-security | iProov, CLEAR, Paravision, Corsight, Amazon One absent |
| 33 | Reusable digital ID, wallets, verifiable credentials (private) | partial | govtech-civic/digital-identity-public-infrastructure (public sector only) | EU Digital Identity Wallet (mandatory by end-2026), Trinsic, Dock, Yoti reusable ID: no private-sector home |
| 34 | Passkeys, passwordless and password managers | partial | cybersecurity/identity-access-management (enterprise); devtools-infra/auth-user-management | Consumer password managers (1Password, Bitwarden, Proton Pass) and passkey vendors (Hanko, Corbado) absent |
| 35 | Non-human and agent identity | none | cybersecurity/identity-access-management ("non-human identity control") | Astrix (Cisco acquiring), Aembit, Oasis: only a clause |
| 36 | Privacy-enhancing technologies (FHE, MPC, confidential computing) | none | cybersecurity/data-security-privacy; legal-compliance/privacy-data-protection (consent tooling) | Zama (first FHE unicorn Jun 2025), Duality, Fortanix, Opaque absent |
| 37 | Consumer privacy products | none | legal-compliance/privacy-data-protection (enterprise compliance) | Proton, DuckDuckGo, DeleteMe, Incogni, Signal, Cloaked: nothing consumer-facing |
| 38 | Personal software and prosumer tools (notes, email, calendar, launchers) | none | enterprise-saas-productivity/docs-knowledge-management (company buyer); family-parenting-childcare/family-logistics-scheduling | Obsidian, Superhuman, Raycast, Amie, Notion consumer: no sector where the buyer is an individual |
| 39 | Browsers and agentic browsing | none | devtools-infra/ides-dev-environments; ai-infra-tooling/web-data-browser-infra (headless infra) | The Browser Company ($610M to Atlassian, Sep 2025), Brave, Perplexity Comet, OpenAI Atlas absent |
| 40 | Personal finance and budgeting apps | partial | wealth-capital-markets/robo-advisors-digital-wealth; family-parenting-childcare/family-finance-kids-money | Monarch ($75M Series B May 2025 after Mint shutdown), YNAB, Copilot Money absent |
| 41 | Personal AI assistants, memory and companions | partial | dating-relationships/ai-dating-assistants-companions; ai-infra-tooling/foundation-model-labs | Character.AI, Replika, Limitless (Meta acquired Dec 2025), Bee (Amazon acquired Jul 2025): no consumer AI app home |
| 42 | Search, discovery and recommendation | partial | ai-infra-tooling/vector-databases-retrieval; enterprise-saas-productivity/docs-knowledge-management (enterprise search); retail-ecommerce/storefront-platforms (site search); sales-marketing-tech/seo-content-ai-search-visibility | Consumer AI search (Perplexity, Kagi, You.com) and search/rec APIs for agents (Exa $700M, Tavily, Algolia) absent |
| 43 | Advertising technology as its own market | partial | media-entertainment-creators/ad-tech-media-monetization and advertising-agencies-media-buying; sales-marketing-tech/advertising-adtech-measurement; retail-ecommerce/retail-media-advertising; consumer-brands-dtc/growth-marketing-analytics | Four buyer-specific fragments; no OOH/DOOH, affiliate networks, ad verification, clean rooms, creative automation, in-game, audio, AI-answer advertising |
| 44 | Influencer marketing and creator commerce | covered | media-entertainment-creators/influencer-marketing-brand-deals; sales-marketing-tech/creator-influencer-affiliate; fashion-beauty/creator-affiliate-commerce; consumer-social-communities/social-commerce-influencer-marketing | Covered four times; consolidate under an ad-tech sector |
| 45 | Creator monetisation | covered | consumer-social-communities/creator-monetization-tools; media-entertainment-creators/creator-monetization-platforms | Fine (duplicated) |
| 46 | Open source commercialisation and developer communities | none | devtools-infra/source-control-code-review; cybersecurity/application-supply-chain-security | COSS business model, OSS funding/sustainability (Open Collective, Tidelift), OSS compliance (FOSSA), DevRel/community tooling (Common Room, Scarf) absent |
| 47 | No-code, low-code and workflow automation | covered | enterprise-saas-productivity/workflow-automation-low-code | Fine |
| 48 | Vibe coding and AI app generators for non-developers | partial | devtools-infra/ai-coding-assistants-agents ("sold to developers") | Lovable ($13.3B Aug 2026), Replit ($3B), Bolt, Base44 (Wix), v0 sell to non-engineers; a different buyer |
| 49 | Synthetic data | covered | ai-infra-tooling/synthetic-data-curation | Fine |
| 50 | Sensors and instrumentation | covered | hardware-iot/sensors-modules-components; life-sciences-biotech/lab-tools-instruments-automation | Component-supplier framing; novel sensing startups (radar-on-chip, meta-optics, hyperspectral, quantum sensors) partial |
| 51 | Scientific tools, AI for science, autonomous labs | partial | life-sciences-biotech/lab-tools-instruments-automation and drug-discovery-platforms; materials-chemicals-resources/ai-materials-discovery-rd | Lila Sciences ($1.3B+), Periodic Labs ($300M seed), FutureHouse, Emerald Cloud Lab: no "AI for science" home |
| 52 | Research infrastructure and scientific literature tools | none | education-edtech/higher-education-online-degrees; nonprofit-social-impact/grant-management | Elicit, Consensus, Overleaf, SciSpace, Semantic Scholar absent |
| 53 | Synthetic biology and biomanufacturing platforms | partial | food-beverage-restaurants/alternative-protein-food-science; life-sciences-biotech/cell-gene-therapy-advanced-modalities; materials-chemicals-resources/ai-materials-discovery-rd | Platform synbio (Ginkgo, Cradle, Solugen, Arzeda) has no home |
| 54 | Materials science R&D | covered | materials-chemicals-resources/ai-materials-discovery-rd | Fine |
| 55 | Consumer materials innovation: biofabricated leather, next-gen textiles, textile recycling | partial | fashion-beauty/sustainability-traceability-compliance and textile-manufacturing-sourcing; materials-chemicals-resources/plastics-packaging-circularity | Modern Synthesis, Spiber, Syre ($100M + $600M H&M offtake), Circ, Ambercycle absent; MycoWorks' Oct 2025 insolvency shows the cost-curve risk |
| 56 | Sustainable packaging innovation | partial | materials-chemicals-resources/plastics-packaging-circularity (incumbent packaging framing) | Notpla, Sway, Cruz Foam; EU PPWR applies from 12 Aug 2026 |
| 57 | Coatings and surface technology | covered | materials-chemicals-resources/paints-coatings-adhesives | Fine |
| 58 | Energy harvesting and battery-free IoT | none | hardware-iot/sensors-modules-components | Wiliot (Walmart 90M tags), Exeger, Ambient Photonics, e-peas absent |
| 59 | Unconventional generation: wave, tidal, airborne wind, space solar | none | energy-utilities/nuclear-fusion-geothermal; utility-scale-renewables-ipp | CorPower (EUR 53M B round, EU Innovation Fund), Eco Wave Power, Minesto, Kitepower, Aetherflux ($50M A) absent |
| 60 | Weather modification and geoengineering | none | climate-sustainability/carbon-removal-markets | Rainmaker ($25M A, May 2025), Stardust ($60M, Oct 2025), Make Sunsets: nothing |
| 61 | Portable power and consumer backup | partial | consumer-brands-dtc/home-appliances-durables; energy-utilities/energy-storage-bess | EcoFlow, Jackery, Anker SOLIX, Bluetti absent |
| 62 | Home energy management and electrification | partial | energy-utilities/rooftop-distributed-solar and demand-flexibility-vpp; climate-sustainability/building-efficiency-heat-pumps | Base Power ($1B Series C at $4B, Oct 2025), Span, Lunar Energy, Sense: no home for the household electrification stack |
| 63 | Water at consumer scale: atmospheric water, point-of-use | partial | climate-sustainability/water-tech; materials-chemicals-resources/water-treatment-monitoring; consumer-brands-dtc/home-appliances-durables ("water purifiers") | SOURCE Global, Watergen, Uravu Labs, Genesis Systems absent |
| 64 | Accessibility: digital accessibility compliance | none | legal-compliance/compliance-automation-grc | EAA in force 28 Jun 2025; AudioEye, Deque, Level Access, Evinced ($55M C), Fable absent |
| 65 | Assistive technology: vision, hearing, mobility, communication | partial | elder-care-aging/home-modification-mobility-equipment; education-edtech/special-needs-learning-support; family-parenting-childcare/special-needs-pediatric-therapy | Be My Eyes, OrCam, OTC hearing aids (FDA rule 2022, AirPods Pro hearing-aid feature 2024), Ottobock (EUR 4.2B IPO Oct 2025), Open Bionics, Tobii Dynavox, Voiceitt absent |
| 66 | Human performance, longevity and nutrition science | partial | consumer-brands-dtc/health-wellness-supplements; sports-fitness/sports-nutrition-supplements and recovery-sports-medicine-msk; healthcare-delivery/telehealth-virtual-care and diagnostics-labs-imaging | Longevity biotech (NewLimit $1.6B, Altos, Retro), preventive diagnostics (Function $2.5B, Neko $1.8B, Prenuvo), longevity clinics, personalised nutrition (Zoe, Nourish $70M), GLP-1 telehealth, sleep tech (Eight Sleep $1.5B): no sector |
| 67 | Assessment and evaluation of people | covered | hr-recruiting-future-of-work/ai-interviewing-assessment; skilling-workforce/certification-assessment-credentialing; education-edtech/ai-tutors-assessment | Fine |
| 68 | Assessment and evaluation of AI (evals, governance, audit) | partial | ai-infra-tooling/llm-observability-evals and ai-security-guardrails; legal-compliance/compliance-automation-grc | AI governance and third-party audit (Credo AI, Holistic AI; EU AI Act GPAI duties Aug 2025, ISO/IEC 42001) absent |
| 69 | Wearables and body sensing | covered | hardware-iot/wearables-health-devices; sports-fitness/connected-fitness-wearables; mental-health-wellness/sleep-stress-wearables-biofeedback | Fine; smart glasses and neural-input bands belong in XR |
| 70 | AI-native consumer devices (pendants, pins, recorders) | none | hardware-iot/consumer-electronics-audio | Plaud ($250M ARR, bootstrapped), Rabbit, Friend; Limitless to Meta, Bee to Amazon, Humane to HP: a category with three exits and no home |
| 71 | Smart home | covered | hardware-iot/smart-home-consumer-devices; home-local-services/home-security-smart-home | Fine |
| 72 | Consumer IoT | covered | hardware-iot (whole sector) | Fine |
| 73 | Audio hardware | covered | music-audio/instruments-audio-hardware; hardware-iot/consumer-electronics-audio | Fine; hearing tech is the gap (row 65) |
| 74 | Consumer drones and imaging | partial | aerospace-space/drones-uas (commercial); robotics-automation/drones-aerial-robotics | Insta360 (STAR IPO Jun 2025, >CNY 70B), DJI consumer, Zero Zero Robotics absent |
| 75 | Physical security: enterprise video, access control, screening, GSOC | partial | home-local-services/home-security-smart-home (consumer); defense-public-safety/private-security-guarding and law-enforcement-technology; real-estate-proptech/smart-buildings-facilities (access control) | Verkada ($5.8B Dec 2025), Flock ($7.5B), Brivo, Evolv/Xtract One, ZeroEyes, Ontic ($230M C), Asylon: no sector |
| 76 | Virtual production, motion capture, real-time VFX | partial | media-entertainment-creators/film-tv-production-studios; gaming/game-engines-dev-tools | Disguise, Mo-Sys, Move AI, Rokoko absent |
| 77 | Kids' AI toys and companions | partial | family-parenting-childcare/kids-devices-parental-controls | Acceptable |
| 78 | Location-based entertainment and immersive experiences | partial | media-entertainment-creators/live-events-ticketing-experiences ("immersive experiences") | Sandbox VR (80+ sites, $300M lifetime sales), Zero Latency, Meow Wolf: belongs in XR |

---

## 2. Proposal table

Row types: `new-sector` rows are followed (in section 2b) by a block listing 9 to 14 sub-sector ids. `new-subsector` rows attach to an existing sector id. Overlaps with existing sub-sectors are called out so they can be re-homed rather than duplicated.

### 2a. All proposal rows

| type | parent | proposed_id | label | why | examples |
|---|---|---|---|---|---|
| new-sector | new | xr-spatial-computing | XR & spatial computing | Headsets, smart glasses and the software, optics, content and input around them; Meta Ray-Ban Display + Neural Band (Sep 2025), Android XR, Even Realities ($1B, Jul 2026), XREAL ($1B, Jan 2026), Sesame ($250M B, Oct 2025); sub-sectors in block S1 | Even Realities — camera-free display smart glasses; Niantic Spatial — visual positioning and spatial mapping platform |
| new-sector | new | quantum-frontier-compute | Quantum & frontier compute | Quantum plus post-CMOS compute and the physical infrastructure of AI; PsiQuantum $1B at $7B and Quantinuum $600M at $10B (Sep 2025), IonQ–Oxford Ionics $1.075B, NIST PQC standards (2024), Lightmatter $4.4B; sub-sectors in block S2 | PsiQuantum — photonic fault-tolerant quantum computer; Lightmatter — photonic interconnect for AI data centres |
| new-sector | new | neurotechnology | Neurotechnology & BCI | Implantable and non-invasive brain interfaces, neuromodulation and neuroprosthetics; Neuralink $650M at $9B pre (Jun 2025), Synchron $200M D (Nov 2025), Precision 510(k) (2025), Paradromics FDA-approved Connect-One study and real-time speech (2026), Science PRIMA CE mark; sub-sectors in block S3 | Synchron — endovascular BCI (Stentrode); Precision Neuroscience — thin-film cortical electrode array |
| new-sector | new | trust-safety-integrity | Trust & safety | The vendor market that serves every platform's abuse, fraud, impersonation and authenticity problems; UK Online Safety Act enforcement (Jul 2025), EU DSA transparency duties, Hive $2B, Doppel $600M+ (Nov 2025), C2PA in Pixel 10; sub-sectors in block S4 | Hive — content moderation and detection APIs; Doppel — social engineering and brand impersonation defence |
| new-sector | new | digital-identity-verification | Digital identity & verification | Verifying who or what is on the other end, across every buyer sector; Persona $200M D at $2B (Apr 2025), Ofcom age checks live, EU Digital Identity Wallet mandate (2026), passkeys adoption, Cisco acquiring Astrix; sub-sectors in block S5 | Persona — identity verification and KYB platform; iProov — biometric liveness and genuine-presence assurance |
| new-sector | new | advertising-adtech | Advertising technology | Ad tech is a founder identity and a $700B+ media market with its own conferences, exits and regulation; StackAdapt $235M (Feb 2025), T-Mobile–Vistar $600M, WPP–InfoSum, DoubleVerify–Rockerbox, cookie deprecation reversal; consolidates four existing fragments; sub-sectors in block S6 | The Trade Desk — independent demand-side platform; Vistar Media — digital out-of-home SSP (T-Mobile) |
| new-sector | new | personal-software-prosumer | Personal software & prosumer tools | Software an individual buys for their own life: notes, email, calendar, browser, finance, photos, launchers, AI assistants; Atlassian–Browser Company $610M, Grammarly→Superhuman rebrand (Oct 2025), Monarch $75M B, Wispr talks at $2B, Meta–Limitless; sub-sectors in block S7 | Obsidian — local-first notes and knowledge base; Raycast — launcher and personal automation for Mac/Windows/iOS |
| new-sector | new | longevity-human-performance | Longevity & human performance | Healthspan as a consumer and biotech market: preventive diagnostics, longevity biotech, metabolic health, sleep, recovery; Function $298M at $2.5B (Nov 2025), Oura $11B, Neko $1.8B, Prenuvo $120M, NewLimit $1.6B, Eight Sleep $1.5B, Nourish $70M; sub-sectors in block S8 | Function Health — 160+ lab tests and MRI membership; NewLimit — epigenetic reprogramming therapeutics |
| new-sector | new | accessibility-assistive-tech | Accessibility & assistive technology | 1.3B people with disabilities; European Accessibility Act in force 28 Jun 2025 (fines to 4% of revenue), FDA OTC hearing aids, Ottobock EUR 4.2B IPO (Oct 2025), Evinced $55M C, Wandercraft $75M D + FDA clearances; sub-sectors in block S9 | Evinced — AI digital accessibility testing for dev teams; Ottobock — prosthetics and exoskeletons |
| new-sector | new | physical-security | Physical security & surveillance | Enterprise and municipal security hardware and software, distinct from consumer alarms and defence; Verkada $5.8B (Dec 2025), Flock $7.5B (Mar 2025), Ontic $230M C (KKR), Asylon $24M B, Evolv FTC settlement (a governance signal); sub-sectors in block S10 | Verkada — cloud video, access and sensors; Flock Safety — licence-plate readers and city cameras |
| new-subsector | ai-infra-tooling | computer-vision-platforms | Computer vision platforms | Horizontal tooling and vertical vision apps (defect detection, retail analytics, workplace safety) that none of the buyer sectors own; Roboflow $40M B (GV), 25,000+ orgs; YOLO ecosystem | Roboflow — dataset-to-deployment vision platform; Landing AI — visual inspection and vision agents |
| new-subsector | ai-infra-tooling | search-retrieval-recommendation-apis | Search & recommendation APIs | Search built for agents and product discovery, separate from vector DBs; Exa $85M B at $700M (Sep 2025), Tavily, Brave Search API; Algolia and Constructor on the commerce side | Exa — neural web search API for AI agents; Algolia — hosted search and recommendations |
| new-subsector | ai-infra-tooling | world-models-spatial-intelligence | World models & spatial AI | Generative 3D/4D world models used by games, robotics and film; World Labs $230M then Marble commercial launch (Nov 2025), Google Genie, Decart; overlaps XR block 3D content | World Labs — Marble generative 3D world model; Decart — real-time interactive video/world models |
| new-subsector | ai-infra-tooling | data-center-infrastructure-cooling-power | Data-centre infrastructure | Liquid cooling, power electronics, modular and orbital data centres for AI load; Starcloud $2.3B (Aug 2026) with H100 in orbit, Crusoe multi-GW builds, Vertiv/Schneider incumbents | Crusoe — AI data-centre developer; LiquidStack — immersion and direct-to-chip liquid cooling |
| new-subsector | legal-compliance | ai-governance-audit | AI governance & audit | Inventory, risk classification, conformity assessment and third-party audit of AI systems; EU AI Act GPAI obligations (Aug 2025) and high-risk rules (Aug 2026), ISO/IEC 42001, Colorado AI Act | Credo AI — AI governance and compliance platform; Holistic AI — AI risk management and audits |
| new-subsector | manufacturing-industrial | ai-physics-simulation-cae | AI physics simulation & CAE | AI surrogates and GPU-native solvers replacing legacy CAE; PhysicsX $135M+ B near $1B (Jun 2025, Siemens and Applied Materials in), Synopsys closed Ansys (Jul 2025), Luminary Cloud, Neural Concept | PhysicsX — AI-native engineering simulation; Luminary Cloud — GPU-native CFD/FEA SaaS |
| new-subsector | robotics-automation | simulation-synthetic-environments | Simulation for autonomy | Synthetic environments and sim-to-real for vehicles, robots and defence; Applied Intuition $600M F at $15B (Jun 2025), NVIDIA Omniverse/Isaac, Duality, Parallel Domain | Applied Intuition — vehicle-intelligence simulation and tooling; Duality AI — Falcon digital-twin simulation |
| new-subsector | manufacturing-industrial | digital-twins-operations | Digital twins | Operational twins of plants, buildings, cities and networks; CoStar–Matterport $1.6B (Feb 2025), Bentley iTwin, Siemens Xcelerator, Willow | Willow — digital twin platform for buildings and infrastructure; Bentley Systems — iTwin infrastructure twins |
| new-subsector | media-entertainment-creators | generative-video-image-models | Generative video & image | Foundation models and tools for image/video generation, separate from dubbing; Runway $308M at $3B (Apr 2025), Luma $900M C at $4B+ (Nov 2025), Black Forest Labs, Kling, Pika | Runway — Gen-4 video models and editor; Luma AI — Dream Machine and Ray3 video models |
| new-subsector | media-entertainment-creators | virtual-production-motion-capture | Virtual production & mocap | LED volumes, real-time engines on set, markerless motion capture; Disguise, Mo-Sys, Vū Studios, Move AI, Rokoko; Autodesk bought Wonder Dynamics (2024) | Disguise — real-time virtual production servers; Move AI — markerless AI motion capture |
| new-subsector | robotics-automation | consumer-home-robotics | Consumer & home robotics | Robot vacuums, mowers, pool cleaners, companions and home humanoids; iRobot Chapter 11 (Dec 2025) while Roborock/Ecovacs take share, 1X NEO preorders, Matic, Segway Navimow | Roborock — robot vacuums and mops; Matic — indoor mapping home robot |
| new-subsector | robotics-automation | exoskeletons-wearable-robotics | Exoskeletons | Industrial, medical and consumer powered exoskeletons; Hypershell $120M B (2025–26, ~$400M+), Wandercraft $75M D and FDA clearances, Ekso, German Bionic; cross-ref accessibility block | Hypershell — consumer hiking exoskeleton; German Bionic — industrial lifting exoskeleton |
| new-subsector | robotics-automation | marine-underwater-robotics | Marine & underwater robotics | Commercial USVs, ROVs and AUVs for ocean data, offshore energy and seabed survey; Saildrone $60M (May 2025) + $50M from Lockheed (Oct 2025), Ocean Infinity, Bedrock, Nauticus | Saildrone — long-endurance uncrewed surface vehicles; Greensea IQ — autonomy software and hull-crawling robots |
| new-subsector | robotics-automation | sidewalk-delivery-robots | Delivery robots | Sidewalk and low-speed road delivery operators; Starship $50M C (Oct 2025), 2,700 robots, Uber Eats deal; Serve Robotics public with DoorDash/Uber; Coco, Avride | Starship Technologies — sidewalk delivery network; Serve Robotics — sidewalk robots for food delivery |
| new-subsector | materials-chemicals-resources | next-gen-materials-biofabrication | Biofabricated materials | Mycelium, bacterial cellulose and protein-based leather and fibre alternatives; Modern Synthesis, Spiber, Bolt Threads; MycoWorks' Oct 2025 liquidation is the cost-curve warning | Modern Synthesis — bacterial-cellulose textile; Spiber — brewed protein fibre |
| new-subsector | materials-chemicals-resources | textile-recycling-fiber-to-fiber | Textile-to-textile recycling | Chemical and mechanical fibre-to-fibre recycling driven by EU textile EPR and brand offtakes; Syre $100M A + $600M H&M offtake, Circ, Ambercycle, Reju | Syre — recycled polyester at hyperscale; Circ — polycotton separation and recycling |
| new-subsector | materials-chemicals-resources | sustainable-packaging-innovation | Sustainable packaging startups | Seaweed, fibre and mycelium packaging replacing single-use plastic; EU PPWR applies 12 Aug 2026; Notpla GBP 20M A+, Sway, Cruz Foam, Ecovative | Notpla — seaweed-based packaging; Sway — seaweed-based flexible film |
| new-subsector | energy-utilities | ocean-wave-tidal-energy | Ocean energy | Wave and tidal generators moving to first farms; CorPower EUR 53M B round plus EUR 40M EU Innovation Fund and EIC (2025), Eco Wave Power listed, Minesto, Orbital Marine | CorPower Ocean — wave energy converters; Eco Wave Power — onshore wave energy |
| new-subsector | energy-utilities | airborne-wind-space-solar | Airborne wind & space solar | Kites, tethered drones and orbital power beaming; Aetherflux $50M A (Apr 2025) with DoD funding and 2026 demo, Kitepower, Overview Energy | Aetherflux — space solar via infrared lasers; Kitepower — airborne wind energy systems |
| new-subsector | hardware-iot | energy-harvesting-ambient-iot | Energy harvesting & battery-free IoT | Ambient light/RF harvesting and battery-free tags; Wiliot ($345M+ raised, Walmart 90M tags by 2026, Avery Dennison $75M), Exeger, Ambient Photonics, e-peas | Wiliot — battery-free Bluetooth IoT pixels; Exeger — Powerfoyle indoor solar cells |
| new-subsector | energy-utilities | portable-power-consumer-backup | Portable power stations | Consumer power stations, balcony solar and plug-in home backup; EcoFlow, Jackery, Anker SOLIX, Bluetti; German balcony-solar rules and US outage exposure | EcoFlow — portable power and home backup; Anker SOLIX — balcony solar and power stations |
| new-subsector | energy-utilities | home-energy-management-electrification | Home electrification | Home batteries as utility, smart panels, whole-home energy management; Base Power $1B C at $4B (Oct 2025, 100 MWh deployed), Span, Lunar Energy, Tesla Powerwall | Base Power — home battery as a retail electricity plan; Span — smart electrical panel |
| new-subsector | materials-chemicals-resources | atmospheric-water-point-of-use | Atmospheric water & point-of-use | Water-from-air and off-grid point-of-use generation; SOURCE Global hydropanels, Watergen, Uravu Labs (Bengaluru, renewable-heat AWG), Genesis Systems | SOURCE Global — solar hydropanels making drinking water; Uravu Labs — renewable-energy atmospheric water |
| new-subsector | professional-services | localisation-translation-services | Localisation & translation | The language-services market (LSPs, TMS, MT) being rebuilt by AI; DeepL at $2B, Smartling, Lilt, Lokalise, Phrase, RWS, TransPerfect | DeepL — neural machine translation for business; Smartling — translation management platform |
| new-subsector | customer-support-cx | accent-speech-enhancement | Accent & speech clarity | Real-time accent conversion and noise/voice enhancement for contact centres; Sanas $65M B at $500M+ (Feb 2025, Teleperformance strategic), Krisp, Tomato.ai | Sanas — real-time accent translation; Krisp — noise cancellation and accent conversion SDK |
| new-subsector | devtools-infra | open-source-sustainability-compliance | Open source sustainability & compliance | OSS funding, licensing, SBOM and maintainer economics; Sonar bought Tidelift (2024), Open Collective, FOSSA, GitHub Sponsors, EU CRA obligations | FOSSA — open source license and SBOM compliance; Open Collective — fiscal hosting for OSS projects |
| new-subsector | devtools-infra | developer-community-devrel-tools | Developer community & DevRel tools | Community analytics, developer marketing and adoption telemetry for developer-first companies; Common Room, Scarf, daily.dev, Postman bought Orbit | Common Room — community and intent signals; Scarf — open source adoption analytics |
| new-subsector | devtools-infra | vibe-coding-app-generators | Vibe coding & app generators | Prompt-to-app builders sold to non-engineers; Lovable $400M C at $13.3B (Aug 2026), Replit $250M at $3B (Sep 2025), Wix–Base44, Bolt, v0, Emergent | Lovable — prompt-to-full-stack app builder; Replit — agentic app building and hosting |
| new-subsector | hardware-iot | ai-native-consumer-devices | AI-native consumer devices | Pendants, pins, recorders and rings whose product is an assistant; Meta–Limitless (Dec 2025), Amazon–Bee (Jul 2025), HP–Humane, Plaud $250M ARR bootstrapped, Sesame glasses | Plaud — AI voice recorder and note-taker; Rabbit — r1 pocket AI device |
| new-subsector | cybersecurity | privacy-enhancing-technologies | Privacy-enhancing technologies | FHE, MPC, confidential computing and clean-room cryptography; Zama first FHE unicorn (Jun 2025), Duality, Fortanix, Opaque, Enveil; NIST PEC guidance | Zama — fully homomorphic encryption tooling; Fortanix — confidential computing and key management |
| new-subsector | cybersecurity | post-quantum-cryptography-migration | Post-quantum cryptography | Crypto-agility inventory and PQC migration for enterprises and devices; NIST FIPS 203/204/205 (Aug 2024), NSA CNSA 2.0 deadlines, PQShield, SandboxAQ, QuSecure | PQShield — PQC hardware and software IP; SandboxAQ — AQtive Guard cryptographic inventory |
| new-subsector | life-sciences-biotech | ai-for-science-autonomous-labs | AI for science & autonomous labs | AI scientists plus robotic labs for materials, chemistry and biology; Lila $550M raised at $1.3B+ (Oct 2025), Periodic Labs $300M seed (Sep 2025), FutureHouse/Edison, Emerald Cloud Lab | Lila Sciences — autonomous AI science factories; Periodic Labs — AI scientists for materials discovery |
| new-subsector | education-edtech | research-tools-scientific-literature | Research & literature tools | Tools for researchers: literature search, synthesis, writing, reference management; Elicit, Consensus, SciSpace, Overleaf (Digital Science), Semantic Scholar | Elicit — AI research assistant over papers; Consensus — evidence search over scientific literature |
| new-subsector | life-sciences-biotech | synthetic-biology-biomanufacturing | Synthetic biology & biomanufacturing | Engineered organisms and enzymes as a platform for chemicals, materials, food and pharma; Cradle $73M B (IVP), Solugen, Ginkgo, Arzeda; Ginkgo/Amyris show the scaling risk | Cradle — generative AI protein engineering; Solugen — bio-based chemicals manufacturing |
| new-subsector | hardware-iot | novel-sensing-imaging-components | Novel sensing & imaging | Radar-on-chip, meta-optics, hyperspectral, FMCW lidar and other new sensing primitives sold into many verticals; Vayyar, Metalenz, Aeva, Ouster, Living Optics | Vayyar — 4D imaging radar-on-chip; Metalenz — meta-optics for cameras and polarisation sensing |
| new-subsector | hardware-iot | desktop-prosumer-3d-printing | Desktop 3D printing | Consumer and prosumer printers, materials and model marketplaces; Bambu Lab's rise, Formlabs, Prusa, Elegoo, Creality; MakerWorld/Printables | Bambu Lab — high-speed consumer 3D printers; Formlabs — prosumer resin and SLS printers |
| new-subsector | hardware-iot | consumer-drones-action-cameras | Consumer drones & imaging | Consumer drones, action and 360 cameras; Insta360 STAR IPO (Jun 2025, >CNY 70B), DJI consumer, Zero Zero Robotics HoverAir, GoPro | Insta360 — 360 and action cameras; Zero Zero Robotics — HoverAir self-flying camera drones |
| new-subsector | climate-sustainability | weather-modification-geoengineering | Weather modification & geoengineering | Cloud seeding, marine cloud brightening and stratospheric aerosol ventures; Rainmaker $25M A (May 2025), Stardust $60M (Oct 2025, largest SRM round), Make Sunsets | Rainmaker — drone-based cloud seeding; Stardust Solutions — stratospheric aerosol injection R&D |

### 2b. Sub-sector blocks for proposed new sectors

Each block lists the sub-sectors a founder in that sector would expect to pick from. Existing sub-sectors that should be re-homed or cross-referenced are marked.

#### S1. xr-spatial-computing — XR & spatial computing (13)

| proposed_id | label | note | examples |
|---|---|---|---|
| headsets-smart-glasses | Headsets & smart glasses | Consumer and enterprise devices | Even Realities — display glasses; XREAL — AR glasses (Android XR partner) |
| xr-optics-displays-components | XR optics & displays | Waveguides, microLED, eye tracking | Lumus — reflective waveguides; Dispelix — waveguide displays |
| spatial-input-haptics-neural | Input, haptics & neural bands | Hand, eye, EMG and haptic input | bHaptics — haptic suits and gloves; Doublepoint — wrist gesture detection |
| xr-dev-tools-spatial-mapping | XR dev tools & spatial mapping | SDKs, VPS, AR cloud | Niantic Spatial — VPS and spatial platform; Auki Labs — collaborative spatial computing |
| 3d-capture-reality-scanning | 3D capture & reality scanning | Scans of real spaces and objects | Matterport (CoStar) — 3D building capture; Polycam — phone-based 3D scanning |
| 3d-content-generation-assets | 3D content generation | Text/image to 3D assets; overlaps world-models row | Meshy — AI 3D asset generation; Tripo — 3D model generation |
| enterprise-ar-frontline | Enterprise AR & frontline | Remote assist, work instructions | RealWear — industrial head-mounted computers; TeamViewer Frontline — AR workflows |
| xr-training-simulation | XR training & simulation | Corporate, medical, defence training; cross-ref defense/training-simulation-personnel | Strivr — enterprise VR training; Osso VR — surgical VR training |
| vr-fitness-wellness | VR fitness & wellness | Subscription fitness in headsets | Supernatural (Meta) — VR workouts; FitXR — VR fitness classes |
| virtual-stores-spatial-commerce | Virtual stores & spatial commerce | 3D storefronts, product twins; cross-ref fashion/virtual-try-on | Obsess — virtual store experiences; Threekit — 3D product configurators |
| social-vr-virtual-worlds | Social VR & virtual worlds | Re-home consumer-social/gaming-social-virtual-worlds | VRChat — social VR platform; Rec Room — UGC virtual world |
| location-based-vr-immersive | Location-based VR & immersive venues | Physical venues and franchises | Sandbox VR — franchised VR arenas; Zero Latency — free-roam VR venues |
| volumetric-telepresence-3d-video | Volumetric video & telepresence | 3D calls, holographic displays | Google Beam — 3D video calling; Looking Glass — holographic displays |

#### S2. quantum-frontier-compute — Quantum & frontier compute (12)

| proposed_id | label | note | examples |
|---|---|---|---|
| quantum-hardware-qpus | Quantum hardware & QPUs | Superconducting, trapped ion, neutral atom, photonic | PsiQuantum — photonic QPU; QuEra — neutral-atom quantum computers |
| quantum-error-correction-control | Error correction & control | Decoders, control electronics | Riverlane — QEC decoder stack; Quantum Machines — quantum control systems |
| quantum-software-algorithms | Quantum software & algorithms | Compilers, applications, cloud access | Classiq — quantum algorithm design platform; Q-CTRL — quantum infrastructure software |
| quantum-sensing-metrology | Quantum sensing & metrology | Clocks, magnetometers, gravimeters, navigation | Infleqtion — quantum clocks and sensors; Qnami — quantum diamond microscopy |
| quantum-networking-qkd | Quantum networking & QKD | Entanglement distribution, secure links | Qunnect — quantum network hardware; ID Quantique — QKD systems |
| post-quantum-cryptography | Post-quantum cryptography | Same as cybersecurity row; cross-list | PQShield — PQC IP; SandboxAQ — crypto-agility |
| cryogenics-enabling-supply-chain | Cryogenics & enabling supply chain | Dilution fridges, cabling, lasers | Bluefors — dilution refrigerators; Maybell Quantum — compact cryostats |
| photonic-computing-interconnect | Photonic compute & interconnect | Re-home semis/photonics-optical-interconnect | Lightmatter — Passage photonic interconnect; Celestial AI — photonic fabric |
| neuromorphic-analog-compute | Neuromorphic & analog compute | Spiking and in-memory chips | BrainChip — Akida neuromorphic IP; Innatera — spiking neural processors |
| thermodynamic-probabilistic-compute | Thermodynamic & probabilistic compute | Physics-based sampling hardware | Extropic — thermodynamic sampling chips; Normal Computing — probabilistic computing |
| biological-dna-compute-storage | Biological & DNA compute/storage | Wetware and molecular storage | Cortical Labs — CL1 neuron-silicon computer (Mar 2025); Biomemory — DNA data storage |
| data-center-infrastructure | Data-centre infrastructure | Same as ai-infra row; cross-list | Crusoe — AI DC developer; Starcloud — orbital data centres ($2.3B, Aug 2026) |

#### S3. neurotechnology — Neurotechnology & BCI (10)

| proposed_id | label | note | examples |
|---|---|---|---|
| implantable-bci | Implantable BCI | Cortical and endovascular interfaces | Neuralink — N1 implant; Paradromics — Connexus BCI |
| non-invasive-bci-eeg-wearables | Non-invasive BCI & EEG wearables | Headbands, earbuds, TD-fNIRS | Kernel — Flow headset; Emotiv — EEG headsets |
| neuromodulation-therapeutic-devices | Neuromodulation devices | tDCS, vagus, ultrasound therapies | Flow Neuroscience — tDCS for depression; Cala Health — wrist neuromodulation for tremor |
| neuroprosthetics-vision-restoration | Neuroprosthetics & restoration | Vision, hearing, spinal restoration | Science Corporation — PRIMA retinal implant (CE mark); Onward Medical — ARC spinal cord stimulation |
| consumer-neurostim-sleep-focus | Consumer neurostim: sleep & focus | Cross-ref mental-health/sleep-stress-wearables-biofeedback | Elemind — sleep neurostimulation headband; Somnee — sleep headband |
| neurodiagnostics-brain-monitoring | Neurodiagnostics & monitoring | Point-of-care EEG, digital biomarkers | Ceribell — point-of-care EEG (public); Beacon Biosignals — EEG analytics |
| neuro-rehabilitation-robotics | Neuro-rehabilitation devices | BCI-driven and wearable rehab | Neurolutions — IpsiHand stroke rehab; Cionic — neural sleeve for gait |
| cognitive-assessment-digital-biomarkers | Cognitive assessment | Digital cognitive screening | Linus Health — cognitive assessment platform; Altoida — digital biomarkers for cognition |
| neural-interface-components-electrodes | Electrodes & neural components | Arrays, ASICs, thin-film | Blackrock Neurotech — Utah arrays; Axoft — soft neural implants |
| neuro-data-foundation-models | Neural data & brain foundation models | Decoding models and data platforms | Piramidal — EEG foundation model; Synchron — Chiral neural foundation model |

#### S4. trust-safety-integrity — Trust & safety (11)

| proposed_id | label | note | examples |
|---|---|---|---|
| content-moderation-ai-platforms | Content moderation AI | Detection models and APIs | Hive — moderation APIs; ActiveFence — harmful-content intelligence |
| trust-safety-ops-tooling | T&S operations tooling | Case management, review queues | Cinder — T&S case management; Checkstep — moderation and DSA workflow |
| brand-protection-digital-risk | Brand protection & digital risk | Impersonation, phishing domains, fake apps | Doppel — social engineering defence; Red Points — brand protection and takedowns |
| anti-counterfeit-product-authentication | Anti-counterfeit & authentication | Physical product verification | Entrupy — AI luxury authentication; Authentic Vision — holographic fingerprint tags |
| anti-piracy-content-protection | Anti-piracy & content protection | Re-home the mention in media/rights-licensing-royalties | MUSO — piracy measurement and takedowns; Irdeto — content protection |
| content-authenticity-deepfake-detection | Content authenticity & deepfake detection | Provenance (C2PA), watermarking, detection | Truepic — C2PA provenance; GetReal Security — deepfake detection ($17.5M A) |
| consumer-scam-protection | Consumer scam & call protection | Calls, SMS, identity theft | Truecaller — caller ID and spam blocking; Aura — consumer identity and scam protection |
| child-safety-csam-prevention | Child safety & CSAM prevention | Detection, reporting, parental tooling; age assurance sits in identity | Thorn — Safer CSAM detection; Bark — child monitoring |
| misinformation-election-integrity | Misinformation & narrative intelligence | Ratings, OSINT, influence ops | NewsGuard — source reliability ratings; Graphika — network analysis of influence ops |
| moderation-workforce-wellbeing | Moderation workforce & wellbeing | Outsourced review and moderator health | TaskUs — outsourced T&S teams; Zevo Health — moderator wellbeing programmes |
| ts-regulatory-transparency-compliance | T&S regulatory compliance | DSA/OSA reporting, risk assessments | Tremau — DSA compliance platform; TrustLab — measurement and compliance |

#### S5. digital-identity-verification — Digital identity & verification (12)

| proposed_id | label | note | examples |
|---|---|---|---|
| identity-verification-kyc-vendors | Identity verification & KYC | Re-home the vendor side of fintech/fraud-risk-identity and legal/kyc-aml | Persona — IDV platform; Veriff — document and face verification |
| biometrics-face-palm-voice | Biometrics & liveness | Face, palm, voice, injection-attack defence | iProov — liveness assurance; Paravision — face recognition SDK |
| age-assurance | Age assurance | Estimation and verification for platforms | Yoti — facial age estimation; k-ID — age assurance for games ($45M A) |
| reusable-identity-wallets-credentials | Reusable ID & verifiable credentials | Private wallets, EUDI ecosystem | Trinsic — reusable identity network; Dock — verifiable credentials platform |
| passkeys-passwordless-password-managers | Passkeys & password managers | Consumer and B2B2C auth | 1Password — password and passkey manager; Hanko — passkey authentication |
| proof-of-personhood | Proof of personhood | Human-vs-bot credentials | World (Tools for Humanity) — iris-based World ID; Humanity Protocol — palm-based credentials |
| device-intelligence-behavioral-biometrics | Device & behavioural intelligence | Fingerprinting, behaviour, risk signals | Fingerprint — device identification; BioCatch — behavioural biometrics |
| non-human-agent-identity | Non-human & agent identity | Machine, workload and AI-agent identity | Astrix Security — NHI security (Cisco); Aembit — workload identity |
| business-verification-kyb | Business verification (KYB) | Entity and UBO verification | Middesk — business identity; Trulioo — global KYB/KYC |
| identity-orchestration-decisioning | Identity orchestration | Onboarding flows and decisioning | Alloy — identity decisioning; Sardine — fraud and identity risk |
| identity-theft-monitoring-consumer | Consumer identity protection | Monitoring and restoration | Aura — identity protection; LifeLock (Gen) — identity theft protection |
| physical-identity-travel-access | Physical identity & travel | Airports, venues, e-gates | CLEAR — biometric identity lanes; IDEMIA — border and travel biometrics |

#### S6. advertising-adtech — Advertising technology (14)

| proposed_id | label | note | examples |
|---|---|---|---|
| programmatic-dsp-ssp | Programmatic DSPs & SSPs | Re-home media/ad-tech-media-monetization | The Trade Desk — DSP; StackAdapt — multichannel programmatic ($235M, 2025) |
| retail-commerce-media-infra | Retail & commerce media | Re-home retail/retail-media-advertising | Criteo — commerce media; Topsort — retail media auctions API |
| ctv-streaming-advertising | CTV & streaming ads | Ad-supported streaming stack | Wurl — CTV ad and distribution; Roku — CTV ad platform |
| digital-out-of-home | Digital out-of-home | Programmatic OOH | Vistar Media (T-Mobile) — DOOH SSP; Broadsign — DOOH ad server |
| affiliate-partnership-networks | Affiliate & partnerships | Re-home affiliate mentions in fashion and sales | impact.com — partnership management; Partnerize — affiliate platform |
| influencer-marketing-platforms | Influencer marketing | Consolidate four existing fragments | CreatorIQ — creator marketing platform; Grin — creator management |
| ad-verification-fraud-brand-safety | Ad verification & fraud | Viewability, IVT, brand safety | DoubleVerify — media verification; HUMAN Security — bot and ad fraud defence |
| measurement-attribution-incrementality | Measurement & incrementality | MMM, incrementality, MMPs; cross-ref sales/attribution | Measured — incrementality testing; Haus — MMM and geo experiments |
| contextual-privacy-first-targeting | Contextual & privacy-first targeting | Post-cookie targeting | Seedtag — contextual AI; GumGum — contextual advertising |
| data-clean-rooms-identity-resolution | Clean rooms & identity resolution | Re-home data/customer-data-platforms overlap | LiveRamp — identity and clean rooms; Decentriq — confidential data clean rooms |
| ad-creative-automation-genai | Creative automation & gen-AI ads | Creative generation and testing | Pencil — AI ad creative; Smartly — creative and media automation |
| audio-podcast-advertising | Audio & podcast ads | Dynamic insertion, attribution | AdsWizz (SiriusXM) — audio ad tech; Podscribe — podcast attribution |
| in-game-immersive-advertising | In-game & immersive ads | Intrinsic in-game placements | Anzu — in-game advertising; Frameplay — intrinsic in-game ads |
| ai-answer-engine-advertising | Advertising in AI answers | Ads and attribution inside LLM answers | ProRata.ai (Gist Ads) — ads in AI answers; Koah — monetisation for AI apps |

#### S7. personal-software-prosumer — Personal software & prosumer tools (14)

| proposed_id | label | note | examples |
|---|---|---|---|
| notes-pkm-thinking-tools | Notes & personal knowledge | Local-first, graph, outliner tools | Obsidian — markdown knowledge base; Capacities — object-based notes |
| email-clients-inbox-tools | Email clients | Consumer and prosumer inboxes | Superhuman Mail — fast email client; Hey — opinionated email service |
| personal-calendar-time-management | Calendars & time management | Scheduling and time-blocking for individuals | Amie — calendar and todo app; Akiflow — time-blocking planner |
| browsers-agentic-browsing | Browsers & agentic browsing | New browsers with AI agents | Brave — privacy browser and search; Perplexity Comet — agentic browser |
| launchers-personal-automation-utilities | Launchers & utilities | Command bars, Mac/PC utilities | Raycast — launcher and AI; Setapp (MacPaw) — Mac app subscription |
| personal-finance-budgeting | Personal finance & budgeting | Household money apps | Monarch — household finance ($75M B); YNAB — zero-based budgeting |
| photos-camera-ai-apps | Photos & AI camera apps | Photo management and AI editing | Ente — encrypted photo storage; Photoroom — AI photo editing |
| reading-journaling-habits | Reading, journaling & habits | Read-later, journals, habit trackers | Readwise — reading and highlights; Day One (Automattic) — journaling |
| personal-ai-assistants-memory | Personal AI assistants & memory | Wearable and desktop memory agents; cross-ref ai-native devices | Limitless (Meta) — memory pendant and app; Rewind — screen and audio memory |
| consumer-ai-chat-companions | Consumer AI chat & companions | Cross-ref dating/ai-dating-assistants-companions | Character.AI — AI characters; Replika — AI companion |
| ai-search-answer-engines | AI search & answer engines | Consumer search | Perplexity — answer engine; Kagi — paid ad-free search |
| password-managers-personal-security | Password managers & personal security | Consumer security tools | Bitwarden — open source password manager; Proton Pass — password manager in Proton suite |
| consumer-privacy-products | Consumer privacy products | Data broker removal, private comms, VPNs | DeleteMe — data broker removal; Proton — encrypted mail, drive, VPN |
| writing-assistants-language-tools | Writing & language assistants | Grammar, rewriting, dictation; cross-ref accent row | Superhuman (Grammarly) — writing assistant; Wispr Flow — AI dictation |

#### S8. longevity-human-performance — Longevity & human performance (11)

| proposed_id | label | note | examples |
|---|---|---|---|
| longevity-biotech-geroscience | Longevity biotech | Reprogramming, senolytics, aging drugs | NewLimit — epigenetic reprogramming ($1.6B); Altos Labs — cellular rejuvenation |
| preventive-diagnostics-biomarker-testing | Preventive diagnostics & biomarkers | Lab panels, whole-body MRI, scans | Function Health — lab testing membership ($2.5B); Prenuvo — whole-body MRI ($120M B) |
| longevity-clinics-concierge | Longevity clinics | Physical clinics and concierge medicine | Neko Health — body-scan clinics ($1.8B); Fountain Life — longevity centres |
| personalised-nutrition-metabolic-health | Personalised nutrition & metabolic health | CGM, microbiome, dietitian care | Zoe — personalised nutrition; Nourish — insurance-covered dietitians ($70M B) |
| glp1-weight-management-telehealth | GLP-1 & weight management | Telehealth weight care; cross-ref healthcare/telehealth | Ro — GLP-1 telehealth; Found — weight care programme |
| sleep-technology | Sleep technology | Beds, wearables, sleep medicine; cross-ref mental-health/sleep-stress | Eight Sleep — temperature-regulating Pod ($1.5B); Oura — smart ring ($11B) |
| recovery-biohacking-hardware | Recovery & biohacking hardware | Percussive, cold, heat, red light | Therabody — recovery devices; Plunge — cold plunges and saunas |
| hormone-sexual-midlife-telehealth | Hormone, sexual & midlife health | Testosterone, menopause, sexual health | Midi Health — menopause and midlife care; Hims & Hers — hormone and sexual health |
| consumer-genomics-epigenetic-clocks | Consumer genomics & epigenetic clocks | Polygenic risk, biological age | Nucleus Genomics — whole-genome consumer testing; TruDiagnostic — epigenetic age testing |
| human-performance-testing-labs | Performance testing & labs | VO2max, DEXA, metabolic testing | PNOE — metabolic analysis; DexaFit — DEXA and performance scans |
| supplements-peptides-longevity-science | Science-led supplements & peptides | Cross-ref consumer-brands/health-wellness-supplements | Timeline — Urolithin A (Mitopure); Elysium Health — NAD+ supplements |

#### S9. accessibility-assistive-tech — Accessibility & assistive technology (12)

| proposed_id | label | note | examples |
|---|---|---|---|
| digital-accessibility-compliance-testing | Digital accessibility compliance | EAA/ADA/WCAG testing and remediation | Evinced — AI accessibility testing; Deque — axe tools and audits |
| assistive-vision-technology | Assistive vision tech | AI vision aids, wearables | Be My Eyes — AI and volunteer visual assistance; OrCam — wearable reading device |
| hearing-technology-otc-hearing-aids | Hearing tech & OTC hearing aids | Direct-to-consumer hearing | Eargo — OTC hearing aids; Jabra Enhance — OTC hearing aids |
| mobility-prosthetics-bionics | Prosthetics, bionics & mobility | Limbs, powered wheelchairs | Open Bionics — 3D-printed bionic arms; WHILL — autonomous personal mobility |
| exoskeletons-rehabilitation | Rehabilitation exoskeletons | Cross-ref robotics/exoskeletons row | Wandercraft — self-balancing exoskeletons; Lifeward (ReWalk) — personal exoskeletons |
| aac-communication-speech-tech | AAC & speech tech | Communication devices, atypical-speech recognition | Tobii Dynavox — eye-gaze communication; Voiceitt — speech recognition for impaired speech |
| cognitive-neurodivergent-support | Cognitive & neurodivergent support | ADHD, dyslexia, executive function | Tiimo — visual planner for ADHD; Speechify — text-to-speech reading |
| captioning-sign-language-live-access | Captioning & sign language | Live captions, relay, sign AI | Ava — live captioning for deaf users; Nagish — captioned phone calls |
| accessible-navigation-travel | Accessible navigation & travel | Indoor/outdoor wayfinding, access data | Aira — visual interpreting service; GoodMaps — indoor navigation for blind users |
| adaptive-gaming-input-hardware | Adaptive gaming & input | Controllers and switches | Byowave — modular Proteus controller; Xbox Adaptive Controller (Microsoft) |
| disability-employment-benefits-navigation | Disability employment & benefits | Hiring, benefits claims | Mentra — neurodivergent hiring network; Atticus — disability benefits help |
| home-mobility-equipment | Home mobility equipment | Re-home elder-care/home-modification-mobility-equipment | Sunrise Medical — wheelchairs; Stannah — stairlifts |

#### S10. physical-security — Physical security & surveillance (11)

| proposed_id | label | note | examples |
|---|---|---|---|
| video-security-vsaas | Video security & VSaaS | Cloud cameras and analytics | Verkada — cloud video and access; Rhombus — cloud physical security |
| access-control-visitor-management | Access control & visitor management | Doors, badges, biometrics, visitors | Brivo — cloud access control; Alcatraz AI — facial authentication access |
| weapons-threat-screening | Weapons & threat screening | Walk-through and camera-based detection | Evolv — AI walk-through screening (FTC settlement 2024); ZeroEyes — AI gun detection on cameras ($53M B) |
| gunshot-critical-event-detection | Gunshot & critical event detection | Acoustic and sensor networks | SoundThinking — ShotSpotter; Flock Safety — Raven gunshot detection and ALPR |
| remote-guarding-ai-monitoring | Remote guarding & AI monitoring | Human-in-the-loop remote intervention | Deep Sentinel — live-guard monitored cameras; Stealth Monitoring — remote video guarding |
| security-robots-drones-facilities | Security robots & drones | Ground and aerial patrol | Asylon — robot dogs and drones ($24M B); Knightscope — autonomous security robots |
| perimeter-intrusion-critical-infrastructure | Perimeter & intrusion detection | Radar, fences, thermal | Magos Systems — perimeter radar; Senstar — perimeter intrusion detection |
| gsoc-threat-intelligence-software | GSOC & protective intelligence | Corporate security operations software | Ontic — protective intelligence ($230M C); Dataminr — real-time event detection |
| executive-protection-travel-risk | Executive protection & travel risk | Services and duty-of-care | Crisis24 (GardaWorld) — risk management; International SOS — travel security and medical |
| lone-worker-personal-safety | Lone worker & personal safety | Apps and devices | Noonlight (Alarm.com) — emergency response API; Citizen — personal safety app |
| guarding-alarm-monitoring | Guarding & alarm monitoring | Re-home defense/private-security-guarding and consumer alarm monitoring | Allied Universal — manned guarding; ADT — alarm monitoring |

---

## 3. Notes for the maintainer

**Confidence tiers for the ten new sectors.** Strong (a founder community, conferences and dedicated investors clearly exist): xr-spatial-computing, trust-safety-integrity, digital-identity-verification, advertising-adtech, personal-software-prosumer, longevity-human-performance, accessibility-assistive-tech, quantum-frontier-compute. Arguable (could instead be 4 to 6 sub-sectors under an existing sector): neurotechnology (could sit under life-sciences-biotech as three sub-sectors), physical-security (could sit under defense-public-safety, though Verkada-type founders do not identify with defence).

**Re-homing rather than duplicating.** Adopting the sectors above should move, not copy, these existing sub-sectors: media/ad-tech-media-monetization, sales/advertising-adtech-measurement, retail/retail-media-advertising and the four influencer fragments into advertising-adtech; consumer-social/gaming-social-virtual-worlds into xr-spatial-computing; the vendor halves of fintech/fraud-risk-identity, legal/kyc-aml-financial-crime and dating/safety-verification-background-checks into digital-identity-verification (leave the buyer-side framing in place); semis/photonics-optical-interconnect into quantum-frontier-compute; elder-care/home-modification-mobility-equipment into accessibility; defense/private-security-guarding into physical-security. Existing duplicates the audit noticed on the way: autonomous vehicles (mobility and robotics), rooftop solar (climate and energy), creator monetisation (consumer-social and media), short-term rentals (real-estate and travel).

**Cost-curve and failure signals worth keeping in the `why` text** so the taxonomy does not over-promise: MycoWorks liquidation (Oct 2025) for biofabricated materials; iRobot Chapter 11 (Dec 2025) for consumer robotics; Evolv's FTC settlement for weapons screening; Humane's asset sale to HP for AI devices; Ginkgo and Amyris for platform synbio; Sandbox VR's small 2025 convertible for location-based VR.

**Five biggest gaps, in order.**
1. Digital identity and verification: the same vendors appear in five buyer sectors and have no home of their own.
2. Trust and safety, content authenticity and brand protection: regulation (OSA, DSA, EU AI Act Art. 50) has made this mandatory spend, and the taxonomy has only buyer-side mentions.
3. XR and spatial computing: a hardware-plus-software platform shift with unicorn glasses makers in 2026 and no sector.
4. Personal and prosumer software: there is no sector where the buyer is an individual paying for their own tools, browsers, finance or AI assistant.
5. Longevity and human performance: multiple $1B+ companies (Function, Neko, Oura, NewLimit, Eight Sleep) with only supplement and telehealth homes.

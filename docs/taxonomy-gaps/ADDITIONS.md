# Additions to existing sectors

Date: 2026-09-18. Synthesis of the `new-subsector` proposal rows in the four lens reports
(`lens-classifications.md` = C, `lens-founder-ideas.md` = F, `lens-frontier-horizontal.md` = H,
`lens-life-business.md` = L) for the 56 existing sectors. New-sector content is out of scope
here (see `DECISION.md`); anything that belongs to one of the 23 new sectors is listed at the
end under "Moved to new sectors" so nothing is lost.

Rules applied:
1. Deduplicated across reports. Where two reports proposed the same thing under different ids
   (or different parents) one id and one home was kept; the alias and the other parent are named
   in the `why`.
2. Excluded from the sector lists: anything `DECISION.md` assigns to a new sector. Those rows are
   in "Moved to new sectors" with the target.
3. Excluded: anything the current taxonomy already covers in a label or description (checked
   against `current-taxonomy.md`, not just ids). Partial mentions (one word inside a row aimed at
   another buyer) do not count as coverage; those rows are kept and the overlap is named.
4. Kept only segments an operator would name, with at least two funded or established companies.
5. Mark: **Definite** = proposed in 2+ reports, or in 1 report plus a standard classification
   (GICS, NAICS, YC, Crunchbase, CB Insights) as cited by C. **Probable** = one report only.

Row format: `- proposed_id | label | Mark — why (sources) | examples: Name — what; Name — what`.
Examples are copied from the reports. Ids were checked against every existing id in
`current-taxonomy.md`; none collide. Writers must re-check against the 23 new sector files.

---

## aerospace-space (1)

- space-stations-lunar-human-spaceflight | Space stations & human spaceflight | Definite — Crunchbase Space Travel, CB Insights Space Tech; `in-space-services-propulsion` covers propulsion, servicing and debris only (C) | examples: Vast — commercial space station; Intuitive Machines — lunar landers

## agriculture-agtech (0)

Fisheries and the seafood supply chain (C, L) moved to `maritime-shipping-ocean`; see the moved list.

## ai-infra-tooling (6)

- computer-vision-platforms | Computer vision platforms | Definite — H plus Crunchbase Computer Vision; only vertical mentions exist today (food grading, ADAS, edge hardware); no horizontal CV vendor home | examples: Roboflow — dataset-to-deployment vision platform; Landing AI — visual inspection and vision agents
- search-retrieval-recommendation-apis | Search & recommendation APIs | Definite — H plus YC tag Search (C flags it partial); search built for agents and product discovery, separate from `vector-databases-retrieval` | examples: Exa — neural web search API for AI agents; Algolia — hosted search and recommendations
- world-models-spatial-intelligence | World models & spatial AI | Probable — H; generative 3D/4D world models for games, robotics and film. XR writer's `3d-content-generation-assets` overlaps; keep the model companies here and asset generators in XR | examples: World Labs — Marble generative 3D world model; Decart — real-time interactive video/world models
- data-centres-colocation-cooling | Data centres, colocation & cooling | Definite — proposed by all of C (`data-centres-colocation-cooling` under devtools-infra), H (`data-center-infrastructure-cooling-power` under ai-infra-tooling) and L (`data-centers-colocation-dc-infrastructure` under telecom-connectivity); NAICS 518210, CB Insights Data Center maps; `gpu-cloud-compute` is the renter and `industrial-logistics-real-estate` the shell. Single home here beside GPU cloud; devtools and telecom get no copy | examples: Crusoe — AI data-centre developer; LiquidStack — immersion and direct-to-chip liquid cooling; Equinix — colocation and interconnection; CtrlS — hyperscale data centres, India
- speech-enhancement-accent-conversion | Speech enhancement & accent conversion | Definite — F (this id, ai-infra-tooling) and H (`accent-speech-enhancement`, customer-support-cx); a horizontal voice capability sold mostly to contact centres, so customer-support-cx gets a pointer sentence not a copy | examples: Sanas — real-time accent translation for call centres; Krisp — noise cancellation and accent conversion SDK
- real-time-interpretation-translation | Real-time interpretation | Probable — F; live speech translation for calls, meetings and events, distinct from the document and localisation market added under enterprise-saas-productivity | examples: Timekettle — translator earbuds; Wordly — AI interpretation for meetings and events

Excluded: `robotics-training-data` (F) — `data-labeling-human-feedback` already covers annotation workforces and RLHF pipelines for labs; a robotics qualifier belongs in that row's description, not a new row.

## automotive-ev (4)

- ebikes-personal-micromobility | E-bikes & personal micromobility | Definite — YC tag Micro-Mobility, Crunchbase Electric Vehicle, CB Insights Personal Transportation; `micromobility-shared-2w` is shared fleets only (C) | examples: Rad Power Bikes — DTC e-bikes; Cowboy — connected e-bikes (acquired by ReBirth, 2025)
- roadside-assistance-towing | Roadside assistance & towing | Probable — C; NAICS 488410; embedded in every auto-insurance and OEM programme, no row today | examples: Urgently — digital roadside assistance; HONK — towing dispatch network
- ev-retrofit-conversion | EV retrofit & conversion | Probable — F; kits and services converting ICE vehicles to electric; the sector is OEM-and-supplier shaped with no conversion row | examples: e-Trio — retrofit EV kits in India; Lunaz — electrified classic and commercial vehicles
- microcars-new-vehicle-formats | Microcars & new vehicle formats | Probable — F; folding, quadricycle and sub-1m urban vehicles | examples: City Transformer — folding electric microcar; Micro — Microlino bubble car

Relabel (C, section 3): `ev-oems-two-three-wheelers` to "Vehicle OEMs: 2W, 3W & cars" so ICE and hybrid makers have a home.

## climate-sustainability (4)

- environmental-monitoring-air-quality | Environmental monitoring & air quality | Definite — NAICS 924/541380, Crunchbase Environmental Engineering and Pollution Control, CB Insights climate maps (C); nothing today | examples: Aclima — hyperlocal air-quality mapping; Clarity Movement — air-quality sensor networks
- weather-intelligence-forecasting | Weather intelligence & forecasting | Definite — CB Insights climate and insurtech maps, Crunchbase Weather (C); `climate-risk-insurance-analytics` is insurer-facing only | examples: Tomorrow.io — weather satellites and forecasting; WindBorne Systems — balloon-based weather data
- wildfire-climate-adaptation | Wildfire & climate adaptation | Probable — C; `emergency-response-disaster-management` mentions wildfire detection only as a feature for agencies | examples: Pano AI — wildfire detection cameras; BurnBot — robotic prescribed burns
- weather-modification-geoengineering | Weather modification & geoengineering | Probable — H; cloud seeding, marine cloud brightening and stratospheric aerosol ventures; Rainmaker $25M A (May 2025), Stardust $60M (Oct 2025) | examples: Rainmaker — drone-based cloud seeding; Stardust Solutions — stratospheric aerosol injection R&D

Point-of-use and atmospheric water (F `point-of-use-off-grid-desalination`) is merged into `materials-chemicals-resources/atmospheric-water-point-of-use` below; add a pointer to `water-tech`. For the eight climate-vs-energy duplicate pairs see "Dedupe and re-home".

## construction-built-environment (0)

Building products and HVAC equipment makers (C) moved to `capital-goods-machinery`.

## consumer-brands-dtc (3)

- household-cleaning-home-care-brands | Household & cleaning brands | Definite — C (`household-cleaning-products`: GICS Household Products, NAICS 3256, CB Insights Drug Store/CPG) and F (`home-care-cleaning-laundry`); detergents, soaps, stain treatments and waterless formats; `personal-care-beauty-brands` is the nearest and does not cover it | examples: Blueland — refillable cleaning tablets; Grove Collaborative — sustainable household goods; Earth Breeze — laundry detergent sheets
- boats-rvs-powersports | Boats, RVs & powersports | Definite — GICS Leisure Products, NAICS 3366/336214, Crunchbase Recreational Vehicles/Boating (C) | examples: Arc Boats — electric boats; Lightship — electric travel trailers
- retail-execution-field-marketing | Retail execution & field marketing | Probable — L; in-store merchandising, sampling and shelf analytics; `retail-distribution-omnichannel` covers distributors and field sales, not merchandising services | examples: Advantage Solutions — retail merchandising and sampling; Trax — computer-vision shelf analytics

Excluded: `consumer-inventions-gadgets` (F) — the founder report itself calls it "not industry-shaped"; DECISION routes consumer hardware inventions through the seed-inbox tag axis. Toys, crafts, flowers, tobacco and cannabis rows moved (see below). `baby-kids-pet` split per C: point toys to `hobbies-crafts-collectibles` and pet to the `pets` sector.

## consumer-social-communities (0)

Consumer AI assistants, search and browsers (C) moved to `personal-software-prosumer`; adult hobby and creative learning (L) merged into `education-edtech`. See "Dedupe and re-home" for `gaming-social-virtual-worlds`, the creator rows and podcasts.

## crypto-web3 (0)

Nothing proposed. `prediction-markets` re-home is in "Dedupe and re-home".

## customer-support-cx (0)

Accent and speech enhancement (H) homed under `ai-infra-tooling`; add one pointer sentence to `agent-assist-quality-coaching`. See "Dedupe and re-home" for `field-service-management`.

## cybersecurity (2)

- consumer-security-identity-protection | Consumer security & identity protection | Definite — C (`consumer-security-vpn-identity-protection`: Crunchbase consumer Cyber Security/Privacy) and L (this id); antivirus, VPN and identity-theft protection; the sector is entirely enterprise today. Consumer privacy products and password managers are drafted in `personal-software-prosumer`, scam and call protection in `trust-safety-integrity`; this row keeps the security suites and identity-theft monitoring and points to both | examples: Nord Security — VPN and password manager; Gen Digital — Norton, LifeLock and Avast; Aura — identity-theft protection
- privacy-enhancing-technologies | Privacy-enhancing technologies | Probable — H; FHE, MPC, confidential computing and clean-room cryptography; only MPC wallets (crypto custody) are mentioned today | examples: Zama — fully homomorphic encryption tooling; Fortanix — confidential computing and key management

Post-quantum cryptography (H) moved to `quantum-frontier-compute`.

## data-analytics (1)

- ux-research-platforms | UX research platforms | Definite — F plus Crunchbase Usability Testing (cited in C's Design group row); remote usability tests, recorded sessions and participant panels; distinct from the market-research row under sales-marketing-tech | examples: UserTesting — remote video usability testing; Maze — rapid product research and prototype tests

## dating-relationships (0)

Nothing proposed. The vendor half of `safety-verification-background-checks` gets a pointer to `digital-identity-verification`.

## defense-public-safety (0)

Physical security technology (F) moved to `physical-security`. See "Dedupe and re-home" for `drones-counter-uas` and `private-security-guarding`.

## devtools-infra (9)

- website-builders-web-hosting | Website builders & hosting | Definite — NAICS 518, Crunchbase Web Hosting/Web Design/Domain Registrar, GICS Internet Services (C) | examples: Webflow — visual website builder; Hostinger — web hosting
- cdn-edge-dns-infrastructure | CDN, edge & DNS | Definite — Crunchbase CDN/DNS, GICS Internet Services (C) | examples: Cloudflare — CDN, DNS and edge; Bunny.net — CDN and edge storage
- cms-digital-experience-platforms | CMS & digital experience | Probable — C; Crunchbase CMS; only headless commerce (retail storefronts) is mentioned today | examples: Contentful — headless CMS; Sanity — content platform
- email-infrastructure-clients | Email infrastructure & clients | Probable — C; `cpaas-messaging-voice-apis` lists SMS, WhatsApp and voice only. The client half (Superhuman) is drafted in `personal-software-prosumer/email-clients-inbox-tools`; keep the API side here and point across | examples: Resend — email API for developers; Superhuman — email client
- code-quality-static-analysis-codemods | Code quality & codemods | Probable — F; static analysis, linting and automated large-scale rewrites; no existing row mentions static analysis | examples: SonarSource — code quality and security analysis; Semgrep — pattern-based static analysis and autofix
- in-app-guidance-adaptive-ui-sdks | In-app guidance & adaptive UI | Probable — F (`in-app-personalisation-adaptive-ui-sdks`); SDKs that adapt, guide and test in-product experiences. `knowledge-base-self-service` mentions in-app guides as a support deflection feature only | examples: Pendo — in-app guides and product analytics; Apptimize (Airship) — mobile A/B testing and feature control
- open-source-sustainability-compliance | Open source sustainability & compliance | Probable — H; OSS funding, licensing, SBOM and maintainer economics; Sonar bought Tidelift (2024), EU CRA obligations | examples: FOSSA — open source license and SBOM compliance; Open Collective — fiscal hosting for OSS projects
- developer-community-devrel-tools | Developer community & DevRel tools | Probable — H; community analytics, developer marketing and adoption telemetry for developer-first companies | examples: Common Room — community and intent signals; Scarf — open source adoption analytics
- vibe-coding-app-generators | Vibe coding & app generators | Probable — H; prompt-to-app builders sold to non-engineers, a different buyer from `ai-coding-assistants-agents`; `workflow-automation-low-code` names no-code app builders but not this wave; Lovable $13.3B (Aug 2026), Replit $3B | examples: Lovable — prompt-to-full-stack app builder; Replit — agentic app building and hosting

Excluded: `video-infrastructure-apis` (C, Probable) — `voice-multimodal-infra` already names "real-time audio and video transport"; a writer who wants Mux-style VOD named should widen that description rather than add a row. Data centres homed under `ai-infra-tooling`.

## education-edtech (4)

- private-school-chains-microschools | Private schools & microschools | Definite — NAICS 6111, Crunchbase Charter Schools/Primary Education (C); edtech rows are software and tutoring, only preschool chains are operators today | examples: Guidepost Montessori — Montessori school network; Prenda — microschool network
- adult-hobby-creative-learning-personal-development | Personal development & hobby learning | Definite — C (`personal-development-self-improvement`: Crunchbase Personal Development, NAICS 611699) and L (`creator-classes-adult-hobby-learning`, proposed under consumer-social-communities); MasterClass appears in both; pottery, dance and art studios are the local layer | examples: Mindvalley — personal-growth courses; MasterClass — celebrity-taught classes; Domestika — creative courses
- academic-publishing-research-tools | Academic publishing & research tools | Definite — H (`research-tools-scientific-literature`) and L (`academic-research-scientific-publishing`); Elsevier, Springer Nature and the Elicit/Consensus/Overleaf startup layer have no home | examples: Springer Nature — scientific publishing; Cactus Communications — research editing and AI tools, India; Elicit — AI research assistant over papers; Consensus — evidence search over scientific literature
- libraries-archives-collection-software | Libraries & archives | Probable — L; public and academic library systems, e-lending and digital preservation | examples: OverDrive — library e-lending (Libby); Bibliotheca — library self-service and RFID

Study tools and consumer learning apps (F) moved to `personal-software-prosumer`.

## elder-care-aging (0)

Nothing proposed. See "Dedupe and re-home" for `hospice-end-of-life-death-care`, `home-modification-mobility-equipment` and `estate-financial-fraud-protection`.

## energy-utilities (9)

- energy-retail-supply | Energy retail & supply | Definite — NAICS 221122, GICS Electric Utilities, CB Insights (C); `utility-billing-customer-systems` covers only the software | examples: Octopus Energy — retail supplier and Kraken platform; Arcadia — community solar and utility data
- gas-utilities-lpg-cooking-fuel | Gas utilities & cooking fuel | Definite — GICS Gas Utilities, NAICS 2212 (C); 3 billion people cook on LPG or biomass | examples: PayGo Energy — smart-meter pay-as-you-go LPG; KOKO Networks — bioethanol cooking-fuel network
- fuel-retail-stations-delivery | Fuel retail & delivery | Definite — C (`fuel-retail-distribution`: GICS Oil & Gas Refining & Marketing, NAICS 457) and L (this id); downstream fuel retail is absent because `oil-gas-upstream-midstream` stops at refining | examples: Alimentation Couche-Tard — Circle K fuel and convenience; Repos Energy — doorstep diesel delivery, India; Booster — mobile fuel delivery to fleets
- coal-uranium-nuclear-fuel | Coal, uranium & nuclear fuel | Definite — GICS Coal & Consumable Fuels, NAICS 2121, Crunchbase Fossil Fuels (C); `nuclear-fusion-geothermal` covers reactors, not fuel | examples: Coal India — largest coal miner; General Matter — HALEU uranium enrichment ($900M DOE award)
- hydropower-marine-energy | Hydropower & ocean energy | Definite — C (`hydropower-marine-energy`: Crunchbase Hydroelectric, GICS Renewable Electricity) and H (`ocean-wave-tidal-energy`); hydro is 15% of global electricity and absent; wave and tidal are moving to first farms | examples: Natel Energy — fish-safe hydro turbines; Orbital Marine Power — tidal turbines; CorPower Ocean — wave energy converters; Eco Wave Power — onshore wave energy
- off-grid-solar-energy-access | Off-grid solar & energy access | Definite — Crunchbase Solar, CB Insights India Tech (C); pay-as-you-go solar serves 500M+ people; `rooftop-distributed-solar` is grid-tied installers | examples: Sun King — PAYG solar home systems; d.light — off-grid solar products
- airborne-wind-space-solar | Airborne wind & space solar | Probable — H; kites, tethered drones and orbital power beaming; Aetherflux $50M A (Apr 2025) | examples: Aetherflux — space solar via infrared lasers; Kitepower — airborne wind energy systems
- portable-power-consumer-backup | Portable power stations | Probable — H; consumer power stations, balcony solar and plug-in home backup; nearest rows are `home-appliances-durables` and `energy-storage-bess` | examples: EcoFlow — portable power and home backup; Anker SOLIX — balcony solar and power stations
- home-energy-management-electrification | Home electrification | Probable — H; home batteries as utility, smart panels, whole-home energy management; `demand-flexibility-vpp` aggregates home batteries but names no household stack; Base Power $1B C at $4B (Oct 2025) | examples: Base Power — home battery as a retail electricity plan; Span — smart electrical panel

Energy harvesting in infrastructure (F `energy-harvesting-embedded-generation`) merged into `hardware-iot/energy-harvesting-ambient-iot` below. For the climate-vs-energy pairs see "Dedupe and re-home".

## enterprise-saas-productivity (6)

- design-creative-software | Design & creative software | Definite — Crunchbase Design group (Graphic, UX, Product Design), YC tag Design Tools and "Engineering, Product and Design" industry (C); only vertical design tools (CAD, EDA, fashion PLM) exist today | examples: Figma — collaborative design; Canva — visual design platform
- translation-localization | Translation & localisation | Definite — C (`translation-localization`, Crunchbase Translation Service, NAICS 541930), L (`translation-localization-language-services`, same parent) and H (`localisation-translation-services`, proposed under professional-services); the $60B+ language-services market; only media dubbing and game localization exist today. Home here; professional-services gets a pointer sentence | examples: DeepL — machine translation; Smartling — localization platform; RWS Group — language services and localisation software
- fpa-financial-planning-analysis | FP&A & planning | Definite — C (Probable, CB Insights office-of-the-CFO) and L (same id); `finance-erp-accounting` is close only; Anaplan taken private at $10.4B | examples: Pigment — business planning; Cube — FP&A on spreadsheets; Anaplan — enterprise planning
- ucaas-business-phone-systems | UCaaS & business phone | Definite — C (same id, proposed under telecom-connectivity; Crunchbase Unified Communications/VoIP) and L (same id, here); cloud telephony appears only inside `contact-center-ccaas`. Home here beside `communication-collaboration`; telecom-connectivity gets a pointer sentence | examples: Dialpad — AI business communications; RingCentral — cloud phone and UCaaS; Aircall — cloud phone system; Exotel — cloud telephony and CPaaS, India
- document-ai-intelligent-processing | Document AI & IDP | Probable — C; YC tag Documents, CB Insights IDP; `esignature-document-workflow` and `workflow-automation-low-code` do not name extraction | examples: Rossum — document processing AI; Reducto — document parsing for LLM pipelines
- product-management-roadmapping | Product management & roadmapping | Probable — F; feature requests, prioritisation, approvals and rollout planning. Borderline: `project-work-management` already lists roadmaps; keep only if the product-discovery buyer (Productboard, Aha!) should be named separately from task tracking | examples: Productboard — customer-driven product management; Aha! — roadmapping and idea management

Workplace and office management (C) moved to `facilities-workplace-services`; market research (C) homed under `sales-marketing-tech`.

## events-ticketing (0)

Performing arts and theatre (C) moved to `leisure-attractions-recreation`; weddings to `celebrations-gifting-weddings`. See "Dedupe and re-home" for the three live-events copies.

## family-parenting-childcare (1)

- genealogy-family-history-consumer-dna | Genealogy & family history | Probable — L; Ancestry taken private at $4.7B; consumer DNA sits only in clinical `genomics-molecular-diagnostics`. Digital legacy and memorialisation belong to `death-care-estates-grief`; this row is ancestry and life-story products | examples: Ancestry — family-history records and DNA; Storyworth — life-story books from weekly prompts

`fertility-pregnancy` gets a pointer to `womens-health-femtech` (see "Dedupe and re-home").

## fashion-beauty (0)

Nothing proposed here. Textile recycling and biofabricated materials (H) are homed under `materials-chemicals-resources`; `salons-spas-beauty-services` gets a pointer to `beauty-grooming-aesthetics`.

## fintech-payments (7)

- crowdfunding-rewards-equity | Rewards & equity crowdfunding | Definite — Crunchbase Crowdfunding/Funding Platform, NAICS 523 (C); `online-giving-crowdfunding` is donations only | examples: Kickstarter — rewards crowdfunding; Wefunder — equity crowdfunding
- gift-cards-stored-value-rewards | Gift cards & stored value | Definite — Crunchbase Gift Card, NAICS 522320 (C); the issuance and payouts infrastructure. Consumer gift-card retail and experience gifting are drafted in `celebrations-gifting-weddings`; keep the B2B stored-value layer here and point across | examples: Runa — digital gift-card infrastructure; Tremendous — payouts and rewards
- equipment-finance-leasing | Equipment finance & leasing | Definite — GICS Specialized Finance, NAICS 532, Crunchbase Leasing (C); the financial product; equipment rental operators sit in `capital-goods-machinery` | examples: Clicklease — small-ticket equipment leasing; Vartana — B2B point-of-sale financing
- trade-export-finance | Trade & export finance | Definite — GICS Specialized Finance, CB Insights fintech maps (C); `sme-lending-working-capital` mentions supply-chain finance for small businesses but not export and trade finance | examples: Drip Capital — export invoice financing; Vayana — supply-chain finance network (India)
- billing-subscription-revenue-infra | Billing & subscription infra | Probable — C; YC tag Subscriptions, Crunchbase Billing; subscription billing is a clause inside `payment-acceptance-gateways` and `fulfilment-subscriptions-ops`, not a category | examples: Chargebee — subscription billing; Metronome — usage-based billing
- chit-funds-rosca-savings-circles | Chit funds & savings circles | Probable — L; registered chit funds in India move tens of billions a year; ROSCAs are the main savings vehicle across Africa and MENA | examples: Shriram Chits — India's largest chit fund; MoneyFellows — digital savings circles, Egypt
- digital-gold-savings | Digital gold & gold savings | Probable — L; `secured-lending-gold-vehicle-property` is gold loans, not gold savings | examples: Jar — micro-savings in digital gold, India; MMTC-PAMP — refiner behind most Indian digital gold

Personal finance and budgeting (C, F, L: three proposals) moved to `personal-software-prosumer`; add a pointer to `neobanks-digital-banking`. See "Dedupe and re-home" for `payroll-earned-wage-access` and `fraud-risk-identity`.

## food-beverage-restaurants (4)

- meat-poultry-seafood-processing | Meat & poultry processing | Definite — NAICS 3116, GICS Packaged Foods & Meats, Crunchbase Food Processing (C); only cultivated meat exists today | examples: Licious — D2C fresh meat (India); ButcherBox — meat subscription
- meal-kits-prepared-meals | Meal kits & prepared meals | Definite — C (`meal-kits-prepared-meals`: Crunchbase Cooking/Recipes, CB Insights Food Replacement) and L (`meal-kits-prepared-meals-home-cooks`); HelloFresh ~EUR 7.6B revenue | examples: HelloFresh — meal kits and Factor prepared meals; CookUnity — chef-prepared meal subscription; Shef — home-cook marketplace
- food-waste-shelf-life-tech | Food waste & shelf-life tech | Definite — CB Insights food-tech maps, Crunchbase Food Processing (C); `circular-economy-waste-recycling` is generic waste | examples: Too Good To Go — surplus-food marketplace; Apeel — produce shelf-life coating
- food-ingredients-flavours | Food ingredients & flavours | Probable — C; NAICS 3119, GICS Packaged Foods; ingredient houses are a $150B B2B market; `alternative-protein-food-science` names ingredient science only for alt protein | examples: Givaudan — flavours and fragrances; Shiru — AI-discovered food ingredients

Catering and event food marketplaces (C) moved: event caterers to `celebrations-gifting-weddings`, corporate ordering to `facilities-workplace-services` (whose draft `workplace-food-pantry-vending` already lists ezCater); `institutional-catering-corporate-food` already covers cafeterias. `beverages-coffee-alcohol` gets a pointer to `regulated-substances-nightlife`.

## gaming (0)

Nothing proposed. `real-money-gaming-compliance` and `ugc-platforms-creator-economies` are in "Dedupe and re-home".

## govtech-civic (2)

- urban-planning-zoning-land-use | Urban planning & zoning | Definite — NAICS 925, Crunchbase Smart Cities, CB Insights Smart Cities (C) | examples: UrbanFootprint — urban planning analytics; Symbium — zoning and permitting rules engine
- corrections-inmate-services-reentry | Corrections & reentry | Probable — L; inmate communications, correctional healthcare, electronic monitoring and private operators; `courts-justice-corrections` covers case management, jail management and probation software only | examples: Securus Technologies — inmate communications; Recidiviz — data tools for corrections agencies

## hardware-iot (8)

- ai-native-consumer-devices | AI wearables & ambient devices | Definite — C (`ai-wearable-companion-devices`), F (`ai-wearables-ambient-assistants`), H (`ai-native-consumer-devices`); pendants, pins, recorders and rings whose product is an assistant; three exits (Limitless to Meta, Bee to Amazon, Humane to HP) and no home. Personal-software's `personal-ai-assistants-memory` is the software side; point across | examples: Plaud — AI voice recorder and note-taker; Limitless — pendant that records and recalls conversations; Rabbit — r1 pocket AI device; Bee — wearable AI memory assistant
- pcs-servers-storage-hardware | PCs, servers & storage hardware | Definite — GICS Technology Hardware, Storage & Peripherals, NAICS 3341, Crunchbase Computer/Data Storage (C); gaming PCs and endpoint agents are the only mentions | examples: Supermicro — AI servers; Oxide Computer — rack-scale cloud computers
- it-hardware-resellers-device-lifecycle | IT resellers & device lifecycle | Definite — L plus GICS Technology Distributors (C names IT distributors, resellers and MSPs as missing); `component-distribution-procurement` is electronic parts, not IT hardware | examples: CDW — IT hardware and services reseller; Workwize — IT equipment lifecycle for remote teams
- energy-harvesting-ambient-iot | Energy harvesting & battery-free IoT | Definite — H (this id) and F (`energy-harvesting-embedded-generation`, proposed under energy-utilities); ambient light/RF harvesting and battery-free tags are the real market (Wiliot, Walmart 90M tags); solar roads and kinetic pavements are the pilot-stage end of the same row | examples: Wiliot — battery-free Bluetooth IoT pixels; Exeger — Powerfoyle indoor solar cells; Pavegen — kinetic energy floor tiles
- novel-sensing-imaging-components | Novel sensing & imaging | Probable — H; radar-on-chip, meta-optics, hyperspectral, FMCW lidar sold into many verticals; `sensors-modules-components` is the MEMS and module supplier framing, and radar/lidar appear only inside ADAS and defence rows | examples: Vayyar — 4D imaging radar-on-chip; Metalenz — meta-optics for cameras and polarisation sensing
- desktop-prosumer-3d-printing | Desktop 3D printing | Probable — H; consumer and prosumer printers, materials and model marketplaces; `additive-manufacturing-3d-printing` is industrial. The hobby end (RC, model-making) is drafted in `hobbies-crafts-collectibles`; keep the printer makers here and point across | examples: Bambu Lab — high-speed consumer 3D printers; Formlabs — prosumer resin and SLS printers
- consumer-drones-action-cameras | Consumer drones & imaging | Probable — H; consumer drones, action and 360 cameras; `drones-uas` is commercial; Insta360 STAR IPO (Jun 2025) | examples: Insta360 — 360 and action cameras; Zero Zero Robotics — HoverAir self-flying camera drones
- digital-pens-input-devices | Digital pens & input devices | Probable — F; smart pens, e-ink tablets and handwriting capture | examples: Nuwa Pen — camera-based pen digitising writing on any paper; reMarkable — paper tablet for handwriting

AR/VR and spatial computing (C) moved to `xr-spatial-computing`.

## healthcare-delivery (7)

- medical-imaging-ai-clinical-decision-support | Medical imaging AI & CDS | Definite — CB Insights Healthcare AI, Crunchbase Health Diagnostics (C); imaging chains are covered in `diagnostics-labs-imaging`, the algorithms are not | examples: Qure.ai — chest X-ray and CT AI; Aidoc — radiology triage AI
- ambient-scribes-clinical-documentation | Ambient scribes & documentation | Probable — C; CB Insights AI in Healthcare; `mental-health-wellness` has a documentation row, general medicine does not | examples: Abridge — ambient clinical notes; Ambience Healthcare — AI documentation and coding
- health-data-interoperability-apis | Health data interoperability | Definite — YC Healthcare IT, GICS Health Care Technology, CB Insights (C); no row mentions FHIR or integration | examples: Redox — healthcare data integration; Zus Health — shared patient-data platform
- ambulance-ems-medical-transport | Ambulance, EMS & medical transport | Definite — C (NAICS 621910, Crunchbase Emergency Medicine) and L (same id); EMS appears only as dispatch software for agencies | examples: StanPlus (RED.Health) — ambulance network, India; Ziqitza Healthcare — 108/102 ambulance operator; Modivcare — non-emergency medical transport, US
- pbm-drug-pricing-benefits | PBM & drug pricing | Probable — C; CB Insights pharmacy/PBM, GICS Health Care Services | examples: Judi Health (formerly Capital Rx) — PBM platform; Mark Cuban Cost Plus Drugs — transparent drug pricing
- care-navigation-employer-health | Care navigation & employer health | Probable — C (proposed under its `consumer-digital-health` sector, which DECISION did not adopt; fallback here beside `payer-tpa-utilisation-management`); CB Insights Digital Health 150 care navigation | examples: Transcarent — employer health navigation (acquired Accolade, 2025); Included Health — navigation plus virtual care
- oncology-kidney-specialty-navigation | Oncology & kidney navigation | Probable — L; value-based navigation for the costliest conditions; `value-based-care-population-health` names generic care management only | examples: Thyme Care — oncology care navigation; Karkinos Healthcare — cancer care network, India (acquired by Reliance)

Excluded: `eye-care-hospitals-optometry` (L) — `specialty-clinics-ambulatory-surgery` already names "single-specialty chains such as eye"; a writer may add the examples there. Moved to `consumer-health-longevity`: chronic-condition programmes, GLP-1 and weight care, longevity and preventive testing, men's health telehealth, sleep medicine and apnea, dental DSOs and aligners, AYUSH and complementary medicine (see below). Medical tourism (L) merged into `travel-hospitality`. Relabel (C): `home-health-post-acute` to "Home health & post-acute".

## home-local-services (1)

- laundry-dry-cleaning-services | Laundry & dry cleaning | Definite — C (`laundry-dry-cleaning`: NAICS 8123, Crunchbase Laundry) and L (this id); a word inside `cleaning-recurring-home-care` and `car-washes-laundromats-parking` today; both reports say a laundry founder would not call themselves house cleaning | examples: Rinse — laundry and dry-cleaning pickup; UClean — laundromat franchise (India)

Gardening, plants and nurseries (C) moved to `hobbies-crafts-collectibles`. `home-security-smart-home` gets a pointer to `physical-security`.

## hr-recruiting-future-of-work (0)

Corporate relocation (L) moved to `facilities-workplace-services` (L's own note says drop its row 67 if that sector is adopted). See "Dedupe and re-home" for payroll and immigration.

## insurance (1)

- behavioural-wellness-linked-insurance | Behaviour-linked insurance | Probable — F; premiums and rewards tied to steps, gym visits and sleep; `health-insurance-benefits` does not name the model | examples: Vitality — rewards-based health and life insurance; YuLife — wellbeing-linked group life insurance

## legal-compliance (4)

- litigation-finance | Litigation finance | Definite — C (`litigation-finance`: GICS Specialized Finance, CB Insights Legal Tech) and L (`litigation-finance-legal-claims`) | examples: Burford Capital — litigation funder; Legalist — litigation finance; LegalPay — litigation and interim finance, India
- ai-governance-audit | AI governance & audit | Probable — H; inventory, risk classification, conformity assessment and third-party audit of AI systems; EU AI Act GPAI (Aug 2025) and high-risk rules (Aug 2026), ISO/IEC 42001; `ai-security-guardrails` is runtime defence and `compliance-automation-grc` names SOC 2/ISO 27001 only | examples: Credo AI — AI governance and compliance platform; Holistic AI — AI risk management and audits
- third-party-supplier-risk-management | Third-party & supplier risk | Probable — L; supplier ESG, cyber and financial risk ratings; EcoVadis valued $1B+ | examples: EcoVadis — supplier sustainability ratings; Avetta — contractor prequalification and risk
- ethics-whistleblowing-internal-audit | Ethics, whistleblowing & internal audit | Probable — L; EU Whistleblower Directive and SOX drive spend; AuditBoard sold to Hg for $3B (2024) | examples: NAVEX — ethics hotlines and compliance; AuditBoard — audit, risk and compliance platform

`kyc-aml-financial-crime` and `ip-trademark-patent-management` get pointers (see "Dedupe and re-home").

## life-sciences-biotech (3)

- synthetic-biology-biomanufacturing | Synthetic biology & biomanufacturing | Definite — C (YC Industrial Bio, CB Insights Synthetic Biology, Crunchbase) and H (same id); engineered organisms and enzymes as a platform for chemicals, materials, food and pharma; Ginkgo and Amyris show the scaling risk | examples: Ginkgo Bioworks — cell-programming platform; Solugen — bio-based chemicals; Cradle — generative AI protein engineering
- ai-for-science-autonomous-labs | AI science & autonomous labs | Probable — H; AI scientists plus robotic labs across materials, chemistry and biology; `ai-materials-discovery-rd` mentions autonomous labs for materials only; Lila $1.3B+ (Oct 2025), Periodic Labs $300M seed | examples: Lila Sciences — autonomous AI science factories; Periodic Labs — AI scientists for materials discovery
- blood-plasma-organ-tissue-supply | Blood, plasma, organs & tissue | Probable — L; plasma collection is a $30B+ industry; organ preservation and transport is a new device category | examples: TransMedics — organ care and transport system; CSL Plasma — plasma collection centres

Neurotech and BCI (C) moved to `neurotechnology`; longevity and aging biotech (F) moved to `consumer-health-longevity`.

## logistics-supply-chain (0)

Shipping lines and ship management (L) moved to `maritime-shipping-ocean`; `ports-rail-intermodal` and `freight-forwarding-ocean-air` get pointer sentences.

## manufacturing-industrial (2)

- engineering-simulation-cae | Engineering simulation & CAE | Definite — C (`engineering-simulation-digital-twins`: Crunchbase Simulation, CB Insights Digital Twins) and H (`ai-physics-simulation-cae`), same examples in both; `plm-cad-engineering` mentions simulation in passing; Synopsys closed Ansys (Jul 2025), PhysicsX near $1B | examples: Luminary Cloud — GPU-native CFD/FEA SaaS; PhysicsX — AI-native engineering simulation
- digital-twins-operations | Digital twins | Definite — H plus CB Insights Digital Twins map (cited by C); the term never appears in the taxonomy; operational twins of plants, buildings, cities and networks; CoStar bought Matterport for $1.6B (Feb 2025) | examples: Willow — digital twin platform for buildings and infrastructure; Bentley Systems — iTwin infrastructure twins

Testing, inspection and certification (C) homed under `professional-services` with a pointer from `quality-management-qms`. Machinery, electrical equipment and building-products OEMs moved to `capital-goods-machinery`.

## marketplaces-gig (2)

- furniture-appliance-rental-subscriptions | Furniture & appliance rental | Probable — L; monthly rental subscriptions for furniture, appliances and electronics; `rental-sharing-marketplaces` covers short-term sharing of homes, cars and tools, not subscription rental | examples: Rentomojo — furniture and appliance rental, India; Grover — consumer electronics subscriptions, Europe
- industrial-auctions-asset-disposition | Auctions & liquidation | Definite — L (this id) and C (`auctions-liquidation`, proposed under retail-ecommerce: Crunchbase Auctions, NAICS 561990); liquidation is one word inside `returns-reverse-logistics` today. Home here because RB Global, Copart and B-Stock are marketplaces; retail-ecommerce gets a pointer | examples: RB Global — industrial equipment auctions (Ritchie Bros); B-Stock — B2B liquidation marketplace; Copart — online vehicle auctions

See "Dedupe and re-home" for `resale-recommerce-c2c` and `used-vehicle-marketplaces`.

## materials-chemicals-resources (3)

- next-gen-materials-biofabrication | Biofabricated materials | Probable — H; mycelium, bacterial cellulose and protein-based leather and fibre alternatives; MycoWorks' Oct 2025 liquidation is the cost-curve warning | examples: Modern Synthesis — bacterial-cellulose textile; Spiber — brewed protein fibre
- textile-recycling-fiber-to-fiber | Textile-to-textile recycling | Probable — H; chemical and mechanical fibre-to-fibre recycling driven by EU textile EPR and brand offtakes; Syre $100M A plus $600M H&M offtake | examples: Syre — recycled polyester at hyperscale; Circ — polycotton separation and recycling
- atmospheric-water-point-of-use | Atmospheric water & point-of-use | Definite — H (this id, here) and F (`point-of-use-off-grid-desalination`, proposed under climate-sustainability); water-from-air and portable or community desalination; `water-treatment-monitoring` and `water-tech` are utility and industrial scale | examples: SOURCE Global — solar hydropanels making drinking water; Uravu Labs — renewable-energy atmospheric water; QuenchSea — hand-powered portable desalinator

Forestry, timber, pulp and paper (L) and sustainable packaging innovation (H) moved to `forestry-paper-packaging-print`; `plastics-packaging-circularity` gets a pointer. See "Dedupe and re-home" for the water and waste pairs.

## media-entertainment-creators (7)

- generative-video-image-models | Generative video, image & 3D | Definite — C (`generative-media-tools`: YC tag Generative AI, CB Insights) and H (`generative-video-image-models`); the existing `ai-generated-media-synthetic` row is dubbing-led; Runway $3B, Luma $4B+ | examples: Runway — Gen-4 video models and editor; Luma AI — Dream Machine and Ray3 video models; Midjourney — image generation
- animation-vfx-post-production | Animation, VFX & post-production | Definite — NAICS 512191, Crunchbase Animation/Motion Capture and Video group (C) | examples: DNEG — VFX and animation studio; Wonder Dynamics — AI VFX tools (Autodesk)
- virtual-production-motion-capture | Virtual production & mocap | Definite — H plus Crunchbase Motion Capture (C's Video group row); LED volumes, real-time engines on set, markerless capture | examples: Disguise — real-time virtual production servers; Move AI — markerless AI motion capture
- book-publishing-ebooks-web-fiction | Book publishing & web fiction | Definite — C (this id: NAICS 513130, Crunchbase EBooks/Publishing, GICS Publishing) and F (`book-publishing-trade`); only textbooks exist today. L drafts `books-publishing-bookstores` inside `hobbies-crafts-collectibles`; keep publishers and fiction platforms here, bookstores, reading apps and book clubs there, each with a pointer | examples: Inkitt — data-driven fiction publisher; Pratilipi — Indian-language storytelling platform; Penguin Random House — largest trade publisher
- comics-animation-webtoons | Comics, webtoons & animation IP | Definite — Crunchbase Comics/Animation, NAICS 513/512 (C); overlaps L's hobbies draft `reading-apps-webnovels-comics`; keep the publishing platforms here | examples: Webtoon Entertainment — webtoon platform; Dashtoon — AI-assisted comics (India)
- photography-stock-media | Photography & stock media | Definite — Crunchbase Photography/Photo Sharing, NAICS 541920 (C); photographer services and stock imagery. Camera gear and photo printing are drafted in `hobbies-crafts-collectibles`, wedding photography in `celebrations-gifting-weddings`; point to both | examples: Snappr — on-demand photographers; Pixieset — photographer client galleries
- radio-audio-broadcasting | Radio & audio broadcasting | Probable — L (`radio-audio-broadcasting-ads`); radio still reaches 90% of US adults weekly; iHeartMedia ~$3.9B; C noted radio as minor. Keep the broadcasters here; the audio ad-tech half is drafted in `advertising-adtech/audio-podcast-advertising` | examples: iHeartMedia — radio broadcasting and audio ads; Entertainment Network India — Radio Mirchi

Out-of-home and DOOH (C, F, L) moved to `advertising-adtech`; art market (C) moved to `hobbies-crafts-collectibles`. See "Dedupe and re-home" for the creator, adtech and live-events rows.

## mental-health-wellness (0)

Nothing proposed. `sleep-stress-wearables-biofeedback` gets pointers to `neurotechnology` and `consumer-health-longevity` (sleep tech); `meditation-mindfulness-consumer-apps` is in "Dedupe and re-home".

## mobility-transport (1)

- driving-schools-drivers-on-demand | Driving schools & on-demand drivers | Probable — L; driver education is $6B in the US; `road-safety-driver-monitoring` covers fleet driver training only | examples: Aceable — online driver education; DriveU — on-demand professional drivers, India

## music-audio (0)

Nothing proposed. See "Dedupe and re-home" for `live-music-touring-ticketing` and `podcasts-spoken-audio`.

## nonprofit-social-impact (0)

Nothing proposed.

## pets (0)

Nothing proposed. `pet-end-of-life-aftercare` gets a pointer to `death-care-estates-grief`.

## professional-services (5)

- testing-inspection-certification | Testing, inspection & certification | Definite — C (same id, proposed under manufacturing-industrial: NAICS 541380, Crunchbase Quality Assurance, GICS Research & Consulting) and L (same id, here); a ~$250B industry with no row. Home here because SGS, UL and Bureau Veritas are service firms; manufacturing-industrial gets a pointer from `quality-management-qms` | examples: SGS — testing, inspection and certification; UL Solutions — safety certification and testing; QIMA — supply-chain quality control and audits
- managed-service-providers-msp-tooling | MSPs & MSP tooling | Definite — L plus GICS Technology Distributors (C); `it-services-systems-integration` says "managed IT" in one phrase; NinjaOne $5B, Kaseya, Pax8 | examples: NinjaOne — endpoint management for MSPs; Pax8 — cloud marketplace for MSPs
- small-business-brokerage-acquisitions | SMB brokerage & acquisitions | Definite — L (this id) and C (`business-brokerage-ma-marketplaces`, proposed under wealth-capital-markets); home here beside `transaction-advisory-due-diligence` | examples: BizBuySell — business-for-sale marketplace; Baton — SMB valuation and sale platform; Acquire.com — startup acquisition marketplace
- restructuring-insolvency-wind-down | Restructuring & wind-down | Probable — L; `transaction-advisory-due-diligence` has the word restructuring only; IBC practice in India, Chapter 11 in the US, plus startup shutdown tooling | examples: SimpleClosure — startup wind-down platform; Alvarez & Marsal — restructuring advisory
- procurement-outsourcing-gpos | Procurement services & GPOs | Probable — L; group purchasing and procurement BPO across industries; only hospital group purchasing is mentioned (`medical-supplies-procurement`) | examples: GEP — procurement software and outsourcing; Omnia Partners — group purchasing organisation

Franchising (C) homed under `smb-vertical-saas`; translation (H) under `enterprise-saas-productivity`. See "Dedupe and re-home" for the four professional-services copies.

## real-estate-proptech (2)

- real-estate-investment-management-reits | RE investment management & REITs | Definite — GICS Equity REITs and RE Operating Companies, Crunchbase Real Estate Investment (C); `fractional-investing-ibuying` is retail tickets only; hotel REITs are the only REIT mention | examples: Juniper Square — investment management for RE funds; Agora — real-estate investment management platform
- home-inspection-appraisal-valuation | Home inspection & valuation | Probable — L; every mortgage needs an appraisal and most sales an inspection; nothing between brokerage and title today | examples: Inspectify — home inspection marketplace; Reggora — appraisal management software

Facilities and commercial cleaning services (C) moved to `facilities-workplace-services`; `smart-buildings-facilities` gets a pointer. See "Dedupe and re-home" for `short-term-rentals-hospitality`.

## retail-ecommerce (3)

- convenience-general-merchandise-chains | Convenience & value retail chains | Definite — GICS Broadline Retail and Consumer Staples Merchandise Retail, NAICS 455/445131 (C) | examples: 7-Eleven — convenience chain; Apna Mart — franchise-led omnichannel grocery chain in tier-2/3 India ($25M Series B, 2025)
- vending-unattended-retail | Vending & unattended retail | Probable — C; NAICS 445132, Crunchbase Vending; one word inside `car-washes-laundromats-parking`. Workplace pantry vending is drafted in `facilities-workplace-services`; this row is the unattended-retail operators and payments layer | examples: Nayax — unattended payments; Daalchini — smart vending (India)
- cashback-coupons-deals | Cashback, coupons & deals | Definite — C (`coupons-cashback-price-comparison`: Crunchbase Coupons/Price Comparison) and L (`cashback-coupons-deals`); `loyalty-referrals-retention` is merchant-side | examples: Ibotta — cashback on grocery receipts; CashKaro — cashback and coupons, India; Honey (PayPal) — coupon browser extension

Auctions (C) homed under `marketplaces-gig`. `retail-media-advertising` and `resale-recommerce` are in "Dedupe and re-home".

## robotics-automation (4)

- consumer-home-robotics | Consumer & home robots | Definite — C (`consumer-home-robots`: CB Insights Consumer Robots) and H (`consumer-home-robotics`); robot vacuums, mowers, pool cleaners, companions and home humanoids; iRobot Chapter 11 (Dec 2025) while Roborock and Ecovacs take share | examples: Roborock — robot vacuums and mops; Matic — indoor mapping home robot
- exoskeletons-wearable-robotics | Exoskeletons | Probable — H; industrial and consumer powered exoskeletons; Hypershell $120M B. Rehabilitation exoskeletons (Wandercraft, Ekso) are drafted in `disability-accessibility`; keep industrial and consumer here and point across | examples: Hypershell — consumer hiking exoskeleton; German Bionic — industrial lifting exoskeleton
- sidewalk-delivery-robots | Delivery robots | Probable — H; sidewalk and low-speed road delivery operators; `autonomous-mobile-service-robots` lists "sidewalks" among AMR uses but names no operator model; Starship $50M C (Oct 2025), Serve public | examples: Starship Technologies — sidewalk delivery network; Serve Robotics — sidewalk robots for food delivery
- simulation-synthetic-environments | Simulation for autonomy | Definite — H plus Crunchbase Simulation (C); synthetic environments and sim-to-real for vehicles, robots and defence; Applied Intuition $15B (Jun 2025); `robot-foundation-models-software` mentions simulation as a tool only | examples: Applied Intuition — vehicle-intelligence simulation and tooling; Duality AI — Falcon digital-twin simulation

Marine and underwater robotics (H) moved to `maritime-shipping-ocean`. See "Dedupe and re-home" for `autonomous-vehicles` and `drones-aerial-robotics`.

## sales-marketing-tech (4)

- market-research-consumer-insights | Market research & insights | Definite — C (same id, proposed under enterprise-saas-productivity: Crunchbase Market Research/Consumer Research, NAICS 541910, GICS Research & Consulting) and L (same id, here); panels, brand tracking and agile insights; `voice-of-customer-surveys` is NPS and CSAT only. Home here beside the marketing buyer | examples: Zappi — automated consumer research; NielsenIQ — consumer measurement; Prolific — research participant platform
- pr-communications-media-relations | PR & communications | Probable — L; PR software and wire services plus a $20B+ agency market; `marketing-creative-agencies` has the word PR only | examples: Cision — PR software and PR Newswire; Muck Rack — media relations platform
- partnerships-channel-prm | Partnerships & channel | Probable — L; PRM, co-sell and cloud-marketplace selling; no partner line exists; Tackle $1.25B, Crossbeam and Reveal merged (2024) | examples: Crossbeam — partner ecosystem platform; PartnerStack — partner and affiliate programme management
- competitive-market-intelligence-monitoring | Competitive & web monitoring | Probable — F; page-change monitoring, competitor tracking and alerting; `sales-intelligence-data-enrichment` is contact data, not competitor intelligence | examples: Visualping — website change detection and alerts; Klue — competitive intelligence platform

Out-of-home (L) moved to `advertising-adtech`; print, promotional products and direct mail (L) moved to `forestry-paper-packaging-print`. `advertising-adtech-measurement` and `creator-influencer-affiliate` are in "Dedupe and re-home".

## semiconductors-electronics (0)

Quantum computing (C) moved to `quantum-frontier-compute`; `photonics-optical-interconnect` gets a pointer.

## skilling-workforce (0)

Nothing proposed. `certification-assessment-credentialing` gets a pointer to `assessment-credentialing`.

## smb-vertical-saas (1)

- franchising-franchise-systems | Franchising & franchise systems | Definite — L (this id) and C (`franchising-franchise-management`, proposed under professional-services: NAICS 533110, Crunchbase Franchise); franchising appears only as `qsr-chains-franchising`; US franchise output ~$900B across 800k units. Home here because the buyer is a multi-unit SMB system | examples: FranConnect — franchise management software; Delightree — franchise operations app; Franchise India — franchise consulting and expos

Split `car-washes-laundromats-parking` per C: laundry to `home-local-services/laundry-dry-cleaning-services`, vending to `retail-ecommerce/vending-unattended-retail`, keep car washes and parking. `dental-medical-practices`: drop veterinarians (covered by `pets/veterinary-practice-software`) and point dental products to `consumer-health-longevity`.

## spirituality-faith (0)

Nothing proposed. `death-funeral-grief` and `meditation-mindfulness-secular-spirituality` are in "Dedupe and re-home".

## sports-fitness (0)

Nothing proposed. Golf, ski and club recreation (C) moved to `leisure-attractions-recreation`; `fan-engagement-fantasy-betting` and `venues-events-ticketing` are in "Dedupe and re-home".

## telecom-connectivity (0)

UCaaS (C) homed under `enterprise-saas-productivity`; data centres (L) under `ai-infra-tooling`. Add pointer sentences to `cpaas-messaging-voice-apis` and `towers-fiber-infrastructure`.

## travel-hospitality (1)

- medical-wellness-tourism | Medical & wellness tourism | Definite — F (`wellness-medical-tourism`, here) and L (`medical-tourism-international-patients`, proposed under healthcare-delivery); India's medical tourism ~$9B; platforms and facilitators are a distinct business. Longevity clinics are drafted in `consumer-health-longevity` and aesthetic tourism in `beauty-grooming-aesthetics`; point to both | examples: Bookimed — medical tourism booking platform; HealthTrip — medical travel platform, India; SHA Wellness Clinic — medical wellness resort

Theme parks, resorts and timeshare, camping and glamping (C fallbacks) moved to `leisure-attractions-recreation`; `tours-activities-experiences` and `mice-weddings-group-travel` get pointers. See "Dedupe and re-home" for `short-term-rentals-vacation-homes`.

## wealth-capital-markets (3)

- cap-tables-equity-management | Cap tables & equity management | Definite — L (this id) and C (Carta inside `venture-capital-accelerators-startup-tooling`); `entity-management-corporate-secretarial` mentions cap table upkeep as a filing chore; Carta $7.4B, ESOP administration and secondaries | examples: Carta — cap table and fund administration; Qapita — equity management, Singapore and India
- venture-capital-accelerators-angel-networks | VC, accelerators & angel networks | Definite — C (`venture-capital-accelerators-startup-tooling`: Crunchbase Venture Capital/Angel Investment/Incubators, NAICS 523910) and L (`accelerators-studios-angel-networks`); `alternatives-private-markets` is the LP side | examples: AngelList — venture infrastructure; Y Combinator — startup accelerator; LetsVenture — angel and syndicate platform, India
- transfer-agents-investor-relations | Transfer agents & investor relations | Probable — L; Computershare ~A$3B revenue; KFin and CAMS are listed Indian RTAs; IR software is distinct from `custody-clearing-settlement` | examples: Computershare — share registry and transfer agent; KFin Technologies — registrar and transfer agent, India

Business brokerage (C) homed under `professional-services`. `prediction-markets` re-home is in "Dedupe and re-home".

---

## Dedupe and re-home

Cross-sector duplicates flagged by C (section 3) and H (maintainer notes), with the single recommended home and the sentence to add to the other copies. Per DECISION, no swiped id is deleted: the non-home copy keeps its id and its description is reduced to its remaining scope plus the pointer sentence.

### Same id in two sectors

1. **`rooftop-distributed-solar`** in `climate-sustainability` and `energy-utilities` (identical id). Home: `energy-utilities/rooftop-distributed-solar` (fuller entry: installers, inverters, financing, monitoring). Climate copy: "Rooftop and distributed solar is maintained under energy-utilities/rooftop-distributed-solar; this row remains only so existing swipes resolve." The id collision itself needs a data-level decision (swipes keyed by sub-sector id alone are ambiguous); if the store requires unique ids, the parent session should rename the climate copy and migrate its swipes rather than delete it.

### Tripled and quadrupled categories

2. **Autonomous vehicles** (`robotics-automation/autonomous-vehicles`, `mobility-transport/autonomous-vehicles-robotaxi`, `automotive-ev/adas-autonomy-components`). Home: `mobility-transport/autonomous-vehicles-robotaxi` for full stacks and operators. `adas-autonomy-components` stays as the OEM-sold component row (distinct buyer). Robotics copy: "Full-stack autonomy and robotaxis live under mobility-transport/autonomous-vehicles-robotaxi; this row keeps only off-road autonomy for mining, ports and yards."
3. **Drones** (`robotics-automation/drones-aerial-robotics`, `aerospace-space/drones-uas`, `defense-public-safety/drones-counter-uas`). Home: `aerospace-space/drones-uas` for commercial drones; defense keeps tactical and counter-UAS. Robotics copy: "Commercial drones live under aerospace-space/drones-uas and tactical drones under defense-public-safety/drones-counter-uas; this row keeps only fleet-operations software and aerial manipulation research." Consumer drones are the new `hardware-iot/consumer-drones-action-cameras`.
4. **Field service** (`customer-support-cx/field-service-management`, `home-local-services/field-service-management-software`, the FSM half of `construction-built-environment/mep-trades-building-services`). Home: `home-local-services/field-service-management-software` (the trades FSM market: ServiceTitan, Jobber, Housecall Pro). Customer-support copy: "Trades and home-services FSM lives under home-local-services/field-service-management-software; this row keeps only enterprise asset service for equipment makers (ServiceMax-class)." MEP copy: "The software these contractors run on is under home-local-services/field-service-management-software; this row keeps the contractors themselves."
5. **Live events** (`media-entertainment-creators/live-events-ticketing-experiences`, `music-audio/live-music-touring-ticketing`, `sports-fitness/venues-events-ticketing`) restate the `events-ticketing` sector. Home: `events-ticketing` (`primary-ticketing-platforms`, `concert-promoters-festivals`, `venues-operations-management`). Sentence for each copy: "Ticketing platforms, promoters and venue operations live in the events-ticketing sector; this row keeps only what is specific to <music touring / stadium hospitality and mass-participation events / immersive experiences>." Immersive experiences and location-based entertainment also point to `leisure-attractions-recreation`.
6. **Creator economy, six rows** (`consumer-social-communities/creator-monetization-tools`, `media-entertainment-creators/creator-monetization-platforms`, `fashion-beauty/creator-affiliate-commerce`, `sales-marketing-tech/creator-influencer-affiliate`, `media-entertainment-creators/influencer-marketing-brand-deals`, `consumer-social-communities/social-commerce-influencer-marketing`). Two homes: creator monetisation at `media-entertainment-creators/creator-monetization-platforms`; influencer marketing and affiliate at the new `advertising-adtech` (`influencer-marketing-platforms`, `affiliate-partnership-networks`) per DECISION. Sentence for `creator-monetization-tools`: "The fuller entry is media-entertainment-creators/creator-monetization-platforms; this row keeps only link-in-bio and tipping utilities." Sentence for the four influencer and affiliate rows: "Influencer marketing and affiliate networks are maintained under advertising-adtech; this row keeps only the <fashion / sales-team / social-commerce / brand-deal> buyer's view."
7. **Payroll and EWA** (`fintech-payments/payroll-earned-wage-access`, `hr-recruiting-future-of-work/earned-wage-access-financial-wellness`, `hr-recruiting-future-of-work/payroll-global-eor-contractors`). Home: the two HR rows. Fintech copy: "Payroll lives under hr-recruiting-future-of-work/payroll-global-eor-contractors and earned wage access under earned-wage-access-financial-wellness; this row keeps only the lending and card products distributed through payroll."
8. **Resale** (`retail-ecommerce/resale-recommerce`, `marketplaces-gig/resale-recommerce-c2c`, `fashion-beauty/resale-rental-circular-fashion`) and **used vehicles** (`automotive-ev/used-cars-marketplaces`, `marketplaces-gig/used-vehicle-marketplaces`). Homes: `retail-ecommerce/resale-recommerce` (general, incl. refurbished electronics) and `automotive-ev/used-cars-marketplaces`; fashion keeps its fashion-specific row. Marketplaces copies: "The fuller entry is retail-ecommerce/resale-recommerce (or automotive-ev/used-cars-marketplaces); this row keeps only the peer-to-peer marketplace mechanics." Collectibles resale also points to `hobbies-crafts-collectibles`.
9. **Professional-services copies** (`legal-services-legaltech` vs the `legal-compliance` sector; `recruiting-hr-consulting-staffing` vs `hr-recruiting-future-of-work/staffing-agencies-rpo`; `compliance-corporate-secretarial` vs `legal-compliance/entity-management-corporate-secretarial`; `engineering-architecture-services` vs `construction-built-environment/design-bim-architecture-engineering`). Home: the sector-specific row in each case. Sentence for each professional-services copy: "The software and market detail is under <target>; this row keeps only the firm-as-a-business view (pricing, ownership rules, consolidation)."

### Pairs

10. **Climate vs energy and materials** (eight pairs, C item 5). Recommended homes: carbon accounting → `climate-sustainability/carbon-accounting-esg-reporting` (energy's `carbon-markets-climate-accounting` keeps credit origination and points for reporting software); clean fuels → `energy-utilities/hydrogen-biofuels-clean-fuels` (climate's `clean-fuels-biofuels-saf` points); storage → `energy-utilities/energy-storage-bess` and `demand-flexibility-vpp` (climate's `grid-storage-flexibility` points); water → `materials-chemicals-resources/water-treatment-monitoring` for treatment technology and `energy-utilities/water-wastewater-utilities` for utility operators (climate's `water-tech` points to both); waste → `materials-chemicals-resources/waste-management-recycling` (climate's `circular-economy-waste-recycling` keeps EPR compliance and points); building efficiency → `energy-utilities/energy-efficiency-buildings-industrial` (climate's `building-efficiency-heat-pumps` points); EV charging → `automotive-ev/charging-infrastructure` (climate's `ev-charging-fleet-electrification` points); utility-scale developers → `energy-utilities/utility-scale-renewables-ipp` (climate's `renewable-generation-developers` points). Sentence template for the climate copies: "The fuller entry is <target>; this row keeps only the climate-finance and policy angle." Climate then keeps as full rows: carbon accounting, carbon removal, nature-based solutions, climate risk, project finance and permitting, industrial decarbonization, plus the four additions above.
11. **`consumer-social-communities/gaming-social-virtual-worlds`** vs **`gaming/ugc-platforms-creator-economies`** (both Roblox/Fortnite). Home: `gaming/ugc-platforms-creator-economies`. Social copy: "UGC game platforms are maintained under gaming/ugc-platforms-creator-economies; social VR (VRChat, Rec Room) is under xr-spatial-computing; this row keeps only games-as-social-venue behaviour."
12. **Short-term rentals** (`real-estate-proptech/short-term-rentals-hospitality`, `travel-hospitality/short-term-rentals-vacation-homes`). Home: travel. Real-estate copy: "The fuller entry is travel-hospitality/short-term-rentals-vacation-homes; this row keeps only the landlord and property-management view."
13. **Meditation** (`spirituality-faith/meditation-mindfulness-secular-spirituality`, `mental-health-wellness/meditation-mindfulness-consumer-apps`). Home: mental-health for the subscription apps. Spirituality copy: "Consumer meditation apps are under mental-health-wellness/meditation-mindfulness-consumer-apps; this row keeps teacher-led traditions and their centres."
14. **Podcasts** (`music-audio/podcasts-spoken-audio`, `consumer-social-communities/audio-social-podcasts`). Home: music-audio. Social copy: "Podcast networks and hosting live under music-audio/podcasts-spoken-audio; this row keeps only voice-room and audio-social products." Podcast advertising is drafted in `advertising-adtech/audio-podcast-advertising`.
15. **Wagering** (`gaming/real-money-gaming-compliance`, `sports-fitness/fan-engagement-fantasy-betting`, `crypto-web3/prediction-markets`). Home: the new `betting-gambling-lotteries`. Sentences: gaming copy keeps rummy, poker and skill games plus "Sportsbooks, iGaming, lotteries and responsible-gambling tooling are maintained under betting-gambling-lotteries"; sports copy keeps fan engagement plus "Sportsbooks and fantasy are maintained under betting-gambling-lotteries"; `prediction-markets` stays in crypto (C suggested moving it to wealth-capital-markets) with "Regulated event contracts (Kalshi) are cross-listed under betting-gambling-lotteries/esports-betting-prediction-markets; this row keeps on-chain venues."
16. **KYC and identity vendors** (`legal-compliance/kyc-aml-financial-crime`, `fintech-payments/fraud-risk-identity`, `crypto-web3/compliance-analytics-tax`, `cybersecurity/fraud-bot-abuse-prevention`, `hr-recruiting-future-of-work/background-checks-onboarding`, `dating-relationships/safety-verification-background-checks`, `govtech-civic/digital-identity-public-infrastructure`). Home for the vendor side: the new `digital-identity-verification`. Each keeps its buyer-side framing plus: "The identity-verification vendors (Persona, Veriff, Sumsub, iProov) are maintained under digital-identity-verification; this row keeps the <banks / crypto / platforms / employers / dating / government> buyer's requirements." C additionally recommends `fintech-payments/fraud-risk-identity` as the canonical financial-crime row and `kyc-aml-financial-crime` as the pointer.
17. **Adtech fragments** (`media-entertainment-creators/ad-tech-media-monetization`, `sales-marketing-tech/advertising-adtech-measurement`, `retail-ecommerce/retail-media-advertising`, `consumer-brands-dtc/growth-marketing-analytics`). Home: the new `advertising-adtech`. Sentence: "Programmatic, retail media, measurement and creative automation are maintained under advertising-adtech; this row keeps only the <publisher / marketing-team / retailer / brand> view."

### Existing rows that a new sector absorbs (pointer sentence only, per the DECISION consolidation rule)

18. `spirituality-faith/death-funeral-grief`, `elder-care-aging/hospice-end-of-life-death-care` (funeral half), `elder-care-aging/estate-financial-fraud-protection` (estate half), `pets/pet-end-of-life-aftercare` → `death-care-estates-grief`. Sentence: "Funeral operators, cemeteries, probate and digital legacy are maintained under death-care-estates-grief; this row keeps <rituals / hospice and palliative care / elder fraud protection / pet aftercare>." C also recommends relabelling `death-funeral-grief` so it reads as a secular service, not a faith category.
19. `defense-public-safety/private-security-guarding`, `home-local-services/home-security-smart-home` (monitoring half), `real-estate-proptech/smart-buildings-facilities` (access-control half), `events-ticketing/event-staffing-security-crowd` → `physical-security`.
20. `elder-care-aging/home-modification-mobility-equipment`, `education-edtech/special-needs-learning-support`, `family-parenting-childcare/special-needs-pediatric-therapy` → `disability-accessibility` (mobility equipment, adult disability); keep the elder, school and pediatric framing.
21. `fashion-beauty/salons-spas-beauty-services`, `smb-vertical-saas/salons-spas-beauty-wellness` → `beauty-grooming-aesthetics`.
22. `family-parenting-childcare/fertility-pregnancy` (fertility half), `dating-relationships/sexual-wellness-intimacy` (women's slice) → `womens-health-femtech`; keep pregnancy and pediatric care in family.
23. `events-ticketing/weddings-private-events`, `travel-hospitality/mice-weddings-group-travel` (wedding half) → `celebrations-gifting-weddings`.
24. `food-beverage-restaurants/beverages-coffee-alcohol` (alcohol half), `mental-health-wellness/substance-use-addiction-treatment` (no change, pointer only) → `regulated-substances-nightlife`.
25. `real-estate-proptech/smart-buildings-facilities` (facilities-ops half), `food-beverage-restaurants/institutional-catering-corporate-food` (workplace half) → `facilities-workplace-services`.
26. `semiconductors-electronics/photonics-optical-interconnect` → `quantum-frontier-compute` (photonic compute); keep transceivers and co-packaged optics here.
27. `logistics-supply-chain/ports-rail-intermodal`, `freight-forwarding-ocean-air`, `defense-public-safety/border-maritime-security`, `agriculture-agtech/livestock-dairy-aquaculture` (wild-capture pointer) → `maritime-shipping-ocean`.
28. `construction-built-environment/equipment-rental-telematics`, `building-materials-procurement`, `agriculture-agtech/farm-equipment-robotics`, `energy-utilities/grid-transmission-distribution`, `solar-wind-storage-manufacturing`, `manufacturing-industrial/machine-tools-cnc-tooling` → `capital-goods-machinery` (OEM side).
29. `travel-hospitality/tours-activities-experiences`, `sports-fitness/outdoor-adventure-recreation`, `events-ticketing/venues-operations-management` → `leisure-attractions-recreation` (operators).
30. `materials-chemicals-resources/plastics-packaging-circularity`, `climate-sustainability/nature-based-solutions-land-carbon`, `education-edtech/curriculum-content-publishing` (print production) → `forestry-paper-packaging-print`.
31. `consumer-social-communities/trust-safety-moderation`, `gaming/player-support-trust-safety`, `marketplaces-gig/trust-safety-fraud-for-marketplaces`, `legal-compliance/ip-trademark-patent-management` (brand-protection clause), `media-entertainment-creators/rights-licensing-royalties` (anti-piracy and content ID clause) → `trust-safety-integrity`.
32. `consumer-social-communities/gaming-social-virtual-worlds` (social VR), `fashion-beauty/virtual-try-on-fit-sizing`, `defense-public-safety/training-simulation-personnel` (XR training) → `xr-spatial-computing`.
33. `mental-health-wellness/sleep-stress-wearables-biofeedback` (neurostimulation clause), `life-sciences-biotech/medical-devices-hardware` (implants clause) → `neurotechnology`.
34. `enterprise-saas-productivity/docs-knowledge-management`, `cloud-storage-file-sharing`, `fintech-payments/neobanks-digital-banking`, `education-edtech/ai-tutors-assessment`, `dating-relationships/ai-dating-assistants-companions`, `legal-compliance/privacy-data-protection` → `personal-software-prosumer` (individual-buyer pointer).
35. `consumer-brands-dtc/health-wellness-supplements`, `healthcare-delivery/telehealth-virtual-care`, `diagnostics-labs-imaging`, `sports-fitness/fitness-apps-coaching`, `sports-nutrition-supplements`, `recovery-sports-medicine-msk`, `smb-vertical-saas/dental-medical-practices` → `consumer-health-longevity`.
36. `hr-recruiting-future-of-work/ai-interviewing-assessment`, `skilling-workforce/certification-assessment-credentialing`, `education-edtech/ai-tutors-assessment` → `assessment-credentialing`.
37. `consumer-brands-dtc/baby-kids-pet` (toys), `marketplaces-gig/resale-recommerce-c2c` (collectibles), `crypto-web3/nft-gaming-consumer-culture`, `home-local-services/pest-lawn-outdoor` (garden), `sports-fitness/sporting-goods-apparel` → `hobbies-crafts-collectibles`.

### Relabel only (no re-home)

- `ev-oems-two-three-wheelers` → "Vehicle OEMs: 2W, 3W & cars"; `home-health-post-acute` → "Home health & post-acute"; `car-washes-laundromats-parking` → "Car washes & parking" after the laundry and vending splits; `dental-medical-practices` → drop veterinarians.
- Mapping four ways (`geospatial-location-analytics`, `mapping-location-data`, `gis-open-data-records`, `earth-observation-analytics`) and immigration four ways (`immigration-visa-services`, `immigration-legal-hr-compliance`, `visas-documentation-travel-compliance`, `international-mobility-migration-skilling`): acceptable for matching; labels should say which buyer (C items 16 and 22).
- Stale ids (`space-software-simulation-training`, `identity-dm-safety-new-networks`, `auto-finance-insurance-recycling`): C recommends regenerating ids from labels before more sub-sectors are added; DECISION's never-delete rule means this needs a migration, so it is noted, not applied.

---

## Moved to new sectors

Proposal rows whose parent was an existing sector (or C's un-adopted `consumer-digital-health`) but which DECISION assigns to a new sector. Target writers should treat these as input alongside the draft blocks named in DECISION.md.

| target new sector | proposal (report, original parent) | note |
|---|---|---|
| xr-spatial-computing | `ar-vr-spatial-computing` (C, hardware-iot) | XREAL; Varjo |
| neurotechnology | `neurotech-brain-computer-interfaces` (C, life-sciences-biotech) | Synchron; Precision Neuroscience |
| quantum-frontier-compute | `quantum-computing-hardware-software` (C, semiconductors-electronics); `post-quantum-cryptography-migration` (H, cybersecurity) | IonQ; PsiQuantum; PQShield; SandboxAQ |
| trust-safety-integrity | none from existing parents (F's rows were already under its proposed sector) | scam and call protection: point from the cybersecurity consumer-security row |
| digital-identity-verification | none from existing parents | vendor halves of the seven KYC rows (dedupe item 16) |
| advertising-adtech | `out-of-home-dooh-digital-signage` (C, media), `out-of-home-advertising-dooh` (F, media), `out-of-home-dooh-advertising` (L, sales-marketing-tech); audio ad-tech half of `radio-audio-broadcasting-ads` (L, media) | Vistar Media; AdQuick; ScreenCloud; Lemma; Broadsign |
| personal-software-prosumer | `consumer-ai-assistants-search-browsers` (C, consumer-social-communities); `personal-finance-budgeting` (C, fintech), `personal-finance-management-budgeting` (F, fintech), `personal-finance-credit-monitoring` (L, fintech); `study-tools-consumer-learning-apps` (F, education-edtech); client half of `email-infrastructure-clients` (C, devtools-infra) | Perplexity; Character.AI; Monarch Money; YNAB; Credit Karma; CRED; Quizlet; RemNote; Superhuman. Credit monitoring (Credit Karma, CRED) is a distinct slice the personal-finance draft should name |
| consumer-health-longevity | `weight-management-metabolic-health`, `chronic-condition-management`, `longevity-preventive-testing`, `microbiome-gut-health`, `alternative-medicine-ayurveda`, `dental-aligners-oral-health` (C, consumer-digital-health); `chronic-condition-management-programs`, `weight-management-glp1-care`, `longevity-preventive-testing`, `mens-health-telehealth`, `sleep-medicine-apnea-care`, `dental-dsos-aligners`, `ayush-traditional-complementary-medicine` (L, healthcare-delivery); `longevity-aging-biotech` (F, life-sciences-biotech) | Noom; Nutrisense; Virta; BeatO; Omada; Fitterfly; Ro; Found; Function Health; Neko Health; Viome; Seed Health; Kapiva; The Ayurveda Co; The Joint Corp; Align Technology; Overjet; Heartland Dental; Hims & Hers; Bold Care; ResMed; Eight Sleep; Altos Labs; Retro Biosciences. Men's health is not in the DECISION scope line but H's draft block has `hormone-sexual-midlife-telehealth`; the writer should place it there or return it to healthcare-delivery |
| womens-health-femtech | `womens-health-femtech` (C, consumer-digital-health) | Maven Clinic; Midi Health |
| beauty-grooming-aesthetics | `aesthetic-medicine-hair-skin` (C, consumer-digital-health) | Traya; Ever/Body |
| disability-accessibility | `disability-services-assistive-tech` (C, consumer-digital-health); rehabilitation half of `exoskeletons-wearable-robotics` (H, robotics) | Hireup; Be My Eyes; Wandercraft |
| assessment-credentialing | none from existing parents | F's block rows are the draft |
| physical-security | `physical-security-video-analytics` (F, defense-public-safety) | Verkada; Ambient.ai |
| death-care-estates-grief | none from existing parents | F and L blocks are the draft; genealogy stays in family-parenting-childcare |
| celebrations-gifting-weddings | `flowers-gifting` (C, consumer-brands-dtc); `catering-event-food-marketplaces` (C, food-beverage-restaurants; event caterers) ; consumer half of `gift-cards-stored-value-rewards` (C, fintech) | Bloom & Wild; Floward; ezCater; HUNGRY |
| hobbies-crafts-collectibles | `toys-games-hobby-products`, `crafts-hobbies-handmade` (C, consumer-brands-dtc); `gardening-plants-nurseries` (C, home-local-services); `art-market-collectibles` (C, media); reading and bookstore half of `book-publishing-ebooks-web-fiction` (C/F, media); hobby half of `desktop-prosumer-3d-printing` (H, hardware-iot); gear half of `photography-stock-media` (C, media) | Lovevery; tonies; Cricut; Etsy; The Sill; Ugaoo; Masterworks; Artsy |
| betting-gambling-lotteries | `casinos-lotteries-igaming` (C, fallback parent gaming) | Evolution AB; Jackpocket |
| regulated-substances-nightlife | `tobacco-nicotine-vaping`, `cannabis-cbd` (C, consumer-brands-dtc); `nightlife-bars-clubs` (C, fallback parent food-beverage-restaurants) | Juul Labs; Lucy Goods; Dutchie; LeafLink; Discotech; Resident Advisor |
| facilities-workplace-services | `facilities-commercial-cleaning-services` (C, real-estate-proptech); `workplace-office-management` (C, enterprise-saas-productivity); `corporate-relocation-mobility-services` (L, hr-recruiting-future-of-work); corporate-ordering half of `catering-event-food-marketplaces` (C, food-beverage-restaurants) | ABM Industries; Facilio; Envoy; Robin; Cartus; SIRVA BGRS; ezCater |
| capital-goods-machinery | `electrical-equipment-transformers-motors`, `industrial-machinery-pumps-valves-compressors`, `construction-mining-equipment-oems`, `rail-rolling-stock-equipment`, `test-measurement-instruments`, `building-products-hvac-fixtures` (C, proposed under its own capital-goods id); equipment-rental operators pointer from `fintech-payments/equipment-finance-leasing` | Heron Power; Infinitum; Packsize; Machina Labs; Volvo CE; Ampd Energy; Parallel Systems; Intramotev; Keysight; Liquid Instruments; Carrier; Plantd |
| maritime-shipping-ocean | `ocean-shipping-lines-ship-management` (L, logistics-supply-chain); `fisheries-seafood-supply-chain` (L, agriculture-agtech; C, fallback parent agriculture-agtech); `marine-underwater-robotics` (H, robotics-automation); ferries half of `cruise-ferries-passenger-marine` (C) | Synergy Marine; ZeroNorth; Maersk; Captain Fresh; Mowi; Shinkei Systems; Saildrone; Greensea IQ; Sofar Ocean. Fisheries was proposed under agriculture by both reports; it is moved because the maritime draft block (C) already contains it and DECISION's scope says blue economy; the maritime writer should add a pointer from `livestock-dairy-aquaculture` |
| leisure-attractions-recreation | `theme-parks-attractions`, `resorts-timeshare-vacation-ownership`, `camping-glamping-outdoor-stays` (C, fallback parent travel-hospitality); `golf-ski-club-recreation` (C, fallback sports-fitness); `performing-arts-theatre` (C, fallback events-ticketing); `location-based-entertainment-venues`, `museums-culture-heritage` (C); cruise half of `cruise-ferries-passenger-marine` (C) | Wonderla; Merlin; Mahindra Holidays; Pacaso; Hipcamp; AutoCamp; Vail Resorts; TrackMan; Ambassador Theatre Group; TodayTix; Sandbox VR; Five Iron Golf; Smartify; Cuseum; Virgin Voyages; Cruisebound |
| forestry-paper-packaging-print | `forestry-timber-pulp-paper` (L, materials-chemicals-resources); `sustainable-packaging-innovation` (H, materials-chemicals-resources); `print-promotional-products-direct-mail` (L, sales-marketing-tech); `forestry-timber-wood-products`, `pulp-paper-tissue`, `packaging-fibre-glass-metal-sustainable`, `commercial-printing-print-on-demand` (C) | Weyerhaeuser; Stora Enso; Notpla; Sway; 4imprint; Printful; Lob; Cambium; Mast Reforestation; Sappi; Releaf Paper; Pulpex; Cimpress |

Excluded outright (not added, not moved): `consumer-inventions-gadgets` (F; second-axis tag per DECISION), `robotics-training-data` (F; inside `data-labeling-human-feedback`), `video-infrastructure-apis` (C; inside `voice-multimodal-infra`), `eye-care-hospitals-optometry` (L; inside `specialty-clinics-ambulatory-surgery`), and C's "noted but not proposed" list (office supplies, tyres and rubber, radio broadcasting as a separate row from the one above, glass and ceramics, self-storage, chauffeur services, trade associations, alumni networks, consumer job-search tools, diversity-and-inclusion tools).

---

## Totals

| sector | rows | | sector | rows |
|---|---|---|---|---|
| aerospace-space | 1 | | legal-compliance | 4 |
| agriculture-agtech | 0 | | life-sciences-biotech | 3 |
| ai-infra-tooling | 6 | | logistics-supply-chain | 0 |
| automotive-ev | 4 | | manufacturing-industrial | 2 |
| climate-sustainability | 4 | | marketplaces-gig | 2 |
| construction-built-environment | 0 | | materials-chemicals-resources | 3 |
| consumer-brands-dtc | 3 | | media-entertainment-creators | 7 |
| consumer-social-communities | 0 | | mental-health-wellness | 0 |
| crypto-web3 | 0 | | mobility-transport | 1 |
| customer-support-cx | 0 | | music-audio | 0 |
| cybersecurity | 2 | | nonprofit-social-impact | 0 |
| data-analytics | 1 | | pets | 0 |
| dating-relationships | 0 | | professional-services | 5 |
| defense-public-safety | 0 | | real-estate-proptech | 2 |
| devtools-infra | 9 | | retail-ecommerce | 3 |
| education-edtech | 4 | | robotics-automation | 4 |
| elder-care-aging | 0 | | sales-marketing-tech | 4 |
| energy-utilities | 9 | | semiconductors-electronics | 0 |
| enterprise-saas-productivity | 6 | | skilling-workforce | 0 |
| events-ticketing | 0 | | smb-vertical-saas | 1 |
| family-parenting-childcare | 1 | | spirituality-faith | 0 |
| fashion-beauty | 0 | | sports-fitness | 0 |
| fintech-payments | 7 | | telecom-connectivity | 0 |
| food-beverage-restaurants | 4 | | travel-hospitality | 1 |
| gaming | 0 | | wealth-capital-markets | 3 |
| govtech-civic | 2 | | | |
| hardware-iot | 8 | | | |
| healthcare-delivery | 7 | | | |
| home-local-services | 1 | | | |
| hr-recruiting-future-of-work | 0 | | | |
| insurance | 1 | | | |

**Grand total: 125 sub-sector additions across 34 sectors** (22 sectors gain nothing; their gaps are new sectors or duplicates). Definite: 68. Probable: 57. Moved to new sectors: 76 proposal references in the table above (65 whole rows plus 11 half-row pointers where one proposal splits between an existing sector and a new one). Excluded outright: 4 proposals plus C's noted-not-proposed list.

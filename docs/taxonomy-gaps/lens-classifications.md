# Taxonomy gap audit — lens: standard classifications

Audit of the current taxonomy (56 sectors, 753 sub-sectors, `current-taxonomy.md`) against five external classifications:

1. **GICS** (2023 structure: 11 sectors, 74 industries, 163 sub-industries)
2. **NAICS** 2022, all 20 sectors at 3-digit subsector level
3. **Y Combinator** company-directory industries (B2B, Consumer, Education, Fintech, Government, Healthcare, Industrials, Real Estate & Construction, plus their sub-industries) and its tag list
4. **Crunchbase** industry groups (47 groups, ~700 industries)
5. **CB Insights** top-level market maps and industry hubs (their published market-map index plus the recurring named maps: Femtech, Longevity, Neurotech, Quantum, AR/VR & Metaverse, Cannabis, Vice Tech, Synthetic Biology, Consumer Robots, Ocean Tech, Data Centers, Digital Twins, Smart Cities, Personal Finance, Alcohol/Happy Hour, Drug Store/CPG)

Method: every category in each classification was placed in one of four states — **covered by a sector**, **covered by a sub-sector**, **partial** (a named part missing), **not covered**. Section 1 lists only the partial and not-covered rows, with a covered tally per source so the walk is visible. Section 2 turns the gaps into additions. Section 3 lists mislabels and misplacements that the classifications expose.

Headline: the taxonomy is very strong on software, fintech, healthcare provider operations, climate and India-specific services, and thin on (a) the physical capital-goods economy that GICS Industrials and NAICS 31-33 carve up (electrical equipment, machinery, rail, ships, paper, packaging, print), (b) leisure and recreation as an industry (attractions, casinos, resorts, cruise, museums, nightlife), (c) consumer condition-specific health (women's, weight, chronic, longevity, dental, disability), (d) frontier compute and interfaces (AR/VR, quantum, neurotech, consumer AI/search, generative media), and (e) a set of one-line consumer and B2B categories every classification has and this taxonomy skips (cannabis, tobacco, household products, toys, personal finance, design tools, translation, market research, website hosting, data centres).

---

## 1. Coverage matrix

Status key: **NOT** = not covered anywhere; **PARTIAL** = a sub-sector touches it but a named, sizeable part is missing.

### 1.1 GICS (11 sectors, 74 industries, 163 sub-industries)

Covered tally: Energy 5/7 sub-industries, Materials 11/17, Industrials 18/29, Consumer Discretionary 17/31, Consumer Staples 7/12, Health Care 9/11, Financials 12/17, IT 8/12, Communication Services 7/11, Utilities 3/5, Real Estate 11/16. The 108 covered sub-industries are not listed.

| GICS sub-industry (sector) | Status | Closest existing | What is missing |
|---|---|---|---|
| Coal & Consumable Fuels (Energy) | NOT | `mining-exploration-operations`, `nuclear-fusion-geothermal` | Coal mining, uranium mining and enrichment, nuclear fuel supply |
| Oil & Gas Refining & Marketing (Energy) | PARTIAL | `oil-gas-upstream-midstream` | The "marketing" half: petrol stations, fuel dealers, fuel delivery, lubricants retail |
| Oil & Gas Storage & Transportation (Energy) | PARTIAL | `oil-gas-upstream-midstream` | LNG terminals, tank storage, gas distribution networks |
| Commodity Chemicals (Materials) | PARTIAL | `specialty-chemicals-manufacturing` | Petrochemicals, bulk polymers, basic chemicals (only "specialty" is named) |
| Metal, Glass & Plastic Containers (Materials) | PARTIAL | `plastics-packaging-circularity` | Glass, metal and paper packaging; sustainable-packaging startups |
| Paper & Plastic Packaging Products (Materials) | PARTIAL | `plastics-packaging-circularity` | Paper and fibre packaging, corrugated |
| Forest Products (Materials) | NOT | `nature-based-solutions-land-carbon` | Timberland, logging, sawmills, engineered wood, reclaimed wood |
| Paper Products (Materials) | NOT | none | Pulp, paper, tissue, alternative fibres |
| Building Products (Industrials) | PARTIAL | `building-materials-procurement`, `building-efficiency-heat-pumps` | Manufacturers of HVAC equipment, windows, doors, fixtures, insulation, panels (only distribution and retrofit are named) |
| Electrical Components & Equipment (Industrials) | NOT | `grid-transmission-distribution` | Transformers, switchgear, cables, motors, drives, batteries-as-components |
| Heavy Electrical Equipment (Industrials) | PARTIAL | `solar-wind-storage-manufacturing` | Turbines for gas/hydro/nuclear, large generators, power electronics beyond solar/wind |
| Construction Machinery & Heavy Transportation Equipment (Industrials) | PARTIAL | `equipment-rental-telematics`, `commercial-ev-fleet-electrification` | Equipment OEMs (rental only is covered), ICE trucks and buses, rail rolling stock |
| Industrial Machinery & Supplies & Components (Industrials) | PARTIAL | `machine-tools-cnc-tooling`, `industrial-distribution-mro` | Pumps, valves, compressors, bearings, packaging and process machinery, material handling |
| Commercial Printing (Industrials) | NOT | none | Commercial and packaging printing, print-on-demand, direct mail |
| Environmental & Facilities Services (Industrials) | PARTIAL | `waste-management-recycling`, `smart-buildings-facilities` | Janitorial and facilities services providers, environmental remediation |
| Office Services & Supplies (Industrials) | NOT | none | Office supplies distribution (minor for startups; noted, not proposed) |
| Marine Transportation (Industrials) | NOT | `ports-rail-intermodal`, `freight-forwarding-ocean-air` | Shipping lines, vessel operators, chartering, ship management |
| Tires & Rubber (Cons. Disc.) | NOT | `auto-parts-aftermarket` | Tyre and rubber manufacturing (minor for startups; noted, not proposed) |
| Automobile / Motorcycle Manufacturers (Cons. Disc.) | PARTIAL | `ev-oems-two-three-wheelers` | ICE OEMs and motorcycles: the sub-sector is labelled EV-only |
| Leisure Products (Cons. Disc.) | PARTIAL | `sporting-goods-apparel`, `baby-kids-pet` | Toys and games as a category, boats, RVs, powersports, e-bikes as consumer products |
| Casinos & Gaming (Cons. Disc.) | PARTIAL | `real-money-gaming-compliance`, `fan-engagement-fantasy-betting` | Casino operators, lotteries, iGaming content suppliers |
| Hotels, Resorts & Cruise Lines (Cons. Disc.) | PARTIAL | `hotel-ownership-development-reits` | Resorts, timeshare and vacation ownership, cruise lines |
| Leisure Facilities (Cons. Disc.) | NOT | `outdoor-adventure-recreation`, `gyms-studios-boutique-fitness` | Theme parks, attractions, family entertainment centres, ski resorts, golf, bowling, VR venues |
| Specialized Consumer Services (Cons. Disc.) | PARTIAL | `death-funeral-grief`, `weddings-private-events`, `cleaning-recurring-home-care` | Laundry and dry-cleaning as an industry, personal-development education, photography services |
| Broadline Retail / Other Specialty Retail (Cons. Disc.) | PARTIAL | `marketplaces`, `grocery-supermarkets-hypermarkets` | Department, value and general-merchandise chains; hobby, book, florist retail |
| Home Improvement Retail (Cons. Disc.) | PARTIAL | `building-materials-procurement` | Consumer home-improvement and garden retail, plants and nurseries |
| Tobacco (Cons. Staples) | NOT | none | Cigarettes, vaping, nicotine pouches |
| Household Products (Cons. Staples) | NOT | `personal-care-beauty-brands` | Detergents, cleaning products, paper goods, home care brands |
| Packaged Foods & Meats (Cons. Staples) | PARTIAL | `packaged-food-brands`, `livestock-dairy-aquaculture` | Meat, poultry and seafood processing; food ingredients and flavours; meal kits |
| Consumer Staples Merchandise Retail (Cons. Staples) | PARTIAL | `grocery-supermarkets-hypermarkets` | Convenience stores, dollar/value chains, kirana-format chains as operators |
| Health Care Technology (Health Care) | PARTIAL | `ehr-practice-management` | Imaging AI and clinical decision support, ambient documentation for general medicine, interoperability APIs |
| Health Care Facilities (Health Care) | PARTIAL | `hospitals-health-systems` | Ambulance and EMS operators |
| Specialized Finance (Financials) | PARTIAL | `sme-lending-working-capital` | Equipment leasing, trade and export finance, litigation finance |
| Investment Banking & Brokerage (Financials) | PARTIAL | `transaction-advisory-due-diligence` | Capital-raising platforms, business brokerage and SME M&A marketplaces, VC/accelerator ecosystem |
| Consumer Finance (Financials) | PARTIAL | `consumer-lending-bnpl`, `neobanks-digital-banking` | Personal finance management, budgeting, gift cards and stored value |
| Mortgage REITs / Specialized REITs (Real Estate) | PARTIAL | `industrial-logistics-real-estate`, `fractional-investing-ibuying` | Real-estate investment management and REIT platforms; data-centre and self-storage as asset classes |
| Internet Services & Infrastructure (IT) | PARTIAL | `cloud-platforms-paas` | Web hosting, domains, website builders, CDN/DNS/edge, data centres |
| Technology Hardware, Storage & Peripherals (IT) | PARTIAL | `consumer-electronics-audio` | PCs, servers, storage systems, data-centre hardware |
| Electronic Equipment & Instruments (IT) | PARTIAL | `sensors-modules-components` | Test and measurement instruments |
| Technology Distributors (IT) | PARTIAL | `component-distribution-procurement`, `it-services-systems-integration` | IT distributors, resellers and managed service providers (MSPs) |
| Application Software (IT) | PARTIAL | `enterprise-saas-productivity` (sector) | Design and creative software, CMS, FP&A, translation, simulation, market research, UCaaS |
| Publishing (Comm. Services) | PARTIAL | `news-publishing-newsletters` | Book publishing, e-books, web fiction, comics |
| Movies & Entertainment (Comm. Services) | PARTIAL | `film-tv-production-studios` | Animation, VFX and post-production; performing arts and theatre |
| Interactive Media & Services (Comm. Services) | PARTIAL | `short-video-social-platforms` | Search engines, browsers, consumer AI assistants and companions |
| Advertising (Comm. Services) | PARTIAL | `advertising-agencies-media-buying` | Out-of-home and digital signage |
| Broadcasting (Comm. Services) | PARTIAL | `tv-broadcasting-cable-dth` | Radio and audio broadcasting (minor; noted, not proposed) |
| Electric Utilities / Multi-Utilities (Utilities) | PARTIAL | `utility-billing-customer-systems`, `grid-transmission-distribution` | Energy retail suppliers and community-solar retailers (only software and wires are named) |
| Gas Utilities (Utilities) | NOT | none | City gas distribution, LPG, cooking-fuel networks |
| Renewable Electricity (Utilities) | PARTIAL | `utility-scale-renewables-ipp` | Hydropower, tidal and wave energy; off-grid pay-as-you-go solar |

### 1.2 NAICS 2022 (20 sectors, 3-digit subsectors)

Covered tally: 11 (3/5), 21 (3/3), 22 (partial), 23 (3/3), 31-33 (10/21), 42 (3/3), 44-45 (7/10), 48-49 (9/11), 51 (4/6), 52 (5/5), 53 (1/3), 54 (partial), 55 (n/a), 56 (partial), 61 (1/1), 62 (4/4, with gaps inside 621 and 624), 71 (0/3), 72 (1/2), 81 (2/4), 92 (5/8).

| NAICS subsector | Status | Closest existing | What is missing |
|---|---|---|---|
| 113 Forestry and Logging | NOT | `nature-based-solutions-land-carbon` | Commercial forestry, logging, timber supply |
| 114 Fishing, Hunting and Trapping | PARTIAL | `livestock-dairy-aquaculture` | Wild-capture fisheries and the seafood supply chain |
| 221 Utilities | PARTIAL | `energy-utilities` (sector) | Energy retail supply, gas distribution, hydropower |
| 311 Food Manufacturing | PARTIAL | `packaged-food-brands`, `food-processing-grading` | Meat/poultry/seafood processing (3116), ingredients and flavours (3119) |
| 312 Beverage and Tobacco Product Manufacturing | PARTIAL | `beverages-coffee-alcohol` | Tobacco and nicotine (3122) |
| 321 Wood Product Manufacturing | NOT | none | Sawmills, engineered wood, wood panels |
| 322 Paper Manufacturing | NOT | none | Pulp, paper, paperboard, tissue |
| 323 Printing and Related Support | NOT | none | Commercial printing, print-on-demand |
| 324 Petroleum and Coal Products | PARTIAL | `oil-gas-upstream-midstream` | Refined-product marketing and fuel retail |
| 325 Chemical Manufacturing | PARTIAL | `specialty-chemicals-manufacturing`, `paints-coatings-adhesives` | Commodity petrochemicals (3251), soap and cleaning compounds (3256) |
| 326 Plastics and Rubber Products | PARTIAL | `plastics-packaging-circularity` | Rubber and tyres; moulded plastic products |
| 327 Nonmetallic Mineral Product | PARTIAL | `cement-construction-materials` | Glass, ceramics and tiles (noted, not proposed separately) |
| 333 Machinery Manufacturing | PARTIAL | `machine-tools-cnc-tooling`, `farm-equipment-robotics` | Construction/mining machinery OEMs, industrial machinery, HVAC equipment, material handling |
| 335 Electrical Equipment, Appliance & Component | PARTIAL | `home-appliances-durables` | Electrical equipment: transformers, switchgear, motors, wire and cable, lighting |
| 336 Transportation Equipment | PARTIAL | `automotive-ev`, `aerospace-space` | Ship and boat building (3366), railroad rolling stock (3365), RVs and powersports |
| 339 Miscellaneous Manufacturing | PARTIAL | `medical-devices-hardware`, `eyewear-jewelry-accessories` | Toys, games, signage, office supplies |
| 444 Building Material and Garden Equipment Dealers | PARTIAL | `building-materials-procurement` | Consumer home-improvement retail, garden centres, plants |
| 455 General Merchandise Retailers | PARTIAL | `marketplaces` | Department, value and general-merchandise chains |
| 457 Gasoline Stations and Fuel Dealers | NOT | none | Fuel retail and fuel delivery |
| 459 Sporting Goods, Hobby, Musical Instrument, Book & Misc. Retailers | PARTIAL | `sporting-goods-apparel`, `instruments-audio-hardware` | Hobby and craft, book, florist, gift retail; vending (445132) |
| 483 Water Transportation | NOT | `ports-rail-intermodal` | Shipping lines, ferries, inland water transport |
| 488 Support Activities for Transportation | PARTIAL | `airline-airport-operations-software`, `customs-trade-compliance` | Towing and roadside assistance (4884), ship management, marine cargo handling |
| 513 Publishing Industries | PARTIAL | `news-publishing-newsletters` | Book publishers (5131), directory and greeting-card publishers |
| 518 Computing Infrastructure Providers, Data Processing, Web Hosting | PARTIAL | `cloud-platforms-paas`, `gpu-cloud-compute` | Data centres and colocation, web hosting, domains |
| 519 Web Search Portals, Libraries, Archives | PARTIAL | `docs-knowledge-management` (enterprise only) | Consumer search engines, browsers, consumer AI assistants |
| 532 Rental and Leasing Services | PARTIAL | `equipment-rental-telematics`, `rental-sharing-marketplaces` | Equipment finance leasing as a financial product |
| 533 Lessors of Nonfinancial Intangible Assets | NOT | `qsr-chains-franchising` (one mention) | Franchising as a business model and franchise management |
| 541 Professional, Scientific and Technical Services | PARTIAL | `professional-services` (sector) | Translation and interpretation (541930), market research (541910), photography (541920), testing labs and TIC (541380), R&D services, specialised design (5414) |
| 561 Administrative and Support Services | PARTIAL | `bpo-outsourced-support`, `pest-lawn-outdoor` | Services to buildings (janitorial, 5617), facilities support, virtual-assistant workforces |
| 562 Waste Management and Remediation | PARTIAL | `waste-management-recycling` | Environmental remediation (562910), environmental monitoring |
| 611 Educational Services | PARTIAL | `education-edtech` (sector) | Private school chains and microschools as operators (6111), personal-development and fine-arts schools (6116) |
| 621 Ambulatory Health Care Services | PARTIAL | `healthcare-delivery` (sector) | Ambulance services (621910), condition-specific care outside mental health, alternative medicine |
| 624 Social Assistance | PARTIAL | `benefits-social-services-delivery`, `childcare-operators-preschools` | Disability services and vocational rehabilitation (6243), community food and housing |
| 711 Performing Arts, Spectator Sports & Related | PARTIAL | `concert-promoters-festivals`, `venues-operations-management` | Theatre producers and performing-arts companies, agents and managers |
| 712 Museums, Historical Sites & Similar | NOT | none | Museums, zoos, heritage sites, cultural institutions |
| 713 Amusement, Gambling and Recreation | NOT (mostly) | `gyms-studios-boutique-fitness`, `real-money-gaming-compliance` | Theme parks, casinos, golf, ski, marinas, bowling, family entertainment centres |
| 721 Accommodation | PARTIAL | `hotel-operations-pms-revenue`, `short-term-rentals-vacation-homes` | RV parks, campgrounds, glamping; resorts and timeshare |
| 722 Food Services and Drinking Places | PARTIAL | `qsr-chains-franchising`, `institutional-catering-corporate-food` | Bars and nightlife (722410), event caterers (722320) |
| 812 Personal and Laundry Services | PARTIAL | `salons-spas-beauty-services`, `death-funeral-grief` | Laundry and dry-cleaning (8123), photofinishing |
| 813 Religious, Grantmaking, Civic, Professional Organizations | PARTIAL | `nonprofit-social-impact`, `church-congregation-management` | Trade associations and unions as a buyer class (minor; noted) |
| 924 Administration of Environmental Quality | NOT | `ehs-regulatory-compliance` | Environmental monitoring, air and water quality sensing |
| 925 Housing, Urban Planning & Community Development | PARTIAL | `transit-mobility-smart-city` | Urban planning, zoning and land-use tooling |

### 1.3 Y Combinator directory industries and tags

Industries: 40 of 48 sub-industries covered. Tags: roughly 150 of the ~190 tags map cleanly.

| YC industry / tag | Status | Closest existing | What is missing |
|---|---|---|---|
| Consumer > Virtual and Augmented Reality (industry) | NOT | `gaming-social-virtual-worlds` | AR/VR hardware, smart glasses, spatial-computing software; only social VR worlds are named |
| Healthcare > Industrial Bio (industry) | PARTIAL | `alternative-protein-food-science` | Synthetic biology and biomanufacturing for chemicals, materials, enzymes |
| B2B > Office Management (industry) | PARTIAL | `smart-buildings-facilities` | Workplace management: visitor, desk booking, office ops |
| B2B > Engineering, Product and Design (industry) | PARTIAL | `project-work-management`, `plm-cad-engineering` | Design and creative tools (Figma-class), user research |
| Consumer > Job and Career Services (industry) | PARTIAL | `career-services-placement` | Consumer job-search and career tools (small; noted) |
| Healthcare > Consumer Health and Wellness (industry) | PARTIAL | `health-wellness-supplements`, `telehealth-virtual-care` | Condition-specific consumer care: women's, weight, chronic, longevity, dental |
| Healthcare > Healthcare IT (industry) | PARTIAL | `ehr-practice-management` | Interoperability, imaging AI, ambient documentation |
| Industrials > Aviation and Space (industry) | PARTIAL | `aerospace-space` (sector) | Space stations, lunar and human spaceflight |
| Neurotechnology (industry page + tag) | NOT | `sleep-stress-wearables-biofeedback` | Brain-computer interfaces, neural implants, neurostimulation therapeutics |
| Quantum Computing (tag) | NOT | none | Quantum hardware, software, sensing |
| Cannabis (tag) | NOT | none | Cannabis and CBD products, retail, software |
| Weight Loss (tag) | NOT | `health-wellness-supplements` | GLP-1 and behavioural weight programmes |
| Women's Health (tag) | PARTIAL | `fertility-pregnancy` | Menopause, contraception, gynaecology beyond fertility |
| Longevity (tag) | NOT | `medicare-value-based-primary-care` | Preventive testing, longevity clinics |
| Virtual Reality / Augmented Reality (tags) | NOT | as above | as above |
| Generative AI (tag) | PARTIAL | `ai-generated-media-synthetic`, `foundation-model-labs` | Generative image, video, 3D creative tools |
| AI Assistant (tag) | PARTIAL | `enterprise-ai-assistants-agents` | Consumer AI assistants, companions, AI search |
| Design Tools (tag) | NOT | none | Design and creative software |
| Documents (tag) | PARTIAL | `workflow-automation-low-code`, `esignature-document-workflow` | Document AI and intelligent document processing |
| Subscriptions (tag) | PARTIAL | `payment-acceptance-gateways` | Billing and subscription infrastructure as a category |
| Video (tag) | PARTIAL | `voice-multimodal-infra` | Video infrastructure APIs and streaming |
| Seafood (tag) | PARTIAL | `livestock-dairy-aquaculture` | Wild-capture and seafood processing |
| Dental (tag) | PARTIAL | `dental-medical-practices` | Dental products, aligners, dental AI |
| Physical Therapy (tag) | PARTIAL | `recovery-sports-medicine-msk` | General rehabilitation (covered enough; noted) |
| Nutrition (tag) | PARTIAL | `fitness-apps-coaching` | Nutrition and metabolic-health programmes |
| Search (tag) | PARTIAL | `vector-databases-retrieval`, `docs-knowledge-management` | Consumer search |
| Micro-Mobility (tag) | PARTIAL | `micromobility-shared-2w` | Personal e-bikes as consumer hardware |
| Diversity & Inclusion (tag) | NOT | `performance-compensation-pay-equity` | Small; noted, not proposed |

### 1.4 Crunchbase industry groups (47 groups, ~700 industries)

Groups fully covered: Advertising (except Outdoor), Agriculture and Farming (except Forestry), Apps, Biotechnology (except Synthetic Biology), Clothing and Apparel, Consumer Electronics, Data and Analytics, Events, Gaming, Government and Military, Mobile, Music and Audio, Navigation and Mapping, Payments (except Billing), Platforms, Sales and Marketing, Sports (except Boating, Golf), Transportation (except marine, RVs, limousine).

| Crunchbase group > industry | Status | Closest existing | What is missing |
|---|---|---|---|
| Administrative Services > Facilities Support Services, Virtual Workforce, Archiving Service, Packaging Services | PARTIAL / NOT | `bpo-outsourced-support` | Facilities services providers; virtual-assistant workforces; records archiving; co-packing |
| Advertising > Outdoor Advertising | NOT | `advertising-agencies-media-buying` | OOH and digital signage |
| Artificial Intelligence > (consumer AI) | PARTIAL | `enterprise-ai-assistants-agents` | Consumer AI assistants and companions |
| Commerce and Shopping > Auctions, Coupons, Price Comparison, Gift, Collectibles, Vending and Concessions | NOT | `resale-recommerce`, `loyalty-referrals-retention` | Auctions and liquidation; coupons and cashback; gifting; collectibles; vending |
| Community and Lifestyle > Cannabis, Women's, Men's, Adult, Leisure | PARTIAL | `niche-community-dating`, `fertility-pregnancy` | Cannabis; women's health; leisure as a category |
| Consumer Goods > Tobacco, Toys, Handmade, DIY, Flowers, Comics | NOT | `baby-kids-pet` | Tobacco and nicotine; toys; crafts and handmade; flowers; comics |
| Content and Publishing > EBooks, Printing, Translation Service, Photography, Photo Sharing | NOT | `news-publishing-newsletters` | Book publishing; printing; translation; photography |
| Design > Graphic Design, UX Design, Product Design, Industrial Design, Market Research, Consumer Research, Usability Testing | NOT | `plm-cad-engineering` (CAD only) | Design tools; market and user research |
| Education > Charter Schools, Personal Development, Alumni | PARTIAL | `k12-school-software-lms` | Private school operators; personal development; alumni networks (minor) |
| Energy > Hydroelectric, Fuel, Fuel Cell, Lighting, Electrical Distribution | PARTIAL / NOT | `utility-scale-renewables-ipp`, `hydrogen-biofuels-clean-fuels` | Hydropower; fuel retail; fuel cells (partial); lighting (minor); electrical equipment |
| Financial Services / Lending and Investments > Venture Capital, Angel Investment, Incubators, Personal Finance, Crowdfunding, Gift Card, Leasing, Impact Investing | NOT / PARTIAL | `alternatives-private-markets`, `online-giving-crowdfunding` | VC and accelerator ecosystem tooling; personal finance; rewards/equity crowdfunding; gift cards; leasing |
| Food and Beverage > Catering, Cooking, Recipes, Seafood, Food Trucks, Tobacco | PARTIAL / NOT | `institutional-catering-corporate-food` | Catering marketplaces; meal kits and recipes; seafood; tobacco |
| Hardware > Data Center, Data Storage, Computer, Virtual Reality, Lighting | NOT / PARTIAL | `edge-ai-hardware`, `consumer-electronics-audio` | Data centres; servers and storage; PCs; AR/VR hardware |
| Health Care > Alternative Medicine, Assistive Technology, Cosmetic Surgery, Diabetes, Emergency Medicine, Rehabilitation, Nutrition, Cannabis | NOT / PARTIAL | `specialty-clinics-ambulatory-surgery` | Ayurveda and alternative medicine; assistive tech and disability services; aesthetics; chronic-condition care; ambulance/EMS; nutrition |
| Information Technology / Internet Services > Web Hosting, Domain Registrar, CDN, DNS, Email, Search Engine, Web Browsers, CMS, Document Management | NOT / PARTIAL | `cloud-platforms-paas`, `cpaas-messaging-voice-apis` | Hosting and website builders; CDN/DNS; email infrastructure; search and browsers; CMS; document AI |
| Manufacturing > Paper Manufacturing, Plastics and Rubber, Wood Processing, Machinery Manufacturing | NOT / PARTIAL | `machine-tools-cnc-tooling` | Paper; rubber; wood; machinery OEMs |
| Media and Entertainment > Animation, Art, Comics, EBooks, Performing Arts, Theatre, Photography, Printing, Virtual World | NOT / PARTIAL | `film-tv-production-studios` | Animation and VFX; art market; comics; theatre; photography |
| Messaging and Telecommunications > Unified Communications, VoIP, Email | PARTIAL | `contact-center-ccaas`, `cpaas-messaging-voice-apis` | UCaaS and business phone systems; email |
| Natural Resources > Timber, Forestry, Fossil Fuels (coal), Hydroelectric | NOT | `mining-exploration-operations` | Forestry and timber; coal; hydro |
| Privacy and Security > (consumer) Cyber Security, Privacy | PARTIAL | `cybersecurity` (all enterprise) | Consumer security, VPN, password managers, identity-theft protection |
| Professional Services > Translation Service, Environmental Consulting, Quality Assurance, Career Planning, Innovation Management | NOT / PARTIAL | `professional-services` (sector) | Translation; environmental consulting and monitoring; TIC; career coaching (minor) |
| Real Estate > Facility Management, Janitorial Service, Self-Storage, Timeshare, Real Estate Investment, Home and Garden | PARTIAL / NOT | `smart-buildings-facilities`, `moving-storage-junk-removal`, `fractional-investing-ibuying` | Facilities and janitorial services; self-storage (partial, noted); timeshare; RE investment management; garden |
| Science and Engineering > Marine Technology, Quantum Computing, Neuroscience, Nanotechnology, Human Computer Interaction | NOT / PARTIAL | `ai-materials-discovery-rd` | Ocean tech; quantum; neurotech; HCI/design tools |
| Software > CMS, Simulation, Virtual Reality, Web Development, Presentation Software | NOT / PARTIAL | `plm-cad-engineering`, `workflow-automation-low-code` | CMS; engineering simulation and digital twins; VR; website builders |
| Sports > Boating, Golf, Hunting, Racing | PARTIAL | `outdoor-adventure-recreation` | Boats; golf venues and tech; motorsport (minor) |
| Sustainability > Pollution Control, Environmental Engineering | NOT | `ehs-regulatory-compliance` | Environmental monitoring and pollution control |
| Transportation > Marine Transportation, Shipping, Ferry, Water Transportation, Recreational Vehicles, Limousine Service | NOT / PARTIAL | `ports-rail-intermodal`, `car-rental-subscription-sharing` | Shipping and ferries; RVs; chauffeur services (minor) |
| Travel and Tourism > Amusement Park and Arcade, Casino, Museums and Historical Sites, Timeshare, Resorts, Parks | NOT | `tours-activities-experiences` | Attractions; casinos; museums; timeshare and resorts; campgrounds |
| Video > Animation, Motion Capture | NOT | `creator-tools-production` | Animation and VFX studios and tools |

### 1.5 CB Insights market maps and industry hubs

Covered: Fintech (all sub-maps except Personal Finance), Insurtech, Regtech, Legal Tech (except litigation finance), Cybersecurity, Supply Chain & Logistics, Warehouse Tech, Retail Tech, Restaurant Tech, Construction Tech, Building Materials, Agribusiness, Auto Tech, Space Tech (partial), Drones, Industrial IoT, Wearables, Smart Home, On-Demand Home Services, Travel & Hospitality, Hotels, Education Tech, Human Resources, Sales Tech, Digital Hospital, Healthcare IoT, Mobile Health, Medical Devices, Rare Disease, Vitamins & Supplements, Wellness, Beauty, Fashion, Furniture, Dating, Elder Care, Death Tech, Pet Tech, Psychedelics, Sleep, Sextech, Luxury, Mining Tech, Cloud Kitchens, Vertical Farming, Micromobility, Humanoids, Voice AI, AI Agents, Defense Tech, Blockchain/Web3, Cloud Gaming, Sports Stadium Tech, Smart Cities (partial).

| CB Insights map / hub | Status | Closest existing | What is missing |
|---|---|---|---|
| Augmented & Virtual Reality / Metaverse | NOT | `gaming-social-virtual-worlds` | AR/VR hardware and spatial software |
| Quantum Computing | NOT | none | Quantum hardware and software |
| Neurotech | NOT | `sleep-stress-wearables-biofeedback` | BCI and neural interfaces |
| Longevity | NOT | none | Preventive testing and longevity clinics |
| Femtech / Menopause | PARTIAL | `fertility-pregnancy` | Women's health beyond fertility |
| Synthetic Biology | PARTIAL | `alternative-protein-food-science`, `drug-discovery-platforms` | Industrial biomanufacturing |
| Microbiome | NOT | `health-wellness-supplements` | Gut-health testing and microbiome therapeutics |
| Cannabis / Vice Tech / Alcohol & Happy Hour | NOT / PARTIAL | `beverages-coffee-alcohol` | Cannabis; tobacco and nicotine; nightlife |
| Consumer Robots | NOT | `smart-home-consumer-devices` | Home robots (vacuum, lawn, companion) |
| Drug Store / CPG | PARTIAL | `personal-care-beauty-brands` | Household and cleaning products |
| Food Replacement / Subscription E-Commerce (food) | PARTIAL | `health-wellness-supplements`, `fulfilment-subscriptions-ops` | Meal kits, prepared meals, meal replacement |
| Personal Transportation | PARTIAL | `micromobility-shared-2w` | Personal e-bikes and scooters as products |
| Millennial Personal Finance | NOT | `neobanks-digital-banking` | Personal finance management and budgeting |
| Cloud Computing / Data Centers | PARTIAL | `gpu-cloud-compute`, `cloud-platforms-paas` | Data-centre development, colocation, cooling and power |
| Healthcare AI | PARTIAL | `revenue-cycle-billing-claims` | Imaging AI, ambient scribes |
| Digital Health 150 categories (care navigation, chronic care, women's health, weight) | PARTIAL | `telehealth-virtual-care` | Condition-specific and navigation categories |
| Generative AI (creative) | PARTIAL | `ai-generated-media-synthetic` | Image, video, 3D generation tools |
| Digital Twins | PARTIAL | `plm-cad-engineering` | Engineering simulation and twins |
| Ocean Tech | NOT | `earth-observation-analytics` | Marine robotics, ocean sensing |
| Smart Cities (urban planning) | PARTIAL | `transit-mobility-smart-city` | Planning, zoning, land-use tooling |
| Climate adaptation (wildfire, weather) | PARTIAL | `emergency-response-disaster-management`, `climate-risk-insurance-analytics` | Wildfire tech; weather intelligence; environmental monitoring |
| Sustainable packaging / Forestry (climate maps) | PARTIAL / NOT | `plastics-packaging-circularity` | Fibre, seaweed and paper packaging; timber |

---

## 2. Proposal table

Rule applied: a category present in two or more of the five classifications with no home here is **Definite**; present in one is **Probable** unless tiny. The `why` column opens with the strength and names the classifications. Sub-sectors under a proposed new sector use that sector's `proposed_id` as `parent`; the fallback (existing parent) is noted where useful. All examples are real companies checked in September 2026.

| type | parent | proposed_id | label | why | examples |
|---|---|---|---|---|---|
| new-sector | new | capital-goods-machinery-equipment | Capital goods & machinery | Definite — GICS Capital Goods (Electrical Equipment, Machinery, Building Products), NAICS 333/335/3365; the OEMs that make the equipment `manufacturing-industrial` only runs software for; ~$3T global market | Siemens Energy — grid and industrial electrical equipment; Caterpillar — construction and mining machinery |
| new-sector | new | maritime-shipping-ocean | Maritime, shipping & ocean | Definite — GICS Marine Transportation, NAICS 483/3366/114, Crunchbase Marine Technology/Shipping/Ferry/Boating, CB Insights Ocean Tech; 80% of world trade moves by sea and nothing here covers the operators, builders or ocean tech | Maersk — container shipping line; Saildrone — uncrewed ocean-data vessels |
| new-sector | new | leisure-attractions-recreation | Leisure, attractions & recreation | Definite — GICS Leisure Facilities / Casinos & Gaming / Hotels, Resorts & Cruise Lines, NAICS 71 (713) and 7212, Crunchbase Travel & Tourism (Amusement Park and Arcade, Casino, Museums, Timeshare, Resorts) | Merlin Entertainments — Legoland and Madame Tussauds operator; Sandbox VR — location-based VR venues |
| new-sector | new | forestry-paper-packaging-print | Forestry, paper, packaging & print | Definite — GICS Paper & Forest Products, Containers & Packaging, Commercial Printing; NAICS 113/321/322/323; Crunchbase Timber, Paper Manufacturing, Printing, Packaging Services | Weyerhaeuser — timberland and wood products; Cimpress (Vistaprint) — web-to-print |
| new-sector | new | consumer-digital-health | Consumer & condition-specific health | Definite — YC "Consumer Health and Wellness", CB Insights Digital Health 150 / Femtech / Longevity, Crunchbase Health Care (Diabetes, Nutrition, Alternative Medicine, Cosmetic Surgery, Assistive Technology); `healthcare-delivery` is provider-side and `mental-health-wellness` is the only condition vertical | Hims & Hers — DTC condition-based telehealth; Omada Health — virtual chronic-condition care |
| new-subsector | capital-goods-machinery-equipment | electrical-equipment-transformers-motors | Electrical equipment & transformers | Definite — GICS Electrical Components & Equipment, NAICS 335, Crunchbase Electrical Distribution; transformer lead times are the grid bottleneck | Heron Power — solid-state grid transformers ($140M Series B, 2026); Infinitum — air-core electric motors |
| new-subsector | capital-goods-machinery-equipment | industrial-machinery-pumps-valves-compressors | Industrial machinery & components | Definite — GICS Industrial Machinery & Supplies & Components, NAICS 333, Crunchbase Machinery Manufacturing; pumps, valves, compressors, packaging and process machinery | Packsize — on-demand packaging machines; Machina Labs — robotic sheet-metal forming cells |
| new-subsector | capital-goods-machinery-equipment | construction-mining-equipment-oems | Construction & mining equipment OEMs | Definite — GICS Construction Machinery & Heavy Transportation Equipment, NAICS 3331; taxonomy covers rental and telematics, not the makers or the electrification of the fleet | Volvo CE — electric excavators and loaders; Ampd Energy — battery systems replacing diesel gensets on sites |
| new-subsector | capital-goods-machinery-equipment | rail-rolling-stock-equipment | Rail rolling stock & equipment | Definite — NAICS 3365, GICS heavy transportation equipment, Crunchbase Railroad; `ports-rail-intermodal` covers operators only | Parallel Systems — autonomous battery-electric rail vehicles; Intramotev — self-propelled battery railcars (Watco deployment, 2025) |
| new-subsector | capital-goods-machinery-equipment | test-measurement-instruments | Test & measurement instruments | Probable — GICS Electronic Equipment & Instruments, NAICS 334515; ~$30B market with a software-defined-instrument startup wave | Keysight — electronic test equipment; Liquid Instruments — FPGA-based software-defined lab instruments |
| new-subsector | capital-goods-machinery-equipment | building-products-hvac-fixtures | Building products & HVAC equipment | Definite — GICS Building Products, NAICS 3334/3323; `building-materials-procurement` is distribution and `building-efficiency-heat-pumps` is retrofit | Carrier — HVAC and building products; Plantd — carbon-negative structural panels (D.R. Horton supply deal) |
| new-subsector | maritime-shipping-ocean | shipping-lines-vessel-operations | Shipping lines & vessel operations | Definite — GICS Marine Transportation, NAICS 483, Crunchbase Shipping/Marine Transportation; fallback parent `logistics-supply-chain` | Maersk — container shipping; ZeroNorth — voyage and emissions optimisation for tramp shipping |
| new-subsector | maritime-shipping-ocean | shipbuilding-marine-equipment | Shipbuilding & marine equipment | Definite — NAICS 3366 Ship & Boat Building, GICS Machinery, Crunchbase Marine Technology | Cochin Shipyard — Indian shipbuilder; Blue Water Autonomy — autonomous naval ships ($50M Series A led by GV) |
| new-subsector | maritime-shipping-ocean | ocean-tech-marine-robotics | Ocean tech & marine robotics | Definite — Crunchbase Marine Technology, CB Insights Ocean Tech; blue-economy sensing, mapping and autonomy | Saildrone — uncrewed surface vehicles; Sofar Ocean — ocean sensor network and weather routing |
| new-subsector | maritime-shipping-ocean | fisheries-seafood-supply-chain | Fisheries & seafood supply chain | Definite — NAICS 114, YC tag Seafood, Crunchbase Seafood; `livestock-dairy-aquaculture` covers farmed fish only; fallback parent `agriculture-agtech` | Captain Fresh — B2B seafood supply chain (India); Shinkei Systems — ikejime fish-processing robots ($22M Series A) |
| new-subsector | maritime-shipping-ocean | cruise-ferries-passenger-marine | Cruise lines & ferries | Definite — GICS Hotels, Resorts & Cruise Lines, NAICS 483112/483212, Crunchbase Ferry; cruise is a $60B+ industry with sub-5% online booking penetration | Virgin Voyages — cruise line; Cruisebound — cruise booking platform ($13M, 2024) |
| new-subsector | maritime-shipping-ocean | offshore-subsea-services | Offshore & subsea services | Probable — NAICS 213/237 offshore construction, GICS Oil & Gas Equipment & Services; offshore wind installation and subsea survey | Subsea7 — subsea engineering and installation; Bedrock Ocean Exploration — autonomous seafloor survey |
| new-subsector | leisure-attractions-recreation | theme-parks-attractions | Theme parks & attractions | Definite — GICS Leisure Facilities, NAICS 7131, Crunchbase Amusement Park and Arcade; fallback parent `travel-hospitality` | Wonderla Holidays — listed Indian amusement parks; Merlin Entertainments — global attractions operator |
| new-subsector | leisure-attractions-recreation | location-based-entertainment-venues | Location-based entertainment | Definite — NAICS 7139, Crunchbase Amusement Park and Arcade; VR arcades, escape rooms, competitive socialising, indoor golf | Sandbox VR — VR venues; Five Iron Golf — indoor golf-simulator venues ($114M raised) |
| new-subsector | leisure-attractions-recreation | casinos-lotteries-igaming | Casinos, lotteries & iGaming | Definite — GICS Casinos & Gaming, NAICS 7132, Crunchbase Casino/Gambling; taxonomy has sportsbooks, fantasy and rummy but no casino, lottery or iGaming supply; fallback parent `gaming` | Evolution AB — live-casino content supplier; Jackpocket — lottery courier app (acquired by DraftKings, 2024) |
| new-subsector | leisure-attractions-recreation | resorts-timeshare-vacation-ownership | Resorts & vacation ownership | Definite — GICS Hotels, Resorts & Cruise Lines, Crunchbase Timeshare/Resorts; fallback parent `travel-hospitality` | Mahindra Holidays — Club Mahindra vacation ownership; Pacaso — co-ownership of second homes |
| new-subsector | leisure-attractions-recreation | museums-culture-heritage | Museums, culture & heritage | Definite — NAICS 712, Crunchbase Museums and Historical Sites; ticketing, guides, membership and collections tech | Smartify — museum audio-guide app; Cuseum — membership and digital tools for museums |
| new-subsector | leisure-attractions-recreation | nightlife-bars-clubs | Nightlife, bars & clubs | Definite — NAICS 722410 Drinking Places, Crunchbase Nightlife/Nightclubs, CB Insights Alcohol/Happy Hour map; fallback parent `food-beverage-restaurants` | Discotech — nightlife booking app (1,000+ clubs); Resident Advisor — electronic-music event listings and ticketing |
| new-subsector | leisure-attractions-recreation | camping-glamping-outdoor-stays | Camping, glamping & outdoor stays | Probable — NAICS 721211 RV parks and campgrounds, Crunchbase Parks/Adventure Travel; fallback parent `travel-hospitality` | Hipcamp — campsite marketplace; AutoCamp — Airstream glamping resorts |
| new-subsector | leisure-attractions-recreation | golf-ski-club-recreation | Golf, ski & club recreation | Definite — NAICS 71391/71392, GICS Leisure Facilities, Crunchbase Golf/Skiing; fallback parent `sports-fitness` | Vail Resorts — ski resorts and Epic Pass; TrackMan — golf launch monitors and simulators |
| new-subsector | leisure-attractions-recreation | performing-arts-theatre | Performing arts & theatre | Probable — NAICS 7111, Crunchbase Performing Arts/Theatre; `events-ticketing` covers promoters and venues generically but not theatre producers or the theatre ticketing stack; fallback parent `events-ticketing` | Ambassador Theatre Group — theatre owner-producer; TodayTix — theatre ticketing app |
| new-subsector | forestry-paper-packaging-print | forestry-timber-wood-products | Forestry, timber & wood products | Definite — GICS Forest Products, NAICS 113/321, Crunchbase Timber/Wood Processing; fallback parent `materials-chemicals-resources` | Cambium — reclaimed-wood supply chain; Mast Reforestation — seedlings and reforestation services |
| new-subsector | forestry-paper-packaging-print | pulp-paper-tissue | Pulp, paper & tissue | Definite — GICS Paper Products, NAICS 322, Crunchbase Paper Manufacturing | Sappi — pulp and paper; Releaf Paper — pulp and packaging from fallen leaves |
| new-subsector | forestry-paper-packaging-print | packaging-fibre-glass-metal-sustainable | Packaging & sustainable packaging | Definite — GICS Containers & Packaging, NAICS 322/3272/3324, CB Insights sustainable-packaging maps; `plastics-packaging-circularity` covers plastics only | Notpla — seaweed-based packaging; Pulpex — paper bottles (Diageo-backed) |
| new-subsector | forestry-paper-packaging-print | commercial-printing-print-on-demand | Commercial printing & print-on-demand | Definite — GICS Commercial Printing, NAICS 323, Crunchbase Printing | Printful — print-on-demand fulfilment; Lob — API for printed and mailed documents |
| new-subsector | consumer-digital-health | womens-health-femtech | Women's health & femtech | Definite — CB Insights Femtech and Menopause maps, YC tag Women's Health, Crunchbase Women's; `fertility-pregnancy` stops at postpartum | Maven Clinic — virtual women's and family health; Midi Health — menopause care |
| new-subsector | consumer-digital-health | weight-management-metabolic-health | Weight & metabolic health | Definite — YC tag Weight Loss, CB Insights GLP-1/obesity maps, Crunchbase Nutrition | Noom — behaviour-change weight programme; Nutrisense — CGM-based metabolic coaching |
| new-subsector | consumer-digital-health | chronic-condition-management | Chronic condition management | Definite — Crunchbase Diabetes, CB Insights Digital Health 150 (chronic care); India has 100M+ diabetics | Virta Health — virtual type-2 diabetes reversal; BeatO — diabetes management app (India) |
| new-subsector | consumer-digital-health | longevity-preventive-testing | Longevity & preventive testing | Definite — CB Insights Longevity map, YC Longevity tag, Crunchbase Personal Health; biomarker panels and full-body scans | Function Health — biomarker testing membership; Neko Health — full-body scan clinics |
| new-subsector | consumer-digital-health | microbiome-gut-health | Microbiome & gut health | Probable — CB Insights Microbiome map; testing, probiotics and microbiome therapeutics | Viome — gut microbiome testing; Seed Health — probiotics and microbiome science |
| new-subsector | consumer-digital-health | alternative-medicine-ayurveda | Ayurveda & alternative medicine | Definite — Crunchbase Alternative Medicine, NAICS 621399; India's AYUSH market is government-backed and $20B+ | Kapiva — DTC Ayurvedic products; The Ayurveda Co — Ayurveda-based personal care |
| new-subsector | consumer-digital-health | aesthetic-medicine-hair-skin | Aesthetic medicine & hair | Definite — Crunchbase Cosmetic Surgery, NAICS 621111; `salons-spas-beauty-wellness` covers medspa software only | Traya — hair-loss diagnosis and treatment (India); Ever/Body — medspa chain |
| new-subsector | consumer-digital-health | dental-aligners-oral-health | Dental, aligners & oral care | Definite — Crunchbase Dental, YC tag Dental, NAICS 6212; dental appears here only as a line inside clinic software | Align Technology — clear aligners; Overjet — dental AI for X-ray analysis |
| new-subsector | consumer-digital-health | disability-services-assistive-tech | Disability services & assistive tech | Definite — Crunchbase Assistive Technology, NAICS 6243 vocational rehabilitation; Australia's NDIS alone is A$40B+ | Hireup — NDIS support-worker marketplace; Be My Eyes — accessibility app for blind and low-vision users |
| new-subsector | consumer-digital-health | care-navigation-employer-health | Care navigation & employer health | Probable — CB Insights Digital Health 150 (care navigation); adjacent to GICS Managed Health Care | Transcarent — employer health navigation (acquired Accolade, 2025); Included Health — navigation plus virtual care |
| new-subsector | healthcare-delivery | medical-imaging-ai-clinical-decision-support | Medical imaging AI & CDS | Definite — CB Insights Healthcare AI, Crunchbase Health Diagnostics; imaging chains are covered, the algorithms are not | Qure.ai — chest X-ray and CT AI; Aidoc — radiology triage AI |
| new-subsector | healthcare-delivery | ambient-scribes-clinical-documentation | Ambient scribes & documentation | Probable — CB Insights AI in Healthcare; `mental-health-wellness` has a documentation row, general medicine does not | Abridge — ambient clinical notes; Ambience Healthcare — AI documentation and coding |
| new-subsector | healthcare-delivery | health-data-interoperability-apis | Health data interoperability | Definite — YC Healthcare IT, GICS Health Care Technology, CB Insights | Redox — healthcare data integration; Zus Health — shared patient-data platform |
| new-subsector | healthcare-delivery | ambulance-ems-medical-transport | Ambulance & EMS | Definite — NAICS 621910 Ambulance Services, Crunchbase Emergency Medicine | StanPlus — Red Ambulances network (India); Ziqitza Healthcare — 108/102 ambulance operator |
| new-subsector | healthcare-delivery | pbm-drug-pricing-benefits | PBM & drug pricing | Probable — CB Insights pharmacy/PBM, GICS Health Care Services (PBMs) | Judi Health (formerly Capital Rx) — PBM platform; Mark Cuban Cost Plus Drugs — transparent drug pricing |
| new-subsector | life-sciences-biotech | synthetic-biology-biomanufacturing | Synthetic biology & biomanufacturing | Definite — YC "Industrial Bio" industry and Synthetic Biology tag, CB Insights Synthetic Biology map, Crunchbase Biotechnology | Ginkgo Bioworks — cell-programming platform; Solugen — bio-based chemicals |
| new-subsector | life-sciences-biotech | neurotech-brain-computer-interfaces | Neurotech & BCI | Definite — YC Neurotechnology industry, CB Insights Neurotech, Crunchbase Neuroscience | Synchron — endovascular brain-computer interface; Precision Neuroscience — thin-film cortical interface |
| new-subsector | energy-utilities | energy-retail-supply | Energy retail & supply | Definite — NAICS 221122, GICS Electric Utilities, CB Insights energy maps; `utility-billing-customer-systems` covers only the software | Octopus Energy — retail supplier and Kraken platform; Arcadia — community solar and utility data |
| new-subsector | energy-utilities | gas-utilities-lpg-cooking-fuel | Gas utilities, LPG & cooking fuel | Definite — GICS Gas Utilities, NAICS 2212; 3 billion people cook on LPG or biomass | PayGo Energy — smart-meter pay-as-you-go LPG; KOKO Networks — bioethanol cooking-fuel network |
| new-subsector | energy-utilities | fuel-retail-distribution | Fuel retail & distribution | Definite — GICS Oil & Gas Refining & Marketing, NAICS 457 Gasoline Stations and Fuel Dealers | Booster — mobile fuel delivery to fleets; Repos Energy — doorstep diesel delivery (India) |
| new-subsector | energy-utilities | coal-uranium-nuclear-fuel | Coal, uranium & nuclear fuel | Definite — GICS Coal & Consumable Fuels, NAICS 2121, Crunchbase Fossil Fuels; `nuclear-fusion-geothermal` covers reactors, not fuel | Coal India — largest coal miner; General Matter — HALEU uranium enrichment ($900M DOE award) |
| new-subsector | energy-utilities | hydropower-marine-energy | Hydropower & marine energy | Definite — Crunchbase Hydroelectric, GICS Renewable Electricity, NAICS 221111; hydro is 15% of global electricity and absent | Natel Energy — fish-safe hydro turbines; Orbital Marine Power — tidal turbines |
| new-subsector | energy-utilities | off-grid-solar-energy-access | Off-grid solar & energy access | Definite — Crunchbase Solar, CB Insights India Tech; pay-as-you-go solar serves 500M+ people; `rooftop-distributed-solar` is grid-tied installers | Sun King — PAYG solar home systems; d.light — off-grid solar products |
| new-subsector | climate-sustainability | environmental-monitoring-air-quality | Environmental monitoring & air quality | Definite — NAICS 924/541380, Crunchbase Environmental Engineering and Pollution Control, CB Insights climate maps | Aclima — hyperlocal air-quality mapping; Clarity Movement — air-quality sensor networks |
| new-subsector | climate-sustainability | weather-intelligence-forecasting | Weather intelligence & forecasting | Definite — CB Insights climate and insurtech maps, Crunchbase Weather; `climate-risk-insurance-analytics` is insurer-facing only | Tomorrow.io — weather satellites and forecasting; WindBorne Systems — balloon-based weather data |
| new-subsector | climate-sustainability | wildfire-climate-adaptation | Wildfire & climate adaptation | Probable — CB Insights climate adaptation, NAICS 924; `emergency-response-disaster-management` mentions detection only | Pano AI — wildfire detection cameras; BurnBot — robotic prescribed burns |
| new-subsector | food-beverage-restaurants | meat-poultry-seafood-processing | Meat & poultry processing | Definite — NAICS 3116, GICS Packaged Foods & Meats, Crunchbase Food Processing | Licious — D2C fresh meat (India); ButcherBox — meat subscription |
| new-subsector | food-beverage-restaurants | meal-kits-prepared-meals | Meal kits & prepared meals | Definite — Crunchbase Cooking/Recipes, CB Insights Food Replacement and Subscription E-Commerce maps | HelloFresh — meal kits; CookUnity — chef-prepared meal subscription |
| new-subsector | food-beverage-restaurants | food-waste-shelf-life-tech | Food waste & shelf-life tech | Definite — CB Insights food-tech maps, Crunchbase Food Processing; `circular-economy-waste-recycling` is generic waste | Too Good To Go — surplus-food marketplace; Apeel — produce shelf-life coating |
| new-subsector | food-beverage-restaurants | food-ingredients-flavours | Food ingredients & flavours | Probable — NAICS 3119, GICS Packaged Foods, Crunchbase Food Processing; ingredient houses are a $150B B2B market | Givaudan — flavours and fragrances; Shiru — AI-discovered food ingredients |
| new-subsector | food-beverage-restaurants | catering-event-food-marketplaces | Catering & event food | Definite — NAICS 722320 Caterers, Crunchbase Catering | ezCater — corporate catering marketplace; HUNGRY — chef-made catering platform |
| new-subsector | consumer-brands-dtc | household-cleaning-products | Household & cleaning products | Definite — GICS Household Products, NAICS 3256, CB Insights Drug Store/CPG map | Blueland — refillable cleaning products; Grove Collaborative — sustainable household goods |
| new-subsector | consumer-brands-dtc | tobacco-nicotine-vaping | Tobacco, nicotine & vaping | Definite — GICS Tobacco, NAICS 3122, Crunchbase Tobacco, CB Insights Vice Tech | Juul Labs — vaping; Lucy Goods — nicotine gum and pouches (YC-backed) |
| new-subsector | consumer-brands-dtc | cannabis-cbd | Cannabis & CBD | Definite — YC tag Cannabis, Crunchbase Cannabis (three groups), CB Insights Cannabis map; ~$30B legal US market | Dutchie — dispensary e-commerce and POS; LeafLink — cannabis wholesale marketplace |
| new-subsector | consumer-brands-dtc | toys-games-hobby-products | Toys, games & hobby products | Definite — GICS Leisure Products, NAICS 33993, Crunchbase Toys; toys appear only as a word inside `baby-kids-pet` | Lovevery — developmental play kits; tonies — screen-free audio players for kids |
| new-subsector | consumer-brands-dtc | crafts-hobbies-handmade | Crafts, hobbies & handmade | Probable — Crunchbase Handmade/DIY, NAICS 4591 hobby retail | Cricut — cutting machines for crafters; Etsy — handmade marketplace |
| new-subsector | consumer-brands-dtc | flowers-gifting | Flowers & gifting | Definite — NAICS 4593 Florists, Crunchbase Flowers/Gift | Bloom & Wild — letterbox flowers; Floward — flowers and gifts (MENA) |
| new-subsector | consumer-brands-dtc | boats-rvs-powersports | Boats, RVs & powersports | Definite — GICS Leisure Products, NAICS 3366/336214, Crunchbase Recreational Vehicles/Boating | Arc Boats — electric boats; Lightship — electric travel trailers |
| new-subsector | automotive-ev | ebikes-personal-micromobility | E-bikes & personal micromobility | Definite — YC tag Micro-Mobility, Crunchbase Electric Vehicle, CB Insights Personal Transportation; `micromobility-shared-2w` is shared fleets only | Rad Power Bikes — DTC e-bikes; Cowboy — connected e-bikes (acquired by ReBirth, 2025) |
| new-subsector | automotive-ev | roadside-assistance-towing | Roadside assistance & towing | Probable — NAICS 488410 Motor Vehicle Towing; embedded in every auto-insurance and OEM programme | Urgently — digital roadside assistance; HONK — towing dispatch network |
| new-subsector | retail-ecommerce | convenience-general-merchandise-chains | Convenience & value retail chains | Definite — GICS Broadline Retail and Consumer Staples Merchandise Retail, NAICS 455/445131 | 7-Eleven — convenience chain; Apna Mart — franchise-led omnichannel grocery chain in tier-2/3 India ($25M Series B, 2025) |
| new-subsector | retail-ecommerce | vending-unattended-retail | Vending & unattended retail | Probable — NAICS 445132, Crunchbase Vending and Concessions; mentioned only as a word inside `car-washes-laundromats-parking` | Nayax — unattended payments; Daalchini — smart vending (India) |
| new-subsector | retail-ecommerce | auctions-liquidation | Auctions & liquidation | Probable — Crunchbase Auctions, NAICS 561990 | Copart — online vehicle auctions; B-Stock — returns liquidation marketplace |
| new-subsector | retail-ecommerce | coupons-cashback-price-comparison | Coupons, cashback & price comparison | Probable — Crunchbase Coupons/Price Comparison; `loyalty-referrals-retention` is merchant-side | Honey (PayPal) — coupon browser extension; CashKaro — cashback platform (India) |
| new-subsector | home-local-services | laundry-dry-cleaning | Laundry & dry-cleaning | Definite — NAICS 8123, Crunchbase Laundry and Dry-cleaning; a word inside `cleaning-recurring-home-care` today | Rinse — laundry and dry-cleaning pickup; UClean — laundromat franchise (India) |
| new-subsector | home-local-services | gardening-plants-nurseries | Gardening, plants & nurseries | Definite — NAICS 444/1114, Crunchbase Home and Garden | The Sill — plants DTC; Ugaoo — plants and gardening (India) |
| new-subsector | real-estate-proptech | facilities-commercial-cleaning-services | Facilities & commercial cleaning services | Definite — GICS Environmental & Facilities Services, NAICS 5617, Crunchbase Janitorial Service/Facility Management; $400B+ global services market | ABM Industries — janitorial and facilities services; Facilio — facilities O&M software |
| new-subsector | real-estate-proptech | real-estate-investment-management-reits | RE investment management & REITs | Definite — GICS Equity REITs and Real Estate Operating Companies, Crunchbase Real Estate Investment; `fractional-investing-ibuying` is retail tickets only | Juniper Square — investment management for RE funds; Agora — real-estate investment management platform |
| new-subsector | hardware-iot | ar-vr-spatial-computing | AR/VR & spatial computing | Definite — YC "Virtual and Augmented Reality" industry, CB Insights AR/VR and Metaverse maps, Crunchbase Augmented/Virtual Reality | XREAL — AR glasses; Varjo — enterprise XR headsets |
| new-subsector | hardware-iot | ai-wearable-companion-devices | AI wearables & ambient devices | Probable — CB Insights consumer AI hardware; YC W24-W25 cohorts | Plaud — AI voice recorder; Limitless — AI pendant and memory assistant |
| new-subsector | hardware-iot | pcs-servers-storage-hardware | PCs, servers & storage hardware | Definite — GICS Technology Hardware, Storage & Peripherals, NAICS 3341, Crunchbase Computer/Data Storage | Supermicro — AI servers; Oxide Computer — rack-scale cloud computers |
| new-subsector | robotics-automation | consumer-home-robots | Consumer & home robots | Definite — CB Insights Consumer Robots map, Crunchbase Robotics; robot vacuums alone are a $5B+ category | Roborock — robot vacuums; Matic — autonomous home-cleaning robot |
| new-subsector | devtools-infra | data-centres-colocation-cooling | Data centres & cooling | Definite — NAICS 518210, GICS Specialized REITs (data centre), CB Insights Data Center maps; `gpu-cloud-compute` is the renter and `industrial-logistics-real-estate` the shell | Crusoe — AI data-centre developer; LiquidStack — liquid cooling |
| new-subsector | devtools-infra | website-builders-web-hosting | Website builders & hosting | Definite — NAICS 518, Crunchbase Web Hosting/Web Design/Domain Registrar, GICS Internet Services & Infrastructure | Webflow — visual website builder; Hostinger — web hosting |
| new-subsector | devtools-infra | cms-digital-experience-platforms | CMS & digital experience | Probable — Crunchbase CMS, GICS Application Software | Contentful — headless CMS; Sanity — content platform |
| new-subsector | devtools-infra | cdn-edge-dns-infrastructure | CDN, edge & DNS | Definite — Crunchbase CDN/DNS, GICS Internet Services & Infrastructure | Cloudflare — CDN, DNS and edge; Bunny.net — CDN and edge storage |
| new-subsector | devtools-infra | video-infrastructure-apis | Video infrastructure & APIs | Probable — YC tag Video, Crunchbase Video Streaming; `voice-multimodal-infra` is AI-oriented | Mux — video API; 100ms — live video SDK |
| new-subsector | devtools-infra | email-infrastructure-clients | Email infrastructure & clients | Probable — Crunchbase Email; `cpaas-messaging-voice-apis` lists SMS, WhatsApp and voice only | Resend — email API for developers; Superhuman — email client |
| new-subsector | semiconductors-electronics | quantum-computing-hardware-software | Quantum computing | Definite — YC tag Quantum Computing, Crunchbase Quantum Computing, CB Insights Quantum map; $2B+ annual venture funding | IonQ — trapped-ion quantum computers; PsiQuantum — photonic quantum computing |
| new-subsector | consumer-social-communities | consumer-ai-assistants-search-browsers | Consumer AI, search & browsers | Definite — GICS Interactive Media & Services, NAICS 519 Web Search Portals, Crunchbase Search Engine/Web Browsers, YC tag AI Assistant | Perplexity — AI answer engine; Character.AI — AI companions |
| new-subsector | media-entertainment-creators | generative-media-tools | Generative image, video & 3D | Definite — YC tag Generative AI, CB Insights Generative AI map; existing row is dubbing and localization | Runway — generative video; Midjourney — image generation |
| new-subsector | enterprise-saas-productivity | document-ai-intelligent-processing | Document AI & IDP | Probable — YC tag Documents, CB Insights IDP | Rossum — document processing AI; Reducto — document parsing for LLM pipelines |
| new-subsector | enterprise-saas-productivity | design-creative-software | Design & creative software | Definite — Crunchbase Design group (Graphic, UX, Product Design), YC tag Design Tools and "Engineering, Product and Design" industry | Figma — collaborative design; Canva — visual design platform |
| new-subsector | enterprise-saas-productivity | translation-localization | Translation & localization | Definite — Crunchbase Translation Service, NAICS 541930; `ai-generated-media-synthetic` covers media dubbing only | DeepL — machine translation; Smartling — localization platform |
| new-subsector | enterprise-saas-productivity | market-research-consumer-insights | Market research & insights | Definite — Crunchbase Market Research/Consumer Research/Usability Testing, NAICS 541910, GICS Research & Consulting; $80B+ industry | Zappi — automated consumer research; Prolific — research participant platform |
| new-subsector | enterprise-saas-productivity | fpa-financial-planning-analysis | FP&A & planning | Probable — CB Insights office-of-the-CFO maps, GICS Application Software | Pigment — business planning; Cube — FP&A on spreadsheets |
| new-subsector | enterprise-saas-productivity | workplace-office-management | Workplace & office management | Definite — YC "Office Management" industry, Crunchbase Coworking/Facility Management | Envoy — visitor and workplace management; Robin — desk and room booking |
| new-subsector | fintech-payments | personal-finance-budgeting | Personal finance & budgeting | Definite — Crunchbase Personal Finance, CB Insights Millennial Personal Finance map | Monarch Money — personal finance app; YNAB — budgeting |
| new-subsector | fintech-payments | crowdfunding-rewards-equity | Rewards & equity crowdfunding | Definite — Crunchbase Crowdfunding/Funding Platform, NAICS 523; `online-giving-crowdfunding` is donations only | Kickstarter — rewards crowdfunding; Wefunder — equity crowdfunding |
| new-subsector | fintech-payments | gift-cards-stored-value-rewards | Gift cards & stored value | Definite — Crunchbase Gift Card, NAICS 522320 | Runa — digital gift-card infrastructure; Tremendous — payouts and rewards |
| new-subsector | fintech-payments | equipment-finance-leasing | Equipment finance & leasing | Definite — GICS Specialized Finance, NAICS 532, Crunchbase Leasing | Clicklease — small-ticket equipment leasing; Vartana — B2B point-of-sale financing |
| new-subsector | fintech-payments | trade-export-finance | Trade & export finance | Definite — GICS Specialized Finance, CB Insights fintech maps; a $1.7T financing gap | Drip Capital — export invoice financing; Vayana — supply-chain finance network (India) |
| new-subsector | fintech-payments | billing-subscription-revenue-infra | Billing & subscription infra | Probable — YC tag Subscriptions, Crunchbase Billing | Chargebee — subscription billing; Metronome — usage-based billing |
| new-subsector | legal-compliance | litigation-finance | Litigation finance | Definite — GICS Specialized Finance, CB Insights Legal Tech map | Burford Capital — litigation funder; Legalist — litigation finance |
| new-subsector | wealth-capital-markets | venture-capital-accelerators-startup-tooling | VC, accelerators & startup tooling | Definite — Crunchbase Venture Capital/Angel Investment/Incubators, NAICS 523910 | AngelList — venture infrastructure; Carta — cap-table and fund administration |
| new-subsector | wealth-capital-markets | business-brokerage-ma-marketplaces | Business brokerage & M&A marketplaces | Probable — GICS Investment Banking & Brokerage, NAICS 523 | Acquire.com — startup acquisition marketplace; Flippa — online business marketplace |
| new-subsector | media-entertainment-creators | book-publishing-ebooks-web-fiction | Book publishing & web fiction | Definite — NAICS 513130, Crunchbase EBooks/Publishing/Creative Writing, GICS Publishing | Inkitt — data-driven fiction publisher; Pratilipi — Indian-language storytelling platform |
| new-subsector | media-entertainment-creators | comics-animation-webtoons | Comics, webtoons & animation IP | Definite — Crunchbase Comics/Animation, NAICS 513/512 | Webtoon Entertainment — webtoon platform; Dashtoon — AI-assisted comics (India) |
| new-subsector | media-entertainment-creators | animation-vfx-post-production | Animation, VFX & post-production | Definite — NAICS 512191, Crunchbase Animation/Motion Capture and Video group | DNEG — VFX and animation studio; Wonder Dynamics — AI VFX tools (Autodesk) |
| new-subsector | media-entertainment-creators | art-market-collectibles | Art market & collectibles | Definite — Crunchbase Art/Collectibles, NAICS 459920 | Masterworks — fractional art investing; Artsy — art marketplace |
| new-subsector | media-entertainment-creators | out-of-home-dooh-digital-signage | OOH & digital signage | Definite — Crunchbase Outdoor Advertising, GICS Advertising, NAICS 541850 | Vistar Media — programmatic DOOH (acquired by T-Mobile, 2025); ScreenCloud — digital signage software |
| new-subsector | media-entertainment-creators | photography-stock-media | Photography & stock media | Definite — Crunchbase Photography/Photo Sharing, NAICS 541920 | Snappr — on-demand photographers; Pixieset — photographer client galleries |
| new-subsector | education-edtech | private-school-chains-microschools | Private schools & microschools | Definite — NAICS 6111, Crunchbase Charter Schools/Primary Education; edtech rows are software and tutoring, not school operators | Guidepost Montessori — Montessori school network; Prenda — microschool network |
| new-subsector | education-edtech | personal-development-self-improvement | Personal development | Probable — Crunchbase Personal Development, NAICS 611699 | Mindvalley — personal-growth courses; MasterClass — celebrity-taught classes |
| new-subsector | govtech-civic | urban-planning-zoning-land-use | Urban planning & zoning | Definite — NAICS 925 Housing and Urban Planning, Crunchbase Smart Cities, CB Insights Smart Cities | UrbanFootprint — urban planning analytics; Symbium — zoning and permitting rules engine |
| new-subsector | aerospace-space | space-stations-lunar-human-spaceflight | Space stations, lunar & human spaceflight | Definite — Crunchbase Space Travel, CB Insights Space Tech map; `in-space-services-propulsion` is propulsion, servicing and debris | Vast — commercial space station; Intuitive Machines — lunar landers |
| new-subsector | cybersecurity | consumer-security-vpn-identity-protection | Consumer security & VPN | Definite — Crunchbase Cyber Security/Privacy (consumer), CB Insights; the sector is entirely enterprise today | Nord Security — VPN and password manager; Aura — identity-theft protection |
| new-subsector | telecom-connectivity | ucaas-business-phone-systems | UCaaS & business phone | Definite — Crunchbase Unified Communications/VoIP, GICS Application Software | Dialpad — AI business communications; Aircall — cloud phone system |
| new-subsector | manufacturing-industrial | engineering-simulation-digital-twins | Engineering simulation & digital twins | Definite — Crunchbase Simulation, CB Insights Digital Twins map; `plm-cad-engineering` mentions simulation in passing | Luminary Cloud — cloud physics simulation; PhysicsX — AI engineering simulation |
| new-subsector | manufacturing-industrial | testing-inspection-certification | Testing, inspection & certification | Definite — NAICS 541380, Crunchbase Quality Assurance, GICS Research & Consulting; a $250B TIC industry | QIMA — supply-chain quality control and audits; Inspectorio — supply-chain quality platform |
| new-subsector | professional-services | franchising-franchise-management | Franchising & franchise management | Probable — NAICS 533110 Lessors of Nonfinancial Intangible Assets (franchisors), Crunchbase Franchise | FranConnect — franchise management software; Delightree — franchise operations app |

Row count: **5 new sectors, 116 new sub-sectors (121 rows)**. Of the sub-sector rows, 91 are marked Definite (two or more classifications) and 25 Probable.

Noted but not proposed (single-classification and small for founders): office supplies, tyres and rubber, radio broadcasting, glass and ceramics as a separate row, self-storage as a separate row, chauffeur services, trade associations, alumni networks, consumer job-search tools, diversity-and-inclusion tools.

---

## 3. Mislabelled or misplaced sub-sectors

Ordered by how much the classifications disagree with the current placement.

1. **`ev-oems-two-three-wheelers` — "EV makers: 2W, 3W & cars"** (automotive-ev). GICS has Automobile Manufacturers and Motorcycle Manufacturers with no powertrain qualifier; NAICS 3361 likewise. Relabel to "Vehicle OEMs: 2W, 3W & cars" so ICE and hybrid makers have a home.
2. **`death-funeral-grief`** sits under spirituality-faith. NAICS 8122 Death Care Services and Crunchbase Funerals (Community & Lifestyle / Health Care) treat it as a secular personal service; it is also duplicated by `hospice-end-of-life-death-care` (elder care) and `pet-end-of-life-aftercare` (pets). Move to home-local-services or elder-care-aging and leave rituals in spirituality.
3. **`prediction-markets`** sits under crypto-web3. Kalshi and the CFTC-regulated venues are GICS Financial Exchanges & Data; Polymarket is the crypto case. Move to wealth-capital-markets (or split) so non-crypto prediction markets are findable.
4. **`kyc-aml-financial-crime`** sits under legal-compliance. Every classification (GICS, Crunchbase Fraud Detection, CB Insights Regtech) puts it under financial services; it also collides with `fraud-risk-identity` (fintech), `compliance-analytics-tax` (crypto) and `fraud-bot-abuse-prevention` (cyber). Keep one canonical row under fintech-payments.
5. **`climate-sustainability` as a sector** duplicates energy-utilities and materials nearly row for row: `rooftop-distributed-solar` (identical id in both sectors), carbon accounting (`carbon-accounting-esg-reporting` vs `carbon-markets-climate-accounting`), clean fuels (`clean-fuels-biofuels-saf` vs `hydrogen-biofuels-clean-fuels`), storage (`grid-storage-flexibility` vs `energy-storage-bess` + `demand-flexibility-vpp`), water (`water-tech` vs `water-wastewater-utilities` vs `water-treatment-monitoring`), waste (`circular-economy-waste-recycling` vs `waste-management-recycling`), building efficiency (`building-efficiency-heat-pumps` vs `energy-efficiency-buildings-industrial`), EV charging (`ev-charging-fleet-electrification` vs `charging-infrastructure`). GICS and NAICS have no climate sector; CB Insights treats climate as a cross-cutting theme. Either make climate a tag or keep only the rows with no other home (carbon removal, nature-based solutions, climate risk, project finance and permitting, industrial decarbonization) plus the three additions above.
6. **`autonomous-vehicles`** (robotics-automation) duplicates `autonomous-vehicles-robotaxi` (mobility-transport) and `adas-autonomy-components` (automotive-ev); **`drones-aerial-robotics`** (robotics) duplicates `drones-uas` (aerospace) and `drones-counter-uas` (defense). Crunchbase and CB Insights carve these by application (Auto Tech, Drones, Defense), so keep the application rows and drop the robotics copies.
7. **`gaming-social-virtual-worlds`** (consumer-social) and **`ugc-platforms-creator-economies`** (gaming) both describe Roblox/Fortnite; meanwhile the "virtual" word is carrying AR/VR, which YC and CB Insights treat as its own hardware-and-software category. Merge the two and add the AR/VR row proposed above.
8. **`field-service-management`** (customer-support-cx), **`field-service-management-software`** (home-local-services) and the FSM half of **`mep-trades-building-services`** (construction) are one GICS Application Software category sold to NAICS 238 trades. Keep one under smb-vertical-saas.
9. **`live-events-ticketing-experiences`** (media), **`live-music-touring-ticketing`** (music) and **`venues-events-ticketing`** (sports) restate the whole events-ticketing sector; NAICS 7113 promoters and 7139 venues appear four times.
10. **`legal-services-legaltech`**, **`recruiting-hr-consulting-staffing`**, **`compliance-corporate-secretarial`** and **`engineering-architecture-services`** (professional-services) are copies of `legal-compliance` (sector), `staffing-agencies-rpo`, `entity-management-corporate-secretarial` and `design-bim-architecture-engineering`. NAICS 5411/5413/5613 each appear once; the taxonomy has them twice.
11. **`baby-kids-pet`** (consumer-brands-dtc) fuses three Crunchbase industries (Baby, Children, Pet) and duplicates the whole pets sector and `baby-products-dtc-retail`. Split into toys (proposed) and drop "pet".
12. **`home-health-post-acute` — "Home health, elder care & post-acute"** (healthcare-delivery) claims the whole elder-care-aging sector in its label (which also has `home-care-agencies`, `hospice-end-of-life-death-care`). Relabel to "Home health & post-acute".
13. **`car-washes-laundromats-parking`** (smb-vertical-saas) fuses NAICS 8111 (car wash), 8123 (laundry), 8129 (parking) and 445132 (vending), which no classification groups together. Split laundry (proposed) and vending (proposed); keep car washes and parking.
14. **`dental-medical-practices`** (smb-vertical-saas) includes veterinarians, which the pets sector already covers under `veterinary-practice-software`; NAICS 5412 and Crunchbase Veterinary sit apart from dental.
15. **`payroll-earned-wage-access`** (fintech), **`earned-wage-access-financial-wellness`** (HR) and **`payroll-global-eor-contractors`** (HR) are one GICS Human Resource & Employment Services / NAICS 541214 category listed three times.
16. **`immigration-visa-services`** (legal), **`immigration-legal-hr-compliance`** (HR), **`visas-documentation-travel-compliance`** (travel) and **`international-mobility-migration-skilling`** (skilling) split one NAICS 541199 / Crunchbase Legal category four ways by buyer; fine for matching but the labels should say which buyer.
17. **`resale-recommerce`** (retail), **`resale-recommerce-c2c`** (marketplaces), **`resale-rental-circular-fashion`** (fashion), **`used-cars-marketplaces`** (automotive) and **`used-vehicle-marketplaces`** (marketplaces): NAICS 459510 used merchandise and 441120 used cars each appear twice.
18. **`short-term-rentals-hospitality`** (real estate) and **`short-term-rentals-vacation-homes`** (travel) are the same NAICS 721199 row; **`meditation-mindfulness-secular-spirituality`** (spirituality) and **`meditation-mindfulness-consumer-apps`** (mental health) are the same consumer app category; **`podcasts-spoken-audio`** (music) and **`audio-social-podcasts`** (social) the same NAICS 516210 row.
19. **Creator economy appears six times**: `creator-monetization-tools` (social), `creator-monetization-platforms` (media), `creator-affiliate-commerce` (fashion), `creator-influencer-affiliate` (sales), `influencer-marketing-brand-deals` (media), `social-commerce-influencer-marketing` (social). Crunchbase has two industries (Content Creators, Affiliate Marketing); CB Insights one map.
20. **Stale ids**: `space-software-simulation-training` is labelled "Flight software, simulation & training" and covers aviation; `identity-dm-safety-new-networks` is labelled "Open-protocol social networks"; `auto-finance-insurance-recycling` no longer includes recycling (now `battery-recycling-second-life`). Ids should be regenerated from labels before more sub-sectors are added.
21. **`real-money-gaming-compliance`** (gaming) and **`fan-engagement-fantasy-betting`** (sports) both hold sportsbooks and fantasy; GICS puts all wagering under Casinos & Gaming. With the proposed `casinos-lotteries-igaming` row, consolidate wagering in one place.
22. **`geospatial-location-analytics`** (data), **`mapping-location-data`** (mobility), **`gis-open-data-records`** (govtech) and **`earth-observation-analytics`** (aerospace) are Crunchbase's single Navigation and Mapping group spread over four sectors; acceptable for matching, but the labels should distinguish maps-as-infrastructure from analytics.

---

## Summary for the founders

- Coverage matrix rows (partial or not covered): GICS 49, NAICS 44, YC 28, Crunchbase 30 group-level rows (covering ~90 industries), CB Insights 22.
- Proposal rows: 121 (5 new sectors, 116 sub-sectors; 91 Definite, 25 Probable).
- Mislabel/misplacement items: 22.

Five biggest gaps:
1. **The physical capital-goods economy** (electrical equipment, industrial machinery, construction and mining OEMs, rail, ships, paper, packaging, print): a third of GICS Industrials and Materials and half of NAICS 31-33 have no OEM home; only their software and distribution do.
2. **Leisure and recreation as an industry** (theme parks, casinos and lotteries, resorts and timeshare, cruise, museums, nightlife, golf and ski): NAICS 71 is 0/3 covered and GICS Consumer Services is mostly missing.
3. **Consumer condition-specific health** (women's, weight and metabolic, chronic, longevity, dental, aesthetics, Ayurveda, disability): YC's largest healthcare bucket and CB Insights' Digital Health 150 categories with only mental health represented.
4. **Frontier compute and interfaces** (AR/VR, quantum, neurotech, consumer AI and search, generative media, data centres): categories YC, Crunchbase and CB Insights all name, absent here.
5. **Everyday categories every classification has and this taxonomy skips**: cannabis, tobacco and nicotine, household products, toys, personal finance, design tools, translation, market research, website hosting, energy retail, hydropower, fuel retail.

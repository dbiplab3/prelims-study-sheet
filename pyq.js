/* What UPSC asked: a topic and a short theme for every question in the ten Prelims Paper 1 booklets linked in PYQ.
   The themes are our own words, not UPSC's text. Line 1 of a year is question 1, in the order of that booklet, so never add, remove or reorder lines.
   Each line is a topic id, a space and the theme. "other" is for sport, awards and films, which have no topic page. Used by build.js and app.js. */
const PDF='https://www.upsc.gov.in/uploads/2026/';
/* Past papers on UPSC's site: [year, Paper 1, Paper 2] */
const PYQ=[[2026,'07/QP_CSP_2026_GENERAL_STUDIES_PAPER-I_25052026.pdf','07/QP_CSP_2026_GENERAL_STUDIES_PAPER-II_25052026.pdf'],[2025,'07/QP-CSP-25-GENERAL-STUDIES-PAPER-I-26052025.pdf','07/QP-CSP-25-GENERAL-STUDIES-PAPER-II-26052025-1.pdf'],[2024,'07/general-studies-paper-i-4-1.pdf','07/general-studies-paper-ii-4-1.pdf'],[2023,'07/general-studies-paper-i-6-1.pdf','07/general-studies-paper-ii-6-1.pdf'],[2022,'07/general-studies-paper-i-7-1.pdf','07/general-studies-paper-ii-7-1.pdf'],[2021,'07/general-studies-paper-i-9-1.pdf','07/general-studies-paper-ii-9-1.pdf'],[2020,'07/general-studies-paper-i-11.pdf','07/general-studies-paper-ii-11.pdf'],[2019,'07/general-studies-paper-i-13.pdf','07/general-studies-paper-ii-13.pdf'],[2018,'09/QP-CSP-18-GS-I-C.pdf','09/QP-CSP-18-GS-II-C.pdf'],[2016,'07/general-studies-paper-i-19.pdf','07/general-studies-paper-ii-19.pdf']].map(([y,a,b])=>[y,PDF+a,PDF+b]);
const PYQS={
2026:`culture Carnatic raga that matches Bilawal
modern Hilton-Young Commission and the rupee rate
ancient Coins in Pali texts and in the ground
culture Temples with a Nagara spire
ancient Forms of life in Jainism
culture Hallisalasya painting at Bagh
ancient Place-value system in India
ancient Finds at Harappan towns
modern Eka Movement and Bardoli Satyagraha
ancient Farming in the Rigvedic period
physical How northern rivers changed course
ancient Meaning of the empty seat in Buddhist art
ancient Old and new names of rivers
culture Amaravati Stupa
ancient Kings and dynasties of early Tamilakam
modern Why the Forward Bloc was formed
colonial British policy in Awadh after 1856
modern 1919 reforms and community politics
culture Mallikarjun Mansur’s gharana
ancient Oldest text with the term kshetra-patni
envlaw India’s climate strategy and reports
species Western hoolock gibbon
ecosystem Mangroves and climate protection
maps Vizhinja port
physical River known from its drainage pattern
maps States and their borders
species Amur falcons at Doyang
agri Rainfed Area Development
trade Oeko-Tex certificate for Eri silk
maps Countries whose ships use the Strait of Hormuz
physical Where Tungurahua volcano is
biodiversity Madhav National Park
physical Climate of the Andaman and Nicobar Islands
physical Features of the Peninsular Block
trade Sagarmala programme
species Foxtail orchid
culture Moidams of the Ahoms
agencies FAO at the 2025 UN Ocean Conference
maps Lake Turkana
envlaw India’s first Plan Vivo REDD+ project
biology Genetic medicine
digital Large language models
materials Stealth technology
materials Aircraft black boxes
climate Green hydrogen
space Private firms in India’s space programme
materials Drone swarms
biology GenomeIndia project
digital National Quantum Mission
resources Deep Ocean Mission
judgement Case: a vaccine supplier cutting corners
judgement Case: a waste site near a tribal hamlet
judgement Case: awarding a city contract
rights Meaning of law in Article 13
making Name and text of the Constitution
rights Rights of persons with disabilities
federal Provisions for Scheduled Castes and Tribes
parliament Starred and unstarred questions
parliament Committee on the welfare of SCs and STs
materials Mission Sudarshan Chakra
maps Bridges to neighbouring countries
judgement Zero FIR under the BNSS
judgement Agencies and their ministries
agencies Conventions India has not ratified
digital AI Impact Summit, New Delhi
world India-ASEAN connectivity projects
world Projects India supports abroad
materials Defence equipment made in India
world Colombo Process and Abu Dhabi Dialogue
agencies UN agencies that won the Nobel Prize twice
agencies UN peacekeeping missions and their dates
world BIMSTEC centres and their locations
materials Army corps and their headquarters
federal Rashtriya Gram Swaraj Abhiyan
world Members of the European Union
security Interpol notices
envlaw NIRANTAR platform
world German Chancellor’s visit in 2026
digital DHRUV64 microprocessor
materials Standard for bomb disposal systems
other Nobel Prize 2025 winner born in the UK
other Grand Slam tennis tournaments
digital Semiconductor plants and their locations
physical Bharat Forecast System
other The film Boong
digital Features of blockchain
trade Online sales model where the seller holds no stock
money Parts of the RBI’s Financial Inclusion Index
markets Aim of ONDC
money UPI and the digital rupee
markets Tokenising real-world assets
markets Name for a bond funding green and social projects
markets M1xchange and small firm finance
trade Crowding out
resources Rare earths and critical minerals
markets Aviation insurance
markets Crowdfunding
bodies Committees and what they were set up for
money Non-banking financial companies
trade Multidimensional Poverty Index`,
2025:`markets Which are alternative investment funds
money How the RBI earns income
judgement Enforcement agencies and their ministries
markets BRSR reporting by listed companies
trade Tax on farm and allied income
resources Critical minerals and the Minerals Security Partnership
markets Bondholders and stockholders: who bears more risk
markets Equity options boom and SEBI
climate Circular economy
trade Capital receipts
colonial Raja Ram Mohan Roy’s ideas
modern Non-Cooperation programme
medieval Araghatta, the irrigation device
ancient Pallava king with the title Gunabhara
ancient Gupta ruler when Fa-hien visited
medieval Ruler who attacked Srivijaya
ancient Mahajanapadas and their rivers
culture Where the first Gandharva Mahavidyalaya opened
ancient Ashoka’s district officers
modern Aims and stages of Non-Cooperation
world Which countries belong to NATO
maps Countries the Andes pass through
maps Water bodies on the equator
agri Turmeric
physical Evidence for continental drift
physical Where the air holds most dust
physical How January isotherms bend
physical Chalk and clay: permeability
physical How the atmosphere warms the Earth
agri Rashtriya Gokul Mission
climate Cement and carbon emissions
climate COP28 declaration on climate and health
physical Shifts in the Earth’s rotation and axis
envlaw Article 6 of the Paris Agreement
agencies Who launched the Nature Solutions Finance Hub
climate Direct air capture
species Peacock tarantula
climate India’s carbon dioxide emissions
species Plants and their types
ecosystem Where the Earth’s oxygen comes from
materials Vehicles counted as having alternative powertrains
materials Unmanned aerial vehicles
materials Materials in electric vehicle batteries
climate Everyday items that contain plastic
materials What coal gasification can produce
materials CL-20, HMX and LLM-105
digital Majorana 1 chip and deep learning
biology Monoclonal antibodies
biology What viruses can do
materials Activated carbon
executive What an ordinance can do
federal States: capitals, parks and how they were formed
bodies Bodies the Constitution provides for
executive Discretion of the Governor and the President
duties Provisions and the part of the Constitution they are in
federal Effects of declaring a Scheduled Area
judgement Organisations and their ministries
federal Amendments that states must ratify
executive Immunity of Governors and members
resources What the Petroleum and Natural Gas Regulatory Board regulates
trade Working out a budget figure
world International North-South Transport Corridor
agri Ethanol: Brazil and the United States
climate Wet-bulb temperature
trade Gross fiscal deficit
federal Fifteenth Finance Commission’s grants
agencies World Bank’s IBRD
markets RTGS and NEFT
markets Countries that accept UPI payments
resources PM Surya Ghar scheme
modern When Gandhi said sedition was his religion
ancient Material of the Dancing Girl
modern Who defended the Chauri Chaura accused
modern Event after which Gandhi took up Harijan uplift
agri Fruits the Portuguese brought
maps Countries with more than four time zones
physical International Date Line
colonial Founder of the Self-Respect Movement
resources Countries and their minerals
maps Regions and their countries
materials Rare earths in screens
materials National Rail Plan and Kavach
space Missions that support microgravity research
materials Military aircraft and their roles
climate Chemicals used in cloud seeding
executive President’s pardoning power
parliament Speaker: when the office is vacated
parliament Who decides on defection
resources Minor minerals: who makes the rules
envlaw Who passed the Nature Restoration Law
federal Panchayats at the intermediate level
world BIMSTEC
judgement Jury for the Gandhi Peace Prize
space GAGAN
digital AI Action Summit, Paris
agencies International Years
world BRICS and its 16th summit
bodies Lokpal
other First Kho Kho World Cup
other Chess champions`,
2024:`physical What heats the atmosphere
physical Why the troposphere is thicker at the equator
physical What volcanoes give out
physical Reading January isotherm maps
agri Largest cocoa producers
physical Order of rivers joining the Ganga after Prayagraj
physical How rain weathers rock
maps Countries on the North Sea
physical Waterfalls, regions and rivers
physical Mountain ranges and their types
maps New greenfield airports
physical Water vapour in the atmosphere
physical Climate with even rain and a small range of temperature
physical Coriolis force
physical Daylight at different latitudes on 21 June
ecosystem Region with the largest tropical peatland
climate PFAS, the forever chemicals
species Groups that include parasitoids
species Plants of the pea family
species Indian Flying Fox
species What cicadas, froghoppers and pond skaters are
climate Chewing gum and plastic
species Animals and their home countries
agencies World Toilet Organization
species Lions, cheetahs and leopards
agri What 100 Million Farmers is
resources Distributed energy resources
species Tree that one insect pollinates
species Groups that have poisonous species
species Trees that are native to India
space Radioisotope thermoelectric generators
space Giant and dwarf stars
biology Gas in the body that widens blood vessels
materials Uses of radar
materials Fifth-generation fighter aircraft
materials Uses of hydrogels
climate What a hydrogen fuel cell car gives out
resources Use of pumped-storage hydropower
climate Membrane bioreactors
money Market for Collateral Borrowing and Lending Obligations
human Meaning of total fertility rate
markets NBFCs, foreign investors and stock exchanges
markets Who can trade in bonds and government securities
markets What counts as a financial instrument
trade Economic activities and their sectors
climate Raw materials for sustainable aviation fuel
trade Fixed and working capital
digital Meaning of the metaverse
money RBI rules for foreign banks
trade Corporate social responsibility rules
markets US Treasury bonds and default
money Syndicated lending
money Digital rupee
ancient Names of the Buddha
ancient Archaeological sites and what was found
medieval Ruler who let the Portuguese build at Bhatkal
colonial Revenue collection under Cornwallis
ancient Upanishads and Puranas
agencies International Grains Council
culture Latest Indian entry on UNESCO’s intangible heritage list
making First head of the Constituent Assembly
modern Government of India Act, 1935
ancient Work by the playwright Bhasa
ancient Sanghabhuti’s commentary
culture World Heritage Sites added in 2023
federal How Parliament may amend the Constitution
human Countries with ageing or shrinking populations
parliament Money Bill procedure
materials Equal ranks in the three services
federal North Eastern Council
bodies Number of Delimitation Commissions
making Languages added by the 71st Amendment
modern Parties and their leaders
making Where topics sit in the Constitution
federal Union, state and concurrent powers
rights Article under which privacy is placed
executive Chief of Defence Staff’s duties
materials Army’s welfare operations in remote areas
maps World’s longest land border
parliament Ethics Committee of the Lok Sabha
parliament Nari Shakti Vandan Adhiniyam
materials Exercise Mitra Shakti 2023
rights Writ of prohibition
federal Who declares a Scheduled Tribe
parliament Union Budget in Parliament
world Author of The India Way
security Countries and why they were in the news
maps Sumed pipeline
maps Rain and rivers of the Red Sea
climate Largest source of sulphur dioxide
security Unrest in the Sahel
agri Apple imports and GM food law
parliament Speaker during a removal motion
parliament When bills lapse
parliament Prorogation and dissolution
envlaw EU Net-Zero Industry Act
security Venezuela: economy and migration
judgement Land records modernisation programme
biology PM Surakshit Matritva Abhiyan
judgement PM Shram Yogi Maan-dhan pension`,
2023:`physical Lakes and the rivers linked to them
maps Ports and what they are known for
species Which trees are deciduous
agri Farmland, irrigation and yields: India and China
physical Marshland formed by falling sea level
resources Metal found in ilmenite and rutile
resources Largest cobalt producer
maps Country in the Congo Basin
physical Hills and the ranges they belong to
maps Road corridors and connectivity projects
resources Uranium and coal in India’s power
species Marsupials
agencies Parent body of the Invasive Species Specialist Group
species Which animals are active at night
species Insects that perform the waggle dance
species Properties of mushrooms
species Indian squirrels
ecosystem Microbes in extreme heat, cold and acid
species Animal that makes a tool from a stick
climate Uses of hydrofluorocarbons
markets InvITs: tax and status as borrowers
money Why central banks raised rates
climate Carbon markets
money Sterilisation by the RBI
markets Which markets are capital markets
agri Small Farmer Large Field
agri Niger seeds
trade Which assets are intangible
federal Fifteenth Finance Commission’s devolution criteria
agencies UNOPS S3i sectors
rights Meaning of due process of law
federal Prisons and state powers
making Chief purpose of a constitution
rights Amendment made to overcome court rulings on rights
bodies Which bodies are constitutional
executive When a President’s election is declared void
parliament Finance Bill and Money Bill
envlaw Community Reserves
federal Scheduled Areas
rights Reservation, Article 16(4) and Article 335
ancient Where Dhanyakataka was
ancient Origin and purpose of the stupa
ancient Korkai, Poompuhar and Muchiri
ancient Vattakirutal in Sangam poems
medieval Dynasties and when they arose
ancient Ancient books and their authors
ancient Faith that sees souls in rocks and water
medieval Vijayanagara ruler who dammed the Tungabhadra
medieval Ruler who gave Diu to the Portuguese
colonial Act that created the Governor General of India
biology Janani Suraksha Yojana
biology Anaemia Mukt Bharat
materials Carbon fibres
materials Uses of accelerometers
agri Biofilters in fish farming
space Cepheids, nebulae and pulsars
space Country with its own navigation system
materials Ballistic and cruise missiles
climate Mercury pollution
climate Uses of green hydrogen
maps Countries that border Ukraine
physical Heat and the atmosphere
resources Rainforest soils
physical Land and sea temperature contrast
physical Seismic waves
resources Coal power plants in India
biology Wolbachia method
climate Ways to remove or store carbon
biology Aerial metagenomics
biology Uses of microsatellite DNA
trade MSMEs: definition and priority loans
markets Central bank digital currencies
markets Meaning of beta in finance
money Self-help groups
judgement India’s public health system
resources Groundwater use in India
federal Union’s duties to states and preventive detention
security Country hit by strife and famine
envlaw Biodiversity Management Committees
executive Who votes in a presidential election, and votes’ value
culture Colonial-era archaeologists
culture Cave shrines and their faiths
modern National Handloom Day and Swadeshi
judgement Flag Code: sizes and ratio
making Constitution Day
trade Switzerland and gold
world US-EU Trade and Technology Council
trade India’s exports and the PLI scheme
agencies EU Stability and Growth Pact
agencies Global Compact for Migration
judgement Home Guards
judgement Offences and the Acts that cover them
security Conflict regions and why they are in the news
world Israel, Arab states and the Arab Peace Initiative
other National sports awards
other 44th Chess Olympiad
security Donbas, Kachin and Tigray
security What Chad, Guinea, Mali and Sudan had in common
climate Industries green hydrogen can clean up
agencies Origin and work of the G20`,
2022:`agencies Who runs the Rapid Financing Instrument
trade NEER and REER
money RBI’s response to inflation and a falling rupee
agencies G20 Common Framework on debt
markets Inflation-indexed bonds
trade Rules for foreign-owned e-commerce firms
trade What the real sector covers
trade Indirect transfers and tax
trade Capital and revenue spending
trade Household savings and government borrowing
judiciary Contempt of court
judiciary Who counts as an advocate
federal Constitution amendment bills and the President
executive Ranks and number of ministers
parliament Powers only the Lok Sabha has
parliament Anti-defection law
bodies Attorney General and Solicitor General
rights Writs: mandamus and quo warranto
judgement Ayushman Bharat Digital Mission
parliament Deputy Speaker of the Lok Sabha
agri Crop that releases both methane and nitrous oxide
agri System of Rice Intensification
maps West African lake that dried up
physical River that cut the Gandikota canyon
physical Peaks and their Himalayan ranges
maps Where the Levant is
maps Countries that border Afghanistan
resources Monazite
physical When the longest day falls
biodiversity Wetlands and their states
digital Services built on open-source platforms
digital Web 3.0
digital Software as a Service
materials Fractional Orbital Bombardment System
digital Qubits
digital Short-range communication devices
biology Biofilms
biology Probiotics
biology How COVID-19 vaccines were made
space Effects of a major solar storm
envlaw Climate Action Tracker
envlaw The Climate Group and EP100
ecosystem Why wetlands are compared to kidneys
climate WHO air quality guidelines
species Gucchi mushroom
climate PET plastic
species Which one is not a bird
ecosystem Nitrogen-fixing plants
biodiversity Biorock technology
ecosystem Miyawaki method
modern Reserved subjects under the 1919 Act
medieval Meaning of Fanam
modern Members of the Ghadar Party
modern Cripps Mission proposals
ancient Jain texts
ancient Scholars and their traditions
medieval Mongol invasions of India
medieval Who the Kulah-Daran were
colonial Dutch, Portuguese and English settlements
ancient Slavery in the Arthashastra
trade Capital flight, borrowing costs and devaluation
maps States with tea growing
markets Credit rating agencies
money Banks Board Bureau
markets Convertible bonds
world Groupings India belongs to
world Vietnam’s economy and politics
money Who controls inflation in India
markets Non-fungible tokens
maps Reservoirs and their states
judgement Who compiles data on industrial disputes
resources Coal Controller’s Organisation
federal Effect of the Fifth Schedule on an area
judgement India Sanitation Coalition and urban affairs institute
envlaw Body set up under the Environment (Protection) Act
agencies UN Credentials Committee
security Polar Code
agencies Observers at the UN General Assembly
agri Tea Board
climate Meaning of greenwashing
physical High and low clouds and heat
security Bidibidi and other refugee settlements
world Organisation of Turkic States
resources Largest solar projects in India
security UN Convention on the Law of the Sea
security Senkaku Islands
security Countries and why they were in the news
maps Regions in the news and their countries
envlaw Wildlife protection law: ownership and protection
species Animals that farm fungi
ancient Ashoka’s rock edict sites
medieval Kings and their dynasties
ancient What Sangam literature tells us
medieval When the Yogavasistha was translated into Persian
culture Ramanuja’s teaching
culture Somnath Temple
biology What B cells and T cells do
materials Nanoparticles
biology DNA barcoding
climate Causes of acid rain`,
2021:`money RBI Governor: appointment and government directions
judgement Rights of casual workers
trade Steps a government takes in a recession
trade What raises market demand for a good
money Urban Cooperative Banks
markets What moves government bond yields
trade What counts as foreign direct investment
trade Effects of devaluation
trade Why black money worries the government
money Most inflationary way to fund a deficit
money What raises the money multiplier
money Causes of demand-pull inflation
markets Retail investors, the trading system and depositories
agencies WaterCredit
money Lender of last resort
climate R2 code for electronics recycling
climate Pollution from copper smelters
climate Furnace oil
climate Blue carbon
ecosystem What can live on a surface without soil
species Plant used in a natural mosquito repellent
ecosystem Primary producers of the oceans
species Animals that roll up for protection
envlaw New York Declaration on Forests
climate Sources of magnetite particles
species Which animal is a filter feeder
ecosystem Nutrient cycle that depends on rock weathering
ecosystem Which animals are detritivores
climate Common Carbon Metric
ecosystem Groups with symbiotic species
culture Chausath Yogini temple near Morena
ancient Ancient town known for water harvesting
colonial Early English East India Company factories
ancient Kingdoms between the Guptas and Harsha
medieval Nuniz on women in Vijayanagara
modern Madanapalle’s place in the freedom movement
ancient Ancient sites and what they are known for
medieval Invasions and voyages in the Sultanate period
culture St Francis Xavier
ancient Mitakshara and Dayabhaga
culture Bhavabhuti, Hastimalla and Kshemeshvara
modern Women’s vote in the 1919 and 1935 Acts
modern What happened on 8 August 1942
modern Author of Songs from Prison
medieval Administrative units by size
colonial Secretary of the Bethune school
modern The INA officers
colonial How Arcot, Mysore and Rohilkhand arose
culture Settings of Ajanta, Sanchi and other sites
culture International Mother Language Day and Bangla
agri Permaculture compared with chemical farming
agri Palm oil
physical Tributaries of the Indus
physical Saline lakes of Rajasthan
physical Rivers that rise in the Eastern Ghats
resources Seabed mining licences
agri Least water-efficient crop
physical Trade winds, westerlies and warm ocean edges
agri Climate-smart villages
ecosystem Biome with fast litter decay and bare soil
ecosystem What keeps trees out of the savannah
physical Where the Earth’s fresh water is
species Moringa and tamarind
resources Origin of black cotton soil
biology Recombinant vector vaccines
biology Mitochondrial diseases and replacement therapy
biology Bollgard I and II
materials What sets the temperature in a pressure cooker
biology Microbes that grow in artificial media
biology Adenoviruses and retroviruses
materials Why water dissolves so much
materials Sodium lamps and LED lamps
biology ACE2
climate Bisphenol A
climate Triclosan
space Why astronomers use light-years
parliament Indian and British parliamentary systems compared
executive Reorganising the Union Government
rights Article that protects privacy
bodies Contesting from more than one seat
human Right to the City
judiciary Judicial and police custody
judiciary Parole
envlaw Ministry for the Forest Rights Act
rights Unguided executive power and equality
federal Feature that shows India is federal
judgement Meaning of the State
judiciary Retired judges and review by High Courts
citizen Single citizenship and domicile
judgement Best safeguard of liberty
duties Concentration of wealth and the Constitution
rights Status of the right to property
making India’s constitutional status on 26 January 1950
making Meaning of constitutional government
human Halbi, Ho and Kui
rights Bharat Ratna, Padma Awards and Article 18
other Tree City of the World
other Laureus World Sports Award
other 32nd Summer Olympics
other ICC World Test Championship`,
2020:`citizen Aadhaar data: storage, sharing and when it is needed
parliament Where the Rajya Sabha equals the Lok Sabha
parliament MPLADS funds
rights Fundamental Right that covers untouchability
duties Where separating the judiciary from the executive is asked for
trade Why the Macro Economic Framework Statement is tabled
making What makes a government constitutional
making Parts of the Constitution that echo the Universal Declaration of Human Rights
judiciary Who gets free legal services
agencies International agreements and their subjects
executive Features of a parliamentary government
duties Where the welfare state ideal is declared
judiciary Basic structure and judicial review
modern What Gandhism and Marxism share
judgement Role of the bureaucracy
making Status of the Preamble
agencies IMF Gold Tranche
duties Are Directive Principles enforceable
executive Non-member ministers and convicted candidates
parliament Summoning Parliament and its sessions
medieval Terms: Aurang, Banian and Mirasidar
ancient Buddhist sects
colonial Industrial Revolution’s effect on Indian crafts
medieval Order of Pratihara, Pallava, Chola and Pala rise
medieval Meaning of hundi
modern Desher Katha by Sakharam Ganesh Deuskar
modern Terms of the Gandhi-Irwin Pact
colonial First monthly for untouchable readers
ancient Kulyavapa and dronavapa
ancient Ruler whose inscription urged respect for other sects
ancient Meaning of paramitas
colonial Rakhmabai case of 1884
colonial Why indigo farming declined
colonial Why Fort William College was founded
colonial The Ulgulan
ancient Panini, Amarasimha and Kalidasa: their periods
biology Pronuclear transfer
digital What artificial intelligence can do
digital Visible light communication
digital Blockchain
materials Carbon nanotubes
materials Uses of drones
space Space experiment with three craft in a triangle
biology Gene editing and stem cells
biology Pneumococcal conjugate vaccines
digital Public Key Infrastructure
biology Plant and animal cells compared
climate Sources of benzene
trade Guarding India from a global financial crisis
money Cash withdrawal and money supply
trade Key feature of foreign direct investment
trade India’s merchandise and services trade
trade West Texas Intermediate
trade What non-financial debt includes
security Why some reactors are under IAEA safeguards
agencies WTO’s TRIMs agreement
money What expansionary monetary policy excludes
trade Economy after the 1991 reforms
agri Who lends short-term farm credit
markets What cyber insurance covers
agri Public investment in agriculture
markets Interest coverage ratio
agri What affects the price of rice
world India’s trade with its neighbours
agencies Members of the G20
agri Kisan Credit Card: what it covers
money CPI and WPI compared
maps Rivers and the seas they enter
agri Minimum support price: limits and levels
markets Commercial paper, certificates of deposit and call money
ancient Terms: Parivrajaka, Shramana and Upasaka
species Indian elephants
biodiversity Protected areas in the Cauvery basin
species What kind of animal the Ceylon frogmouth is
biodiversity Park known for the hard-ground barasingha
climate Uses of steel slag
species Where musk deer live
climate Greener materials for rural roads
climate Coal ash and power plant pollution
agri Biochar in farming
envlaw Plants under Schedule VI of the Wildlife Protection Act
ancient Gupta-era ports
agri Zero tillage
resources Biofuel policy: raw materials
climate Social cost of carbon
agri Pulse production in India
agri Crop that needs 210 frost-free days
agri Solar water pumps
agri Sugarcane growing methods
agri Eco-friendly farming practices
agri Fertigation
resources Minerals classed as major
physical Ocean Mean Temperature and the monsoon
agri Chemical fertilisers: price and raw materials
biodiversity Desert National Park
physical Where the Siachen Glacier is
maps Historic places and their present states
resources Groundwater and irrigation in India
physical Jet streams and the eye of a cyclone
biodiversity Reserve with the largest critical tiger habitat`,
2019:`medieval Jagirdar compared with zamindar
agri Land reforms after independence
agencies Who publishes the Global Competitiveness Report
colonial Charter Act of 1813
modern Swadeshi Movement’s effects
modern Movements and their leaders
ancient Which site is not Harappan
ancient Relief that names King Ashoka with his portrait
ancient Features of Mahayana Buddhism
ancient Forced labour in the Gupta period
culture Kalyana Mandapas and the kingdom that built them
medieval Officers and the Iqta system of the Sultanate
medieval Dates of Nimbarka and Kabir
modern Gandhi, indentured labour and the War Conference
modern National movement figures and their posts
culture Tansen
culture Mughal emperor who favoured albums and portraits
biodiversity National park in the temperate alpine zone
judgement Who runs the Atal Innovation Mission
physical The Sun on 21 June
agri Crops from the New World
species Animals found naturally only in India
maps Famous places and their rivers
trade Why poverty lines differ between states
climate Cirrus thinning and sulphate injection
climate Pyrolysis and plasma gasification
biodiversity What lies in Agasthyamala Biosphere Reserve
species Plant-eating turtles, fish and marine mammals
species Animals and where they live
climate Microbeads
species Uses of Himalayan nettle
space Uses of remote sensing
maps States by share of forest cover
resources Methane hydrate
climate What burning crop residue releases
maps Seas and the countries around them
agri Largest rice exporter
physical Glaciers and their rivers
agri Pesticides such as carbofuran
envlaw Ramsar Convention and wetland rules
climate Nitrogen from soils, cattle and poultry
maps Aliyar, Isapur and Kangsabati
climate Hydrogen-enriched CNG
physical Why there is no dew on cloudy nights
judiciary 44th and 99th Amendments
judiciary Removing a Supreme Court judge
making Prime Minister when the Ninth Schedule was added
resources Coal: nationalisation, allocation and imports
parliament Office of profit
federal Schedule that protects tribal land
human Particularly Vulnerable Tribal Groups
judiciary Scope of Article 142
parliament Procedure in state Assemblies
agencies UN Convention against Corruption
envlaw Bamboo and forest rights
rights Article behind the right to marry by choice
biology Patents on seeds and plant varieties
envlaw Powers under the Environment Protection Act
envlaw Solid Waste Management Rules, 2016
judgement Fixed-term employment rules, 2018
money Service Area Approach
resources Minor minerals
trade India’s external debt
money What is not an asset of a bank
trade What lowers the risk of a currency crisis
executive Commission that advised on choosing Governors
markets How overseas investors enter without registering (P-notes)
envlaw Compensatory afforestation: CAMPA
bodies Who reviews independent regulators
trade India’s Five-Year Plans
agencies Asian Infrastructure Investment Bank
money Inter-Creditor Agreement
money Who selects heads of public sector banks
resources Petroleum and Natural Gas Regulatory Board
digital LTE and VoLTE
judgement Maternity Benefit (Amendment) Act, 2017
agencies Parts of the Ease of Doing Business Index
envlaw Extended producer responsibility
agri Economic cost of grain to the FCI
trade Meaning of social capital
judiciary Judicial review of laws and amendments
trade Purchasing power parity
agri Kharif crops by area
agri Farm goods India imports most
rights Best definition of liberty
trade Steps to stop the rupee’s fall
markets RBI rules on storing payment data
digital Who adopted the GDPR
security Nuclear cooperation action plan
money What raises the money multiplier
digital Augmented and virtual reality
biology Denisovans
biology Lab-made chromosomes and DNA
digital Digital signatures
digital What wearable devices can do
biology RNA interference
space Black hole merger and gravitational waves
biology Causes of multi-drug resistance
biology Cas9 protein
biology Hepatitis B and C`,
2018:`parliament Leader of the Opposition in the Lok Sabha
ecosystem Leaf changes that save water in deserts
agri Farm household survey (NSSO 70th round)
envlaw National Green Tribunal compared with the CPCB
judiciary Ninth Schedule and judicial review
markets Merchant Discount Rate
security Effects of joining the Nuclear Suppliers Group
trade Equalisation levy on online advertisements
trade FRBM review: debt-to-GDP targets
agri Edible oil imports and duty
modern Leader who wrote lives of Mazzini and Garibaldi
citizen Aadhaar as proof of citizenship or domicile
maps Water bodies that have shrunk
agencies Who releases the Rule of Law Index
markets Which body links India’s ATMs
money Capital Adequacy Ratio
digital Aadhaar’s open APIs
security Countries hit by famine and conflict
colonial Wood’s Dispatch
parliament Committee that checks delegated legislation
judgement Teacher eligibility under the Right to Education Act
culture Festivals, ballads and dances of the north-east
judgement Food Safety and Standards Act and FSSAI
security Two-state solution
agri National Food Security Act
agencies Why India passed the GI Act (WTO)
resources Mines: state powers, gold and iron ore
markets BHIM app and authentication
maps City on nearly the same longitude as Delhi
agencies ILO Conventions 138 and 182
parliament What makes a Money Bill
executive Value of votes in the presidential election
security IAEA Additional Protocol
world ASEAN’s free trade partners
agencies Global Alliance for Climate-Smart Agriculture
digital Aims of Digital India
maps Conflict towns and their countries
modern Residuary powers under the 1935 Act
parliament When a state Assembly Speaker leaves office
judgement How law and liberty relate
executive Governor’s immunity and salary
culture School of the Bani Thani painting
materials THAAD missile defence
culture Tyagaraja and Annamacharya
judgement Features of the rule of law
money Legal tender
trade Opportunity cost of a free public good
trade When rising GNP does not mean development
trade Human capital formation
trade High savings but low growth: capital-output ratio
colonial What followed the Santhal uprising
colonial Economic effects of British rule in the 19th century
federal What follows President’s Rule in a state
culture Crafts and their states
space Uses of GPS
money Government securities and treasury bills
physical Earth’s early history and magnetic reversals
digital WannaCry, Petya and EternalBlue
agri Conservation agriculture
biodiversity Sixth mass extinction
space IRNSS satellites and coverage
space Predictions of general relativity
biology Genetically modified mustard
digital Belle II, blockchain and CRISPR matched to fields
climate Carbon fertilisation
digital Internet of Things in daily life
resources Solar power: wafers and tariffs
colonial Bengal exports in the mid-18th century
modern Why Champaran mattered
modern Founders of Hind Mazdoor Sabha
ancient Sthanakvasi sect
medieval Building materials at Fatehpur Sikri and Lucknow
medieval Traveller who described India’s diamond mines
ancient Maitreya, the future Buddha
colonial Purposes of the Subsidiary Alliance
colonial Steps that led to English education
maps Which lake is artificial
judgement PM Kaushal Vikas Yojana
modern Body renamed Swarajya Sabha in 1920
colonial Order of 19th-century events
resources Effects of heavy sand mining
resources Soil organic matter, sulphur and salinity
agencies Where the green economy partnership PAGE began
digital Uses of 3D printing
physical Barren Island volcano
species Why Prosopis juliflora is a concern
biodiversity Coral reefs of the world
agencies Who launched Climate Neutral Now
colonial Colonial colleges and their founders
maps Regions in the news and their countries
modern Order of early post-independence events
rights Right to privacy and Article 21
agri Crops with a minimum support price
biodiversity State of Pakhui sanctuary
space PSLV and GSLV
money Public sector banks: capital and mergers
trade Items exempt from GST
envlaw Critical Wildlife Habitat and habitat rights
agri How plant diseases spread
agri Organic farming in India`,
2016:`parliament Which pending bills lapse on prorogation or dissolution
agencies Indicators in the Global Hunger Index
trade Ways to cut a budget deficit
markets What Payments Banks may and may not do
digital LiFi and how it differs from WiFi
envlaw Meaning of Intended Nationally Determined Contributions
resources Purpose of the UDAY scheme for power companies
markets IFC Masala Bonds
medieval Taxes under Krishnadevaraya of Vijayanagara
ancient Sanskrit play on a Shunga prince’s love story
agri WTO subsidy boxes: amber, blue and green
trade Items in the capital budget
envlaw UN Convention to Combat Desertification
agencies Currency added to the IMF’s SDR basket
agencies International Monetary and Financial Committee
judgement Rashtriya Garima Abhiyaan and manual scavenging
medieval Siddhas and Lingayats: beliefs on idols, rebirth and caste
trade Meaning of import cover
security Communities in the news and their countries
security Organisation for the Prohibition of Chemical Weapons
agri PM Fasal Bima Yojana: premiums and cover
species Where the Great Indian Hornbill lives
envlaw National Ganga River Basin Authority
agri Why urea is coated with neem
federal Appointment and tenure of a Chief Secretary
judgement Stand Up India: who it serves
agri FAO’s Globally Important Agricultural Heritage Systems
physical Tributaries of the Brahmaputra
money Core Banking Solutions
envlaw Climate terms and the agreements they come from
biology Meaning of transcriptome
biology Mission Indradhanush
envlaw Aims of the Green India Mission
judgement What a packaged food label must show
digital Project Loon
resources Net metering for solar power
agencies Who published the Ease of Doing Business ranking
medieval Who the Banjaras were
ancient Who deciphered Ashoka’s edicts
judiciary Gram Nyayalayas Act
world Trans-Pacific Partnership
world India-Africa Forum Summit
money MCLR, the lending rate benchmark
species Kharai camel
species Where a new banana species was found
materials INS Astradharini
space Greased Lightning GL-10
agri Millets promotion scheme (INSIMP)
modern When Swadeshi and Boycott were first used
ancient Bodhisattva in Buddhism
agencies Médecins Sans Frontières
agencies TEEB: the economics of ecosystems and biodiversity
species Red Sanders
envlaw What REDD+ can contribute to
climate Greenhouse Gas Protocol
money Financial Stability and Development Council
envlaw Agenda 21 and where it began
colonial Satya Shodhak Samaj
biology What viruses can infect
trade Base erosion and profit shifting
trade First National Investment and Manufacturing Zone
resources District Mineral Foundations
judgement SWAYAM online learning
modern Montagu-Chelmsford proposals
culture What Ajanta and Mahabalipuram share
markets Bitcoin
agencies New Development Bank
envlaw Gadgil and Kasturirangan reports
colonial Bodies linked to Keshab Chandra Sen
world Members of the Gulf Cooperation Council
markets Sovereign Gold Bond and Gold Monetisation schemes
world Belt and Road Initiative
judgement Aim of MUDRA loans
resources Shale gas basins in India
agencies Who prepares the Global Financial Stability Report
judgement Atal Pension Yojana
world RCEP and the grouping behind it
climate Appliances with the BEE star label
materials ITER and what fusion could bring India
medieval Terms: Eripatti, Taniyur and Ghatika
envlaw International Solar Alliance
agencies European Stability Mechanism
agri Benefits of drip irrigation
judgement DigiLocker
physical Rivers linked recently
climate Gases counted in the Air Quality Index
space Astrosat
medieval Meaning of Araghatta
ancient Who memorised chronicles and epics (Magadha)
species First state to name a state butterfly
space Mangalyaan’s firsts
modern Why Congress split at Surat in 1907
modern What the Cripps plan offered
maps Famous places and their regions
federal Rajya Sabha resolution letting Parliament legislate on a State subject
maps State that planned an inland port with a channel to the sea
envlaw Paris Agreement
agencies Sustainable Development Goals
materials Film on the mathematician Ramanujan
federal Panchayat membership age and term after dissolution`,
};
const ASKED=PYQ.flatMap(([y])=>PYQS[y].split('\n').map((l,i)=>{const k=l.indexOf(' ');return {y,n:i+1,t:l.slice(0,k),h:l.slice(k+1)}}));
const askedOn=id=>ASKED.filter(a=>a.t===id),since=PYQ[4][0],askedNote=id=>{const a=askedOn(id),k=a.filter(x=>x.y>=since).length;return `<strong>${a.length} questions</strong> in the ten Prelims papers we sorted (2016 and 2018 to 2026), ${k===a.length?'all':k?`<strong>${k}</strong>`:'none'} of them since ${since}.`},paper1=y=>PYQ.find(p=>p[0]===y)[1];
/* A list by year, newest first. Years after the third are folded. */
const askedList=(a,h='h3')=>{const ys=[...new Set(a.map(x=>x.y))],yr=y=>`<${h} style="margin-top:16px">${y} <a class="note" href="${paper1(y)}">Official paper (PDF)</a></${h}><ul>${a.filter(x=>x.y===y).map(x=>`<li><span class="note">Q${x.n}</span> ${x.h}</li>`).join('')}</ul>`;
return ys.slice(0,3).map(yr).join('')+(ys.length>3?`<details><summary>Show ${ys[ys.length-1]} to ${ys[3]}</summary>${ys.slice(3).map(yr).join('')}</details>`:'')};
/* Past questions close to a news story: the story's headline or summary and the question must be about the same concept,
   so a story shows only true links and may show none. One concept a line, as a pattern that ignores case. */
const CONCEPTS=`^(?!.*\\brbi\\b).*\\bgovernors?\\b(?! general)
delimitation
election of the president|presidential election|president’s election
lok sabha.{0,40}seats|nari shakti|women’s reservation
money bill|finance bill
defection
speaker
office of profit
ordinance
pardon
contempt of court
parole|custody|prisons?\\b
right to privacy|privacy is placed|protects privacy|data protection
free speech|article 19\\b
scheduled (castes?|tribes?|areas?)|fifth schedule|sixth schedule|tribal land
reservation, article|sub-classif|reservation in (jobs|education)
persons with disabilities
election commission|electoral rolls?
lokpal
attorney general|solicitor general
legal services|gram nyayalaya
panchayat|gram swaraj
finance commission
president’s rule
north eastern council
citizenship
aadhaar
constitution amendment bills|amend the constitution|amendments? that states must ratify|ratified it
removing a supreme court judge|impeach
capital receipts|budget figure|fiscal deficit|revenue spending|union budget|supplementary grants|demands? for grants
inflation|repo rate|monetary policy
rupee’s fall|falling rupee|devaluation|currency crisis
gst\\b
public sector banks?
non-banking financial|nbfcs?\\b
digital rupee|central bank digital|\\bcbdc
upi\\b
cryptocurrenc|bitcoin|tokenis
foreign direct investment|foreign investment|\\bfdi\\b
free trade (partners|agreement|deal)|\\brcep\\b|trans-pacific partnership|interim trade deal
merchandise|india’s exports
external debt
minimum support price
crop insurance|fasal bima
\\burea\\b|(chemical|coated|phosphatic) fertilis|fertilisers?\\b
genetically modified|\\bgm (food|mustard|crops?)
millets?
semiconductor
rare earths?|critical minerals?
nuclear (reactors?|suppliers|cooperation|power)|iaea
private firms in india’s space|in-space|private rocket
gaganyaan|chandrayaan|mangalyaan
navigation system|irnss|gagan\\b
satellite launch|pslv|gslv
gravitational waves?|black holes?
quantum
artificial intelligence|\\bai (impact|action)|large language model
drones?\\b|unmanned aerial
ballistic|hypersonic|cruise missiles?|missile defence
fighter aircraft
deep ocean mission|matsya|seabed
vaccines?\\b
antibiotic|drug resistance|antimicrobial
gene editing|crispr|cas9
tuberculosis|hepatitis
world heritage|intangible heritage
stupas?\\b
governor general
peacekeep|unifil|unmiss|monusco|\\bun\\b.{0,40}\\bmissions?\\b
un general assembly|un credentials|security council
\\bg20\\b|\\bg-20\\b
\\bbrics\\b|new development bank
bimstec
asean
\\bnato\\b
european union|\\beu\\b
world trade organi|\\bwto\\b
climate finance|paris agreement|\\bcop\\d\\d|article 6 of the paris
international solar alliance
carbon markets?|carbon credits?
green hydrogen
el niño|ocean mean temperature|bharat forecast|monsoon
cyclone
coral reefs?
wetlands?|ramsar
mangroves?
tiger reserves?|critical tiger
great indian bustard|desert national park
mountain ranges|himalayan ranges|hills and the ranges|aravalli
compensatory afforestation|forest rights|van sanrakshan
air quality
plastic|microbeads
strait of hormuz|red sea|sumed
border ukraine|donbas|ukraine
israel|two-state
indigenous|tribal groups
labour codes?|casual workers|fixed-term employment
census|fertility rate|ageing or shrinking
electoral bonds?
national sports awards|olympics|world championship`.split('\n').map(p=>new RegExp(p,'i'));
const plain=s=>s.replace(/&#39;|'/g,'’').replace(/&#\d+;/g,' ');
for(const a of ASKED)a.c=CONCEPTS.filter(p=>p.test(a.h));
const related=(n,max=5)=>{const now=CONCEPTS.filter(p=>p.test(plain(n.h+'. '+n.sum)));
return ASKED.map(a=>({...a,s:2*a.c.filter(p=>now.includes(p)).length+(n.t.includes(a.t)?1:0)})).filter(a=>a.s>1).sort((a,b)=>b.s-a.s||b.y-a.y).slice(0,max)};

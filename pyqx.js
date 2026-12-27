/* Other UPSC exams: a topic and a short theme for every question in the CAPF, CDS and APFC booklets linked in XP.
   Same rules as pyq.js, which must load first: our own words, line 1 is question 1, never add, remove or reorder lines.
   Each line is a topic id, a space and the theme. The ids in XT have no topic page. Used by build.js and app.js. */
const XE={capf:{n:'CAPF',f:'Central Armed Police Forces (Assistant Commandants) exam',p:'General Ability and Intelligence, Paper 1'},cds:{n:'CDS',f:'Combined Defence Services exam',p:'General Knowledge'},apfc:{n:'APFC',f:'Assistant Provident Fund Commissioner recruitment test',p:'General Ability Test'}};
const XT={labour:'Labour laws and social security',accounts:'Accounts, audit and insurance',skill:'Maths, reasoning and English',other:'Sport, awards and other news'};
/* [key, exam, year, part, PDF, questions], newest first in each exam */
const XP=[['capf2026','capf',2026,'','07/QP-CAPF-Exam-2026-GENERAL-ABILITY-AND-INTELLIGENCE-200726.pdf',125],
['capf2025','capf',2025,'','07/general-ability-and-intelligence-8.pdf',125],
['capf2024','capf',2024,'','07/general-ability-and-intelligence-1-1.pdf',125],
['capf2023','capf',2023,'','07/general-ability-and-intelligence-2-1.pdf',125],
['capf2022','capf',2022,'','07/general-studies-and-intelligence-1.pdf',125],
['cds2026b','cds',2026,'II','09/QP-CDSE-II-26-GENERAL-KNOWLEDGE-140926.pdf',120],
['cds2026a','cds',2026,'I','07/QP-CDS-I-26-GENERAL-KNOWLEDGE-130426.pdf',120],
['cds2025b','cds',2025,'II','07/general-knowledge-2-1.pdf',120],
['cds2025a','cds',2025,'I','07/general-knowledge-3-1.pdf',120],
['cds2024b','cds',2024,'II','07/general-knowledge-5-1.pdf',120],
['cds2024a','cds',2024,'I','07/general-knowledge-6-1.pdf',120],
['apfc2026','apfc',2026,'','12/RT-QP-80-APFC-GENERAL-ABILITY-TEST-211226.pdf',120],
['apfc2025','apfc',2025,'','06/QP-RT-APFC-EOAO-2025-GENERAL-ABILITY-TEST-011225.pdf',120],
['apfc2023','apfc',2023,'','06/QP-23025102725.pdf',120]].map(([k,e,y,p,u,c])=>({k,e,y,p,u:PDF+u,c,n:`${XE[e].n} ${y}${p?' '+p:''}`}));
const PYQX={
capf2026:`materials What SB 64 is
resources India’s rank in renewable and wind energy
other Raghu Rai’s field of work
culture Ol Chiki script
digital Black Swan Summit India, 2026
materials Kudankulam units built with Russia
materials What private firms may do under the SHANTI Act
digital Online Gaming Act, 2025
security Joint military exercises and partner countries
other Indian products at a cheese competition in Brazil
trade Labour codes: re-skilling fund and other changes
trade Labour force participation and related measures
trade Meaning of the Orange Economy
agri Items in which India is the largest producer
climate Panchamrit pledges at COP26
trade Production Linked Incentive scheme
agencies Global Innovation Index
trade Which foreign investments are greenfield or brownfield
money Ways and Means Advances
money When RBI’s lending rate systems began
money Special drawing facility for states
agencies States and the SDG India index
trade Tax estimates in the Union Budget 2026-27
trade System that improves government cash management
agri Anna Chakra and the food supply chain
modern Earliest among four events of the freedom struggle
colonial Early printing in Tamil and at Bombay
medieval Sufi works and their types
medieval Amara-nayaka system of Vijayanagara
medieval Sect from the Chaitanya tradition in Nadia
medieval Zinc from the Zawar mines
ancient Planets known to ancient Indian astronomers
ancient What Kodumanal is
ancient Inscription naming a confederacy of Tamil states
ancient Vedic deity of compacts and marriages
ancient First use of gotra for a clan
culture Descent of the Ganga at Mamallapuram
modern Congress leaders who were No-Changers
modern Order of events around the INA
making Sub-committee on North-East tribal areas
agencies Rights in the Universal Declaration of Human Rights
making Amendment Acts and what they changed
judiciary Public interest litigation
executive Conduct of the President’s election
executive Departments and their ministries
making Laws in the Ninth Schedule
federal North Eastern Council
rights Landmark judgments and their issues
federal Nature of Indian federalism
agri Viksit Bharat-G RAM G Act, 2025
making Basic features named by the Supreme Court
agencies Convention on discrimination against women
parliament State with the most Rajya Sabha seats
rights Generations of human rights
rights Article 20(1) and retrospective criminal laws
skill Relative speed
skill Data sufficiency with integers
skill Melting a disc into squares
skill Sets: tea and coffee drinkers
skill Distance from the sound of thunder
skill Mixtures of milk and water
skill Ways to pay with coins
skill Ways to fill rooms
skill Letter coding
skill Profit and discount
skill Angle between clock hands
skill Matching statements in two columns
skill Colouring a divided wall
skill Three-digit numbers reversed
skill Number of routes
security Waters joined by the Strait of Hormuz
maps Israel’s neighbours
maps Islands and their waters
trade Industrial corridors
physical Cyclones around India
maps Island region near the Malacca Strait
physical Great circles
space How GPS finds a position
maps Island capital from its coordinates
physical Cloud type described
climate Urban heat islands
maps Andaman and Nicobar Islands
physical West-flowing rivers
resources Trends in electricity supply
maps Major and other ports
biology Natural selection
agencies SDG on land ecosystems
biodiversity In situ and captive conservation
biology Genetic engineering tools
climate Eutrophication
climate Where the ozone hole appears
biology Steps in modifying an organism
biology Spread of a viral disease in rabbits
biology Making insulin by gene technology
biology Nitrogenase in root nodules
biology Structure of arteries
biology Oxygen release from haemoglobin
biology Xylem vessels
biology Basic element of life
biology Hormone that closes stomata in drought
materials Nuclear fuel
biology Biological molecules and their roles
resources Fossil fuels
materials Particles, charge and coordination number
materials Constituents of paint
resources Renewable energy sources
materials Octane and cetane numbers
materials Petroleum products and uses
materials Ways to make hydrogen
materials Oxidation numbers of chlorine
materials Waves used in SONAR
materials Lowest resistance from three resistors
materials Relative density of gold
materials Velocity-time graph of two cars
materials Magnetic field of a solenoid
materials Acceleration in circular motion
materials Conservation of mechanical energy
materials Which material does not obey Hooke’s law
materials Carnot engine
materials Terms of the ideal gas equation
digital Assemblers, compilers and similar programs
digital Transmission medium for long distances
digital Device that converts digital and analog signals
digital Binary multiplication
digital Text alignments in Word`,
capf2025:`resources National Green Hydrogen Mission
world India-Poland action plan
other Vigyan Ratna Award, 2024
agri Grameen Bharat Mahotsav, 2025
agencies OPCW-The Hague Award, 2024
trade States in the Purvodaya initiative
trade National Manufacturing Mission
resources Location of the Ghatampur power project
security Order of Indian military operations
world Election of Germany’s Chancellor
trade Types of goods and income elasticity
trade Price elasticity and type of firm
trade Comparative advantage
trade Economists and their books
agencies Meeting with an Intelligent Age theme
agri Nandini Sahakar Scheme
trade Largest spending items in the 2025-26 Budget
trade India’s services exports
trade Engines of development in the 2025-26 Budget
agri Scheme for supply chains from farm to retail
trade Who reports the services PMI
money FSDC and other bodies and policies
climate Budget that announced sovereign green bonds
trade Fiscal deficit estimate for 2025-26
trade Year of the Code on Wages
colonial Acts of the British Parliament
modern Government of India Act, 1919
executive Article 74 after the 42nd Amendment
bodies Powers and duties of the CAG
federal Committees on panchayati raj
agencies Order in which regional bodies were founded
climate UN Carbon Offset Platform
modern Founder of the Sikkim Praja Mandal
judiciary Which courts are courts of record
world Gulf War and the end of the Soviet Union
agencies WTO, IAEA and Amnesty International
modern Bhoodan Movement
executive Department of Defence
culture Raga linked with rain
ancient Author of Kiratarjuniya
ancient Harappan site with a ploughed field
medieval Language of Amuktamalyada
medieval Traveller who reported the seed drill
culture Features of Saracenic architecture
ancient Meaning of terms such as Vichitrachitta
ancient Harappan site with a wash basin
colonial British commander beaten at Chinhat
medieval Anantavarman Chodaganga
ancient Sanskrit works and authors
medieval Kings and their dynasties
modern Depressed classes associations
culture Early temple styles in the northern hills
colonial End of indentured labour in Assam tea gardens
ancient Writers on the drain of Roman gold
ancient What the Katapayadi system belongs to
skill Continued fraction
skill Least value of a sum
skill Unit digit of a sum
skill Heights of trees by similar triangles
skill Pipe between four drums
skill Speeds of two bikers
skill A clock that gains or loses time
skill Triangle inside a circle
skill Chained ratios
skill Years with the same calendar
skill Two trains and a platform
skill Pairs of numbers from an HCF
skill Bulbs that blink in cycles
skill Relations between exponents
skill Digits of a three-digit number
physical Longitude, time and the date line
physical Salt weathering
physical Rapid mass movements
physical Stratovolcanoes
physical How potholes form in river beds
maps Trenches outside the Pacific
physical Neap tides
maps National Waterways and rivers
climate State behind a tree-planting drive
space Raster data
space Components of a GIS
trade What Bharatmala covers
other Oldest among four institutes
resources Jal Jeevan Mission
maps Islands of Hiroshima and Nagasaki
biology Where spindle fibres attach
biology Facilitated transport in plants
biology Moving sodium and calcium across a membrane
biology Allosteric enzymes
biology Complex plant tissue
biology Tissue behind root and shoot growth
biology Artery that feeds the heart muscle
biology Animals with double circulation
biology What cholesterol is
ecosystem Plants of dry habitats
materials Gypsum and plaster of Paris
materials Carbon compounds
materials Reagents that oxidise alcohol
materials Reactions of organic compounds
materials Which reaction is not exothermic
materials Compounds and their formulas
materials Dobereiner’s triads
ecosystem Nitrogen cycle and the Haber process
materials Types of chemical reaction
materials Salts of weak and strong acids and bases
biology Physics behind sonography
materials Law on magnetic monopoles
materials Area of a hysteresis loop
materials Working principle of a refrigerator
materials How a prism makes a spectrum
biology Eye defects
materials Current when the voltage changes
materials Charged beams moving in opposite directions
materials Devices and the physics behind them
materials Elastic moduli
digital Oldest computer language
digital An application of AI
digital Wires that carry data inside a computer
digital Features of cache memory
digital Size of a gigabyte
physical Cause of seasonal change in sunlight
envlaw What the Ramsar Convention protects
envlaw The IPCC
climate India’s climate targets
climate Which gas is not a greenhouse gas`,
capf2024:`digital Non-procedural languages
digital Formats that compress video
materials Radiation with the most energetic photons
space Distance between Lagrange points
climate How the greenhouse effect works
materials Flight and bounce of a ball
climate What PM1 particles are
materials Heat transfer without a medium
physical Solstices
materials Uses of electromagnetic induction
materials Changes of state
materials Isotope used against cancer
materials Why water dissolves ionic compounds
materials Bonding in ethyne
materials Ingredients of glass
materials Atomic number
materials Example of an endothermic process
materials Compound in ultraviolet protective glass
materials Kinds of paint pigment
materials Unpaired electrons in elements
biology Colours of biotechnology
biology Mendel’s plant
biology Where guard cells are found
resources Gases in biogas
biology Human hearing range
biology How the body stores glucose
biology Biotechnology parks
biology Order of discoveries in biotechnology
ecosystem Why food chains are short
biology Structures missing in prokaryotes
physical Time zones and the date line
biodiversity Endemism, hotspots and biosphere reserves
physical Upper-level winds
resources Where podsolisation takes place
space Nebular hypothesis
physical Date in New Zealand and Hawaii
physical Hailstones
physical Ocean currents and their oceans
species Black tigers of Similipal
resources Singareni Collieries
physical Rock cycle
physical Net radiation and surface temperature
resources Black soil
maps Countries of the Arabian Peninsula
maps South coast of Australia
skill Remainder of a sum of factorials
skill Angle of a sector
skill Average of multiples
skill Average of numbers
skill Ages in proportion
skill Algebraic identity
skill Cost price from loss and gain
skill Three people sharing work
skill Taps filling a tank
skill Speed and time of two travellers
skill Cutting use after a price rise
skill Mean of three numbers
skill Two-digit numbers without repetition
skill Length of a platform from a train’s speed
skill Shares in a partnership
skill Difference of ages
skill Net profit on two items
skill Sets: three sports
skill Seating at a round table
skill Probability with three coins
ancient Costume and hair in the 4th to 7th centuries
modern Third Round Table Conference
ancient Texts and their subjects
ancient Dating the storm in Rudradaman’s inscription
medieval Abdur Razzaq on flowers in Vijayanagara
ancient Social order in conquered lands in the Arthashastra
ancient Order of early Indian eras
culture Nalayira Divyaprabandham
culture Clothes named in Assam’s Vaishnava biographies
modern Rowlatt Act
medieval Mahanavami dibba
medieval Bundela rebellion against Aurangzeb
medieval Dutch trade in the Mughal period
medieval Naval forts of Shivaji
medieval Crafts of medieval Assam
digital Sectors with critical information infrastructure
executive President who returned the Post Office Bill
other Emblem of the 2026 Winter Olympics
security SAGAR initiative
envlaw Climate conferences and host countries
judgement Article protecting civil servants from dismissal
security UNCLOS
judgement Committees on audit and administration
judgement Report on what a budget is for
agencies Who belongs to the G20
rights Rights that bind the state or everyone
judgement Committees on the Civil Services Examination
federal Article reserving seats in municipalities
judgement Official Secrets Act and the RTI Act
space Mission Shakti
federal Criteria of two Finance Commissions
biology Rural health changes in NFHS-5
trade Who bears a tax
trade Sources of demand in the economy
federal Forest weight in tax devolution
money Tools of monetary policy
trade National Logistics Policy
trade Public goods and externalities
federal First use of 2011 population in devolution
money Pradhan Mantri Mudra Yojana
trade Reforms of the early 1990s
trade National Monetisation Pipeline
money What core inflation leaves out
trade Capital receipts of the government
trade Sources of central revenue compared
world India-UAE talks of February 2024
trade Pillars of the Foreign Trade Policy, 2023
security Vibrant Villages Programme
agencies Chair of the 43rd ASEAN Summit
other Technology award for a public company
agencies Who runs Tax Inspectors Without Borders
maps Ukraine’s neighbours
markets Country of the JAYWAN card
other International Emmy for best actor, 2023
climate Carbon border taxes
other Nobel Peace Prize, 2023
envlaw COP28 outcomes
bodies Anoop Baranwal judgment on the Election Commission
executive Ministry of the National Council of Science Museums
culture UNESCO City of Music, 2023`,
capf2023:`skill Family relation from a photograph
skill Area or length in geometry
skill Areas of similar triangles
skill Area a tethered goat can graze
skill Colouring a wall of four squares
executive National Emergency
judiciary Removal of a Supreme Court judge
agencies India’s G20 priorities
agencies Objectives of SAARC
materials How demineralised water is made
materials Oxidant and reductant in a copper reaction
materials Setting of cement
resources Most abundant element on Earth
materials Metal that does not react directly with oxygen
ancient The largest stupa at Sanchi
ancient Dates of inscriptions, travellers and plays
ancient Brahmi and other early scripts
ancient A king’s daily timetable in the Arthashastra
biology Organelle with its own DNA
biology Carrier of amino acids in protein synthesis
biology Organ where the cell detoxifies compounds
biology What the rate of an enzyme reaction depends on
biology Starch and glycogen
biology Why platelets matter
trade Focus of the Second Five Year Plan
trade Foreign share purchase in the balance of payments
trade High-frequency economic indicators
trade Income from abroad in GDP and national income
money Lowering the cash reserve ratio
climate Cause of acid rain
resources Main gas in biogas
climate Cause of ozone depletion
materials Freely falling objects
materials Travel time of a sound wave
materials Conservation law behind Newton’s third law
physical Permeable rock
maps Deepest landlocked port on the east coast
biodiversity Where species diversity is greatest
physical Drumlins
maps Busiest sea route
agri Type of farming described
skill Speeds of two cars
skill Taps draining a tank
skill Journey on a spherical Earth
skill Two-digit primes with reversed digits
skill Surface of a cube built from small cubes
agencies OSCE
security The Quad
bodies Law behind the National Human Rights Commission
agencies Official languages of the UN
materials Separating miscible liquids
materials Nature of alloys
materials Element common to graphite and diamond
materials Gas from zinc and sulphuric acid
materials Salt in brine
modern Commissions on the public services
colonial Who was known as Lokhitwadi
ancient Harappan sites and their locations
modern Nationalist books and their authors
ancient Signs of a craft centre at a site
biology Source of urea in the body
biology How lymph differs from blood
biology How digestive enzymes reach the duodenum
biology Lactic acid in muscles
trade Meaning of fiscal deficit
trade Largest revenue spending in the 2022-23 Budget
trade Measures of adequate foreign reserves
trade Paradox of thrift
money Ratio of a bank’s cash to its assets
materials Acceleration in simple harmonic motion
materials Resistance of a wire cut into four
materials Magnet moving towards a loop
physical Why seasons change
physical Great Northern Plains
physical Undersea mountain chains
physical Temperate grasslands and their regions
agri Millets
skill Data on vowels in a book: pairs
skill Data on vowels in a book: percentage
skill Data on vowels in a book: count
skill Three numbers whose sum equals their product
skill Three-digit numbers and their reversals
human Population ageing
climate Action for Climate Empowerment
climate Climate Neutral Now
digital KAVACH-2023
ancient Neolithic period
ancient Pottery types
ancient Political centres in Ashokan inscriptions
ancient Ancient Indian coins
ancient Vedic sacrifices
maps What the Trans-Siberian Railway crosses
physical Barchans
resources Geothermal and nuclear energy
envlaw Environmental conventions and their themes
rights Judgment in PUCL v. Union of India, 2004
rights Habeas corpus case of 1976
judiciary High Court powers under Article 226
federal Subjects in the three lists
envlaw Basel, Rotterdam and Stockholm Conventions
biology Mothers’ Absolute Affection Programme
judgement Information Commissioners under the RTI Act
parliament Pro-tem Speaker later elected Speaker
ancient Mahavira’s enlightenment
medieval Textile taxes in southern India
culture Animals on the Sarnath capital
ancient Dynasty of Vindhyashakti
ancient Author of a treatise on horses
medieval Ashtachhap poets
resources Laterite soil
agri Ragi
physical Types of rock
biodiversity Ramsar sites and their species
resources How soil forms in Loktak’s phumdis
physical Spring tides
other Records of the IPL
other Khelo India University Games
security Partner in Exercise Ajeya Warrior
agri Start of the Sagar Parikrama
culture Kheer Bhawani Mela
space Partner in the NISAR satellite
world Country of Operation Kaveri
trade Status of Rail Vikas Nigam Limited
digital Airawat, Param Siddhi, Pratyush and Mihir
materials Naval ship on a long ocean voyage`,
capf2022:`skill Sums of cubes and squares
skill Discount with cash back
skill Melting a ball into two
skill Compound and simple interest
skill Runner’s average speed
physical Troughs and ridges
ecosystem Where a forest exchanges energy
ecosystem Organisms that like salt
digital Which is not an operating system
digital Protocols of the TCP/IP application layer
materials Device that amplifies signals
biology Genetic material in two kinds of cell
biology Where digestive enzymes of lysosomes are made
biology Features of meristem cells
biology Reptile with a four-chambered heart
agri Hybridisation in crops
agri Which plant nutrient is a macronutrient
biology Reproduction in Bryophyllum
biology What phloem carries
materials Kinetic energy and speed
materials Units of pressure
materials Materials for a convex lens
materials Why the sky is blue
materials Device that turns motion into electricity
materials Power of a concave lens
materials Current in a short circuit
materials Momentum and kinetic energy
materials Oxide that reacts with acid and base
materials How baking soda makes bread soft
skill Average ages in a family
skill A number and its third
skill Average speed over two parts
skill Work shared by two people
skill Averages of five numbers
materials What borax is made from
resources Metal in cinnabar
materials Metals in white gold
materials Catalyst for hydrogenation
materials Type of reaction that makes slaked lime
materials Atomic radius of hydrogen
skill Seating a couple together
skill Meeting time of two runners
skill Probability with three coins
skill Marks and unattempted questions
skill Counting two kinds of coin
materials Electromagnetic Air Lift System
space Solid and liquid rocket fuels
materials Which missiles are cruise missiles
materials Weapons on Indian military helicopters
security Country given a coastal radar system
culture Painting praised by Sister Nivedita
security Force behind Operation Sankalp
judgement Tribal welfare programmes
trade Older employment and area programmes
medieval Another name of the Battle of Talikota
ancient Scripts of Ashokan inscriptions in Afghanistan
ancient Coins from 200 BCE to 300 CE
ancient Vedic and modern names of rivers
modern Year of the Kothari Commission
physical Warm and cold ocean currents
physical Properties of maps
physical Great circles
physical Normal lapse rate
maps Tributary of the Brahmaputra
executive D. C. Wadhwa case on ordinances
agri Another name of Operation Flood
money Purpose of Stand-Up India
federal Features of Indian federalism
culture Malwa and Bihzad schools of painting
culture Ek Bharat Shreshtha Bharat
materials Features of fighter jets
space Maker of Falcon 9
materials Country of the Kinzhal missile
maps Sea beside Mariupol
trade Country that signed a CEPA with India
security Oldest central paramilitary force
colonial Agency houses
ancient Tolkappiyam
modern Princely states at independence
ancient Book written by Harshavardhana
culture Chola Nataraja
maps State of Anasagar Lake
biodiversity World Wetlands Day
world Country sharing Ganga water at Farakka
maps Hills of the Deccan plateau
agri State with the most shifting cultivation
human Where Dhivehi is spoken
judiciary Sources of law in India
executive Role of the Cabinet Secretariat
parliament Committee on Public Undertakings
parliament Censure and no-confidence motions
human Thrust areas of AMRUT
markets Non-fungible tokens
space Sagittarius A*
digital CERT-In rules on reporting breaches
envlaw Common but differentiated responsibilities
money What a bad bank is
culture Indian painting in the 19th century
maps North-east capital linked by rail to Bangladesh
judiciary Appointment of district judges
modern Vernacular Press Act, 1878
modern Dates of events under British rule
maps Landlocked states without a foreign border
maps Himalayan passes from west to east
physical Jet streams and El Niño
physical Types of plain
money What an NBFC cannot do
duties Swaran Singh Committee
trade How disinvestment proceeds are classed
trade Nature of GST
trade Shape of recovery in the Economic Survey
agencies Groups in the SDG India Index
culture Who popularised Dhrupad
modern Author of The Other Side of Silence
colonial Ganga town that declined with the railway
modern First all-India census
maps Major and minor ports
agencies Headquarters of regional blocs
physical Where solifluction happens
species When marsupials first appeared
security Border Roads Organisation
security Countries outside NATO
world ASEAN-India summit and trade partners
bodies Term of the National Human Rights Commission
agencies Members of BIMSTEC`,
cds2026b:`making Constituent Assembly
federal NITI Aayog’s State Support Mission
other Mottos of institutions
security Indian Army’s theme for 2026
rights Writ that means you have the body
bodies National Human Rights Commission
bodies First-past-the-post and proportional representation
federal Union territory of Dadra and Nagar Haveli and Daman and Diu
parliament Disqualification for defection
rights List of backward classes under Article 342A
trade GST on trade between states
bodies State Election Commissioner
parliament Parliamentary committees
climate India’s climate targets for 2035
executive Governor’s ordinances under Article 213
world Members of the Mekong-Ganga Cooperation
federal Amendments that formed states
bodies Delimitation in Assam, 2023
federal How Fifth Schedule areas are run
trade Department that advises on the economy
maps PANI portal for waterways
security Indian Ports Act, 2025
judgement Disaster Management (Amendment) Act, 2025
agri Fisheries start-ups
agri National Livestock Mission
physical Heat waves and cold waves
biodiversity Biosphere reserves and states
biodiversity India’s programme for big cats
ecosystem Mangroves and MISHTI
biodiversity Ramsar sites in India
biodiversity India’s first wetland cities
physical How the atmosphere evolved
physical Earthquakes
physical Water vapour
physical River terraces
maps States bordering Arunachal Pradesh
physical Author of the tetrahedral hypothesis
ecosystem A correct food chain
biodiversity State of Nanda Devi National Park
biodiversity Biological diversity day theme, 2026
trade Services in India’s economy
trade Crowding-in effect
trade Current account and imports
biology Ayushman Bharat PM-JAY
trade Effects of a wider fiscal deficit
trade Effect of an oil import shock
materials Pinaka long-range rocket test
trade Why India’s growth has been resilient
trade Working out the unemployment rate
agri Farm output trends in the Economic Survey
materials Resistors that give the most heat
materials Lens in a liquid of the same index
materials Speed of a car after a force
materials Direction of a magnetic field
materials Magnetic field lines
materials Equilibrium of a rod on its end
materials Parallel forces on a body
materials Floating on the Moon and on Earth
materials Magnetic field near two wires
materials Why metal is removed before an X-ray
digital Application-layer protocol
digital What an operating system does not do
digital Standard Generalised Markup Language
digital File that runs commands at start-up
digital Alignment in Word
materials Forms of calcium carbonate
materials Copper oxide with hydrochloric acid
materials Acids in common substances
materials Formula of cooking soda
materials Why sodium is kept in kerosene
materials Ways to state concentration
materials Electrolysis of salt solution
materials Mass of one mole
materials Why acids conduct electricity
materials What a proton donor is
ancient Who studies human societies and cultures
ancient Harappan sites and regions
ancient What Harappans grew and ate
ancient Lesson of Shvetaketu and Nachiketa
ancient School that denied life after death
culture Gupta temples at Deogarh and Bhitargaon
colonial Treaty of Allahabad
ancient Harappan sites from north to south
culture Steps in preserving monuments
medieval Rules for the sabha at Uttaramerur
medieval Farmland inside Vijayanagara’s walls
culture Titles of Mahendravarman I
culture What a pendentive is
medieval European travellers to Vijayanagara
colonial Founder president of the Asiatic Society
ancient Sangam word for ploughmen
ancient Dynasty with several ruling queens
modern State of the SNDP movement
ancient Where Madhyamika was
modern Year of the Sylhet referendum
materials Defence budget
materials Ministry of the Technology Development Fund
security Exercise Khaan Quest, 2026
other Padma awardees from abroad, 2026
resources Report on floating solar potential
other Theme of Fire Safety Week, 2026
digital Maker of the SACHET alert system
other International Booker Prize, 2026
markets SEBI rules for index providers
trade Startup India Fund of Funds 2.0
biology Glycogen and starch
biology Active transport
biology Mitosis
biology Protein in cartilage
biology What a red blood cell cannot do
biology Malaria
biology Light-independent stage of photosynthesis
biology Schizophrenia
biology Structures missing in a prokaryotic cell
biology Hardy-Weinberg principle and evolution
climate Ways to limit environmental problems
biology Enzymes in genetic engineering
agri Biocontrol agents
biology Kingdoms of protists and fungi
biology Cancer`,
cds2026a:`biology Nucleic acid region of a prokaryotic cell
biology Enzyme that digests milk
biology What penicillin attacks
biology Cell with the most lysosomes
biology What carotenoids do
biology Traits that are not inherited
biology Heart chamber that receives oxygen-rich blood
agri Manure and organic farming
biology Organelles and their work
biology Diseases and their types
materials Newton’s second law
materials Triple point of water
materials Poorest conductor of heat
digital Computer generation with microprocessors
materials What can deflect an X-ray beam
materials Image in a concave mirror
materials Resistivity of a wire
materials Electric cells
materials Fall time of a horizontal launch
materials Longitudinal and transverse waves
materials Elements and their groups
materials Elements, compounds and mixtures
materials Dehydrating agents, soap and catalysts
materials Atoms, valency and isotopes
materials Everyday chemistry and reactivity of metals
materials Compounds and their formulas
materials Hardness of water
materials Micelles
materials Bases and alkalis
materials Modern periodic table
digital Assembly languages
digital Flash memory
digital UNIX
digital Size of music in MP3
digital Use of CDMA
trade Largest revenue spending in the 2025-26 Budget
agri Crop insurance under PMFBY
agencies Gender Inequality Index
agencies Multidimensional Poverty Index
climate Green bonds
trade Sunrise sectors
agencies Founding members of SAARC
agri Mission for self-reliance in pulses
human Infant mortality rate
judgement Index of governance in the states
modern Vivekananda’s opening words at Chicago
modern Whom Gandhi called his political guru
modern Swadeshi Movement
ancient Rudradaman’s Junagadh inscription
ancient Subject of the Bower Manuscript
modern Indian member at the Vernacular Press Bill debate
culture Ranigumpha Cave
ancient State of the Mesolithic site of Bagor
ancient Neolithic pit-dwellings
ancient Rivers of the Ahar Culture
ancient Which site is Neolithic
ancient Trading site on the Coromandel Coast
ancient Gupta administration
medieval Author of the Rihla
medieval Followers of Basavanna
colonial Industrial Revolution
ancient Locations of Ashokan inscriptions
ancient Meaning of aurei in Roman trade
culture Region of Basohli painting
ancient Why Magadha rose
space Theories of the Earth’s origin
physical Igneous rocks
physical Metamorphic rocks
physical Volcanic cones
physical Mechanical weathering
physical Surface inversion of temperature
species Forest types and their trees
physical North-western Himalayas
physical Types of drought
biodiversity Forest research institutes
resources Black soils
maps River also called Dihang
maps Valley of Shipki La
physical How feldspar turns to clay
biodiversity National parks and states
resources Oldest government coal company
physical Causes of ocean currents
physical Sargasso Sea
physical Types of tide
maps Features of major ports
executive Chief of Defence Staff
security Defence training institutions
parliament Saansad Adarsh Gram Yojana
executive Presidents who had been Vice-President
rights Fundamental Rights
making Amendment procedure in Article 368
judiciary Qualifications of a Supreme Court judge
federal Articles on panchayats
agencies UN peacekeeping
federal Subjects in the State List
federal Special provisions for states in Article 371
executive What the Ministry of Defence runs
executive Governor’s power to appoint
agencies BIMSTEC
modern Facts about national leaders
judgement Acts and their years
bodies National Commission for Backward Classes
judgement Sexual harassment at work law
human Tribes of the Andaman and Nicobar Islands
executive Table of Precedence
agri CSIR’s Smart Village project
trade Support for cotton exporters and textiles
agri Rural skills and other schemes
agri Which scheme is not for farming
biology Traditional medicine summit and Yoga Day
maps Notable bridges
resources Green energy targets of ONGC Green
federal City of the PESA Mahotsav, 2025
agencies Purpose of the Sujalam Bharat App
security Country helped by Operation Sagar Bandhu
trade India-New Zealand trade agreement
trade PM MITRA scheme
other Squash World Cup winners, 2025
security DRDO and Rashtriya Raksha University agreement
other Indian cricketer with a T20 double`,
cds2025b:`world Order of events in India’s foreign relations
bodies First-past-the-post system
federal Special provisions for states in Article 371
parliament Reserved seats in Parliament
federal Subjects in the three lists
making Order of words in the Preamble
parliament Motions in Parliament
duties What Part IV-A covers
maps Countries divided by the Durand Line
modern Order of social movements
world Tashkent Agreement
culture Language outside the Eighth Schedule
ancient Smriti literature
modern First woman Chief Minister
modern First Bharat Ratna and Integral Humanism
other Institutes and their locations
culture Tribal and Buddhist festivals
security Partner in Exercise Maitree
federal Criteria for Special Category Status
modern Founder of the Congress Socialist Party
materials Rule for the direction of induced current
materials Average speed over two halves
materials When momentum is conserved
materials Work done in circular motion
materials Power and time
materials Wavelength of a sound wave
materials What can deflect an X-ray
materials Lenses in an astronomical telescope
materials Why stars twinkle
materials What a Van de Graaff generator makes
materials Metal extracted by electrolysis
materials Properties of graphene
materials Why plastics do not degrade
materials Formula of a carboxylic acid
materials Structure of benzene
agri Nitrogen fertilisers
materials Electrons of transition metals
materials Metal with variable oxidation numbers
materials Gas that smells of rotten eggs
materials Type of chemical reaction
biology Order of animal classification
biology Airborne disease
biology Human blood groups
biology Male reproductive system
biology Parts of the brain
biology What tooth enamel is made of
biology Lining of the small intestine
biology Disaccharides
biology Organelle found in prokaryotic cells
materials Solution with a pH below 7
colonial Bengal under the Permanent Settlement
modern Newspapers and their editors
modern Ghadar Movement
modern Order in which associations were formed
ancient Period of the Kalibangan ploughed field
modern Order of events from 1930 to 1940
ancient Historical places and their finds
medieval Amara-nayaka system
modern Poet of Jhansi ki Rani
culture Ellora
culture State of the Guntupalle caves
culture Ajanta paintings
colonial Translator of Neel Darpan
colonial Leaders and events of the 1857 Revolt
modern Novel with three images of the mother
modern Women achievers in modern India
modern State of the Sanikatta salt works
modern State of the Kalaram temple
modern Movement of Matangini Hazra
ancient Meaning of kopeki
trade Types of firm
trade Sector with higher FDI in the 2025 Budget
trade Smaller product at the same price
agencies India’s innovation and research spending
trade Indian Institute of Entrepreneurship
trade Revenue and capital spending
trade Districts as Export Hubs
other TimTim Tare life skills programme
trade Labour Force Survey, 2023-24
biology Platform for vaccination records
digital Assembly language
digital Uses of software ports
digital Subtraction in two’s complement
digital Logical operators
digital Purposes of a firewall
maps Ocean of the Amsterdam-St. Paul Plateau
maps Cities on the Great Lakes
physical Lines of latitude
resources Elements in the Earth’s crust
physical Islands and tectonic plates
physical Richter scale
physical Glacial troughs
ecosystem Mid-latitude deciduous forests
physical Gases in the atmosphere
physical What shapes planetary winds
physical Water vapour
physical World climate types
physical Climate type described
resources Where cotton textile mills are located
maps Region around Indore
human Class of town with the most urban people
maps Cities off the Golden Quadrilateral
maps Locations of major ports
judgement Which disaster is not atmospheric
judgement National Institute of Disaster Management
materials Nilgiri, Surat and Vaghsheer
judgement Surveys by the statistics ministry
agri Crop insurance schemes
agencies Years in which groupings were formed
other Author of The Art of War
security Military operations not by India
materials Arnala anti-submarine craft
other Pope Leo XIV
maps Dams on the Chenab
other Alcatraz
materials HAMMER, SCALP and BrahMos
agri Genome-edited rice
money Measure of the financial cycle
trade Government initiatives and their aims
trade Scheme behind social mobilisation`,
cds2025a:`physical S-waves
resources Mineral described: green and rich in magnesium
physical Salt weathering
physical Surface inversion of temperature
physical Cloud type described
physical Climate type described
physical Salts in sea water
resources Humus
biodiversity Biosphere reserve across three states
maps Capitals on the Danube
maps Easter Island
species Home of the mountain gorilla
maps Jordan
maps Place near the Pearl River Estuary
maps Australia’s seas and ranges
maps Himalayan chains from north to south
resources Saline soils
maps River of the Salal project
maps Indus tributary from outside the Himalayas
resources Leading bauxite states
materials Mirror that always gives an erect image
materials Rule for a magnetic field around a wire
materials Displacement of a motorcycle
materials Power to lift a mass
materials Gravitation
materials When a body floats
materials Buoyant force on a sphere
materials Power of a bulb at half voltage
materials Lens in a simple microscope
materials Meaning of weight
ancient Three gems of Jainism
ancient Animals on Harappan seals
ancient Earliest of four texts
ancient Contents of Ashoka’s inscriptions
ancient Ajivikas
medieval Use of the stirrup in India
ancient Vedic terms for a craftsman
ancient Names for the bow
medieval What a manjaniq was
medieval Better extraction of indigo
medieval Indian sciences named in the Ain-i Akbari
medieval European arms in India
ancient Date of Katyayana
ancient Rigvedic goddesses
ancient Buddhist goddess Hariti
culture Apabhramsha
medieval Author of the Zainavilas
medieval Amir Khusrau’s praise of India
medieval Work by Rameshwar Bhattacharya
ancient Land outside Ashoka’s empire
materials What isobars share
materials Limits of Rutherford’s model
materials Element with atomic number 11
materials Gas in soft drinks
materials Which substance is a compound
materials Finding from the gold foil experiment
materials Which substance is a metalloid
materials Limits of Dalton’s theory
materials Lewis acids
materials Electrons in simple molecules and ions
trade India’s merchandise exports
markets Project Nexus
money Housing in the consumer price index
trade First Global Capability Centre in India
trade Value chains, trade data and the current account
trade Depreciation and net exports
money Meaning of core inflation
human Programme behind Poshan Bhi Padhai Bhi
trade Meaning of flexi workers
other Integrated teacher training programme
biology Instrument for blood pressure
biology Another name for myopia
biology Rough endoplasmic reticulum
biology Which is not a plant hormone
biology Normal systolic pressure
biology Phylum of sponges
biology Sugars in lactose
biology Isoenzymes
biology Carbon atoms in pyruvate
biology Blind spot of the eye
trade Amendment that brought in GST
agencies UN agency with more than one Nobel Prize
bodies Central Vigilance Commission
agencies International Day of Democracy
federal NITI Aayog’s Governing Council
bodies National Commission for Women
culture Latest language in the Eighth Schedule
parliament State with the most Rajya Sabha seats
world Indus Waters Treaty
duties Education and work in the Directive Principles
rights Meaning of State in Article 12
parliament Parliamentary privilege
parliament Adjournment motion
envlaw Subject of the Kyoto Protocol
modern Who drew the 1947 border
modern Muthulakshmi Reddy
agencies UN body that speaks of minds and peace
maps Ukraine’s neighbours
judiciary Law Commission and the penal code
bodies Backward Classes Commissions
digital Purpose of a firewall
digital Which is not application software
digital Malicious software
digital Meaning of multimedia
digital Feature of artificial intelligence
culture Institution behind Brihattar Bharat
culture Institute of Buddhist studies
judgement Who administers the Nirbhaya Fund
agri Aim of the Paramparagat Krishi Vikas Yojana
executive Year of the Ministry of Cooperation
security Defence ministry’s theme for 2025
markets Open Network for Digital Commerce
other Who the MANAK scheme serves
other Khel Ratna Award, 2024
other Film-maker of Bharat Ek Khoj
world Country of the Order of Mubarak Al-Kabeer
species Country with the bald eagle as national bird
security Partner in Exercise Surya Kiran
culture Moidams and classical languages
space PSLV flights and their missions`,
cds2024b:`agri Plant micronutrients
biology What xylem carries
biology Hormone that slows plant growth
biology Class of biomolecule for starch
ecosystem Features of desert plants
ecosystem Where halophytes grow
biology Parts of a vascular bundle
materials Medium where sound is fastest
biology Organelle that digests foreign matter
biology Where chlorophyll is found
materials Colloids in a liquid
materials Isotopes of chlorine
materials Metals stored under oil
materials Uses of potassium nitrate
materials Why new concrete is kept wet
materials Uses of common gases
materials Trade names and chemical names
materials Glass
materials What sets an element’s chemical nature
materials Bleaching of paper
materials Uses of X-rays
materials Example of convection
materials How a rainbow forms
climate Ozone hole
space ISRO’s missions of 2023
materials Conducting tyres of aircraft
biology Presbyopia
materials Travel time of a sound wave
space Mission Shakti
space Triangle at Lagrange point L4
other Training institutes and their locations
making Flag Code and the state emblem
human National Mission on Sustainable Habitat
judiciary Parts of the Indian legal system
security Vibrant Villages Programme
agencies UN body without a Nobel Prize
citizen Areas outside the Citizenship (Amendment) Act
modern Who described a just society this way
federal Criminal law and civil procedure in the lists
world Order of India-Pakistan agreements
agencies Shanghai Cooperation Organisation
agencies What the Financial Action Task Force is
agencies UN votes that need two-thirds
culture Event that hosted Bharat Parv
rights Who challenged Section 377
federal Special provisions for Mizoram
digital Information Technology Act, 2000
judgement National Recruitment Agency
other Railways’ research wing
parliament Lok Sabha Speakers and their terms
culture Schools of Vedanta
modern Who decided to distribute charkhas
ancient Rigvedic terms for cereals
colonial Widows in the 18th century
medieval Shivaji’s administration
ancient Discovery of Mesolithic rock art
culture Term in stupa decoration
culture Parts of the Sarnath Lion Capital
modern Order of events from 1916 to 1946
medieval People known for matchlocks
culture Chola metal images
making Word for the states in the Draft Constitution
ancient Meaning of antariya
medieval Utpala dynasty of Kashmir
ancient Mauryan officials
colonial Kingdom Dalhousie called a cherry
modern Early censuses
modern Second Round Table Conference and after
modern Cabinet Mission
medieval Titles of three powers
physical Himalayan glaciers and their locations
physical Rivers of India
maps Ports and their functions
physical Cloud that grows into a cumulonimbus
biodiversity Ramsar site outside the union territories
physical Cities Eratosthenes used
physical Creep as a kind of mass wasting
physical Hadley cells
physical Ocean gyres and currents
biodiversity States with the most forest
physical Isobars and pressure gradient
physical Which is not chemical weathering
physical Arc volcanoes
physical S-waves
maps States in the Ganga basin
maps River joined by the Kabini
agri Bajra and ragi
maps Peaks in India
maps River Rhine
maps Antarctica
money Rupee Vostro accounts and insurance measures
trade Government spending and transfers
climate India’s long-term low-emission strategy
trade Focus of the Twelfth Plan
trade Capital account of the balance of payments
trade Atmanirbhar Bharat
trade Firm under perfect competition
federal Taxes outside the shared pool
agencies Human Development Index
trade Price rise with two goods
money Inflation from a price index
human Rangarajan poverty line
money Funds run by the NIIFL
other Whom the Deendayal welfare fund helps
trade Largest revenue spending item
other Badminton Asia Team Championship, 2024
biology Traditional systems of medicine
other NISHTHA
agencies BRICS countries by human development rank
trade Members of EFTA
maps Neighbour of both Russia and Ukraine
climate Railways’ net zero year
human PM-JANMAN
trade Port and shipping initiatives
physical State of the Ghepan Ghat lake
federal State common to three north-east accords
other Best Picture at the 2024 Oscars
judgement First clinic for transgender people
materials INS Tarmugli
envlaw COP28 outcome tied to net zero`,
cds2024a:`ancient Jorwe culture
ancient Madurai under the Pandyas
medieval Sawai Jai Singh’s astronomy
medieval Patron of Man Kautuhal
judgement Sugamya Bharat Abhiyan
modern Programme of the Non-Cooperation Movement
ancient Mauryan state and forest people
medieval Diamond mining in the Sultanate period
space James Webb Space Telescope
materials Subatomic particles
digital Where a qubit is used
biology What Photo 51 shows
materials Mass of the Higgs boson
materials How an atomic clock works
judgement Normative and empirical approaches
judgement Totalitarian regimes
judgement Hard power, globalisation and related ideas
rights Against whom Fundamental Rights are enforced
rights Civil and political rights covenant
rights Right to legal aid
agencies Universal Declaration of Human Rights
agencies UN body with two Nobel Prizes
biology How vaccination protects
biology Human cells without a nucleus
climate Harm from plastics
biology What microbodies contain
biology Antibacterial enzyme in saliva
biology Vegetables that are stems
money Signs of monetary transmission
money Standing deposit facility
money Weights in the wholesale price index
trade What export growth under an FTA depends on
materials Amphoteric oxide
materials Order of octane numbers
materials Reactivity of metals with acid
materials Why methanol is toxic
materials What vinegar is
climate Global dimming
materials Chemical name of cetane
maps Countries of the Arabian Peninsula
maps Antarctica
biodiversity Biosphere reserve across three states
biodiversity Wildlife sanctuaries and states
agri Coconut in Lakshadweep
physical Barrier islands
physical Cloud type described
physical Drainage pattern described
human Gateway cities
culture Chola painting at Thanjavur
colonial Early railways in India
colonial Industry hit hardest by deindustrialisation
modern Early associations before the Congress
space Giant Metrewave Radio Telescope
space First commercial space station
materials Which material is not ferromagnetic
materials Cooling hot rice quickly
envlaw Marrakech Partnership
rights Right to marry by choice
agencies International Court of Justice
space Bhoonidhi Vista
agencies Aims of India’s G20 Summit
biology Virus family behind dengue
biology Source of blood clotting factors
biology What causes the pulse
biology What heat does to egg white
trade GDP deflator
money Price index and inflation
money Foreign exchange reserves
trade Externalities and pollution permits
trade GST amendments
human Tendulkar Committee on poverty
federal Petrol taxes not shared with states
trade What per capita GDP depends on
money What M1 includes
trade National income accounts
trade Effect of a fall in demand
materials Order of atomic radius
materials Catalyst for hydrogenation
materials Compound with the most ionic character
physical Ice-cap climate
colonial Industrial Revolution
physical Insolation
physical River meanders
physical Working out relative humidity
climate Greenhouse gas that lasts longest
physical Köppen’s BW climate
species Who publishes the list of endangered species
maps Route of National Waterway 2
agri Culturable wasteland
physical Speed of the Earth’s rotation
medieval Rana Kumbha of Mewar
medieval Chola king and the Nagapattinam vihara
medieval Poets of Krishnadevaraya’s court
culture Pallava portraits at Mamallapuram
medieval Bhakti poet Namdev
medieval Medicine in medieval India
medieval Virashaivism
culture Founder of Kashmir Shaivism
bodies Scope of the Protection of Human Rights Act
rights Article Ambedkar called the heart and soul
rights Petitioner in the privacy case
making Preamble changes by the 42nd Amendment
federal State powers over farm land
world Venue of the Indian Ocean Conference
judgement Political ideas and thinkers
other Author of Four Stars of Destiny
security Place of Operation Sarvashakti
human Cleanest cities in Swachh Survekshan 2023
materials Assault rifle made by the DRDO
other Sport of Yogesh Singh
culture Gharana of Prabha Atre
security First Indian army chief after independence
digital Army’s secure mobile system
trade RCEP
resources Country of India’s lithium project
agencies Shanghai Cooperation Organisation
other Under-19 cricket World Cup, 2024
other Bharat Ratna
agencies India in the Global Innovation Index, 2023
envlaw Green Credit Initiative`,
apfc2026:`skill Better word: fiduciary
skill Better word: filing
skill Better word: concurrence
skill Better word: limited
skill Better word: attached
skill Linking two sentences: delegating work
skill Linking two sentences: cutting expenses
skill Linking two sentences: air-conditioners in offices
skill Linking two sentences: attitude and ability
skill Linking two sentences: leave and absence
skill Word pair: exemption and deduction
skill Word pair: honorarium and fee
skill Word pair: directives and guidelines
skill Word pair: sabbatical and furlough
skill Word pair: lien and collateral
skill Fill in the blanks: an office order
skill Fill in the blanks: a broken machine
skill Fill in the blanks: rules in the Gazette
skill Fill in the blanks: public management
skill Fill in the blanks: online purchases
ancient Foreign names for India
ancient Site of the thirsty crow pot
ancient Source of the Shvetaketu and Nachiketa stories
colonial Movement of the Azamgarh Proclamation
ancient Place not linked with stupas
modern Congress Socialist Party conference, 1934
modern Painter of the nation as mother
medieval Home country of Francois Bernier
ancient Inscription on a guild of silk weavers
modern Swadeshi and Boycott movements
ancient Jaina goddesses
modern Order of missions and plans before 1947
ancient Women saints of South India
modern Freedom movement in Assam
culture Use of the lost-wax technique
skill Probability with three coins
skill Median with a misprinted value
skill Average weights of four children
skill Share of candidates in a score range
skill Odd word out
skill Counting triangles in a figure
skill Circle inside an equilateral triangle
skill Letter coding
skill Family relations
skill Statements with some and all
skill Conclusions about weather in a place
skill Analogy between word pairs
skill Rice sacks and their cost
skill Properties of a three-digit number
skill Volume of metal in a bowl
labour Meaning of strike in the Industrial Relations Code
labour Decisions of a Grievance Redressal Committee
judgement Who the National Social Assistance Programme helps
labour New name of the factory advice directorate
labour Meaning of aggregator in the Social Security Code
labour ILO convention of June 2026
labour Lay-off in the Industrial Relations Code
labour Disablement in the Social Security Code
duties Article on equal pay for equal work
trade Prime Minister’s Employment Generation Programme
labour e-Shram portal
labour Maternity benefit in the Social Security Code
rights Work, voting and education in the Constitution
judiciary Courts of Record
executive Prime Minister’s duties to the President
federal Articles on panchayats
making Amendments and their subjects
judiciary Court cases and their decisions
making Parts of the Constitution and their subjects
bodies National Commission for Minorities
executive Table of Precedence
judiciary Order of landmark judgments
parliament Who appoints the Estimates Committee chair
judgement Who runs the Institute of Legal Metrology
security India’s nuclear doctrine
federal Which item is not in the State List
parliament Rajya Sabha seats of states
human Maternal and child mortality
agencies World Food Day
resources India’s renewable energy capacity
agencies District SDG index for the north-east
biology Health concerns in the Economic Survey
agencies SDG progress report, 2025
agencies BRICS health meeting, 2026
trade Tax revenue trends in the Budget
other Curriculum in the National Education Policy
trade Current account in the Economic Survey
accounts Qualities of financial statements
accounts Capital expenditure
accounts Accounting Standards
accounts Errors found in last year’s accounts
accounts Commission on net profit
accounts Profit from opening and closing capital
accounts Two methods of depreciation
accounts Audit documentation
accounts When an internal auditor is required
accounts Type of audit opinion
accounts Insurance outside the indemnity principle
accounts Insurance principle on reducing a loss
accounts Trial balance and errors
human Rashtriya Poshan Maah, 2026
other Aim of PM-SETU
judgement Nasha Mukt Bharat Abhiyaan
other Commonwealth Games, 2026
security Partner in Exercise Yudh Abhyas
agencies BRICS and India’s chairship
world India-Sri Lanka ties
judgement Subhash Chandra Bose disaster management award
agencies Host of the SCO summit, 2026
security Lokayan 2026 voyage
digital Memory hierarchy in a computer
digital Network layouts
materials Body that breaks into two equal parts
materials Law shown by breaking down a compound
materials Which changes are chemical
materials Rusting of iron
materials Acidic and basic solutions
biology Cell membrane
biology Plant cells in support and transport
biology Who proposed the five kingdoms`,
apfc2025:`skill Reading passage: African workers, missing words
skill Reading passage: African workers, true statements
skill Reading passage: African workers, why they move
skill Reading passage: African workers, meaning of a phrase
skill Reading passage: African workers, figure of speech
skill Fill in the blank: order of adjectives
skill Fill in the blank: a modal verb
skill Fill in the blank: verb for a plan
skill Fill in the blank: an adverb
skill Fill in the blank: a modal verb
skill Same meaning: cordial
skill Same meaning: impugned
skill Same meaning: egregious
skill Same meaning: apostate
skill Same meaning: corporeity
skill Correct prepositions
skill Correct use of amidst and among
skill Correct use of below, under and beneath
skill Correct use of phrases with put
skill Correct use of phrases with take
colonial Causes of the Gudem risings
colonial Order of tribal and peasant risings
modern Home Rule Movement
modern Peasants in the freedom struggle, 1920-35
culture Natyashastra
ancient Who discovered Bhimbetka’s rock art
culture Order of Indian paintings
culture Temple called the Black Pagoda
ancient Female deities in Mahayana Buddhism
labour Social protection coverage in India
trade How MSMEs are classified
federal Fiscal Health Index, 2025
trade Share of services in the economy
money Pradhan Mantri Mudra Yojana
other NISHTHA and PM POSHAN
biology Bioeconomy and the BioE3 policy
money Early development finance institutions
money What core inflation includes
judiciary Administration of the Supreme Court
judiciary Disputes between states and power to issue writs
bodies Electronic voting machines
parliament National e-Vidhan Application
judgement Who the SMILE scheme helps
bodies Global alliance of human rights institutions
making Parts of the Constitution and their subjects
federal Members of the GST Council
judgement Appointments under the RTI Act
federal Law-making power of Parliament
judiciary Contempt power and advisory jurisdiction
duties What the Directive Principles cover
materials Full form of AWACS
materials Frequency for jamming drones
space How GPS finds a location
biology What fills the pleural cavity
biology Fatty acids
climate What forms photochemical smog
materials Chemical known as carbolic acid
materials Commercial use of amines
digital What ChatGPT is based on
digital Processor preferred for AI
digital Full form of SSL
digital Solid state drives
digital Permanent memory of a computer
climate Effect of thawing permafrost
materials Hardness of water
skill Two candles burning at different speeds
skill Ratio of products of primes
skill Ticket prices in a hall
skill Digits in a large power
skill Shares and time in a business
skill Persons painting walls
skill Day of the week on a date
skill Two trains that meet
skill Percentages of two numbers
skill Successive discounts
skill Three numbers in equal steps
skill Missing term in a letter-number series
skill Counting three-digit numbers
skill Mean and median of scores
skill Probability with two dice
labour Schemes under the provident fund law
labour Co-operatives outside the provident fund law
labour ESI contributions on a wage
labour Benefits under the ESI Act
labour Payment of Wages Act
labour Deductions allowed from wages
labour Injury class for the loss of one eye
labour Compensation for a fatal mine accident
labour Case that set the triple test of industry
labour Public utility services
labour Who must give six weeks’ notice
labour When gratuity is payable
labour Rights of a registered trade union
labour When 26 weeks of maternity benefit is refused
labour Nursing breaks after delivery
accounts Rule behind valuing stock at the lower figure
accounts Fundamental accounting assumptions
accounts Revenue expenditure
accounts Asset treated as an expense
accounts Reserves
accounts Trial balance and suspense account
accounts Balances and account types
accounts Operating profit
accounts Costs left out of inventory
accounts Entry for rent received in advance
accounts Insurance principle on reducing a loss
accounts Contract that is not of indemnity
accounts Audit documentation
accounts Purpose of vouching
accounts Purpose of verification in auditing
culture Dance form of Jatin Goswami
agencies Who gives the Dag Hammarskjöld medal
space SpaceX, Falcon and Dragon
other FIFA World Cup, 2026
world Phone call that removed Thailand’s leader
labour SPREE scheme, 2025
trade Ministry of Zero Defect, Zero Effect
labour Recent steps by the EPFO
labour Employment Linked Incentive scheme
agencies Currency swap framework for a regional bloc`,
apfc2023:`skill Put sentence parts in order
skill Put sentence parts in order
skill Put sentence parts in order
skill Put sentence parts in order
skill Put sentence parts in order
skill Same meaning: platitudes
skill Same meaning: disinterested
skill Same meaning: derelict
skill Same meaning: serendipitous
skill Same meaning: complacency
skill Reading passage: millets, meaning of a phrase
skill Reading passage: millets, reason for decline
skill Reading passage: millets, value-added products
skill Reading passage: millets, local milling
skill Reading passage: millets, higher yield
skill One word: too great for words
skill One word: poverty-stricken
skill One word: speeches that ignite passions
skill One word: limited to local issues
skill One word: dropping steeply
ancient Archaeologists and their work
ancient Why Magadha rose
culture Kailashanatha temple at Ellora
ancient Ancient pottery
culture Terms of ancient architecture
labour Time limit for compensation cases
labour Co-operatives and the provident fund law
labour Who decides on disablement under the ESI Act
labour Compensation for total disablement
labour Joining the provident fund law by choice
labour Order in which trade union federations formed
labour ILO core convention India has not ratified
labour Recognising a negotiating union
labour Registration of trade unions
labour Nature of the right to strike
skill Two chords of a circle
skill Mean weights of friends
skill Seating in a row
skill Height of a tower
skill Marks in a multiple-choice paper
accounts Insurance claim on burnt machinery
accounts Fundamental accounting assumptions
accounts Error a trial balance does not show
accounts Reserves
accounts Errors of commission
digital Operator for a structure’s element
digital Programming languages
digital Links inside an HTML page
digital Operating system for timed events
digital Hexadecimal to decimal
materials Combining two lenses
materials Inelastic collisions
materials Distance covered by a speeding-up train
materials Image in a concave mirror
climate Main cause of ocean acidification
executive Governor’s ordinances
judiciary Curative petition
trade Department of Economic Affairs
federal District and Metropolitan Planning Committees
biology Aims of BIRAC
biology Who set the public health spending target
ancient Pearls in the Arthashastra
medieval Dynasties and kings of Vijayanagara
medieval Site of the Eastern Chalukya capital
medieval First elected Pala king of Kamarupa
modern INA posting of an Odisha freedom fighter
labour Trade unions and political parties
labour Law with an expert committee
labour Third Schedule of the Factories Act
labour Notice before surveying a mine
labour How long wage records are kept
skill Pouring water between bowls
skill Circle through three points
skill Probability of an even value
skill Roots of a quadratic equation
skill Ages of a father and son
accounts Concept behind valuing assets
accounts Bad debts and provisions
accounts Choosing accounting policies
accounts Value of stock from given data
accounts Capital expenditure
digital Correct IP addresses
digital Links in a mesh network
digital Octal to binary
digital Command to check a hard disk
digital Register that holds the next address
climate Industry that makes river water acidic
materials Which substance is not a soap
biology Layers of the eyeball
materials Oxidation in the making of water
biology Hanging roots of a banyan
federal Thungon Committee on local government
biology Purpose of eSanjeevani
federal Fifteenth Finance Commission’s local grants
federal State Finance Commission
envlaw Ministry that regulates the CAMPA fund
labour Bonus on a minimum wage
labour End of conciliation proceedings
labour Law on compensation for unfit workers
rights Article that bars child labour in factories
duties Wage named in Article 43
skill Mixing oil and water
skill Melting a disc into another
skill Company earnings data: growth over years
skill Company earnings data: largest relative rise
skill Company earnings data: smallest rise
accounts Provision for falling investments
accounts What an audit does not cover
accounts What sets the scope of an audit
accounts Type of account goodwill is
accounts Subrogation in insurance
parliament Spending charged on the Consolidated Fund
human Population change and development
human Approaches to human development
trade Globalisation
agri India’s milk production
agencies G20
materials Nobel Prize in Chemistry, 2022
trade What a unicorn startup is
other Santosh Trophy, 2023`
};
const XASKED=XP.flatMap(p=>PYQX[p.k].split('\n').map((l,i)=>{const k=l.indexOf(' ');return {p,n:i+1,t:l.slice(0,k),h:l.slice(k+1)}}));
const xOn=id=>XASKED.filter(a=>a.t===id);
/* A list by paper, newest first */
const xPapers=(a,h='h4')=>XP.filter(p=>a.some(x=>x.p===p)).map(p=>`<${h} style="margin-top:16px">${p.n} <a class="note" href="${p.u}">Official paper (PDF)</a></${h}><ul>${a.filter(x=>x.p===p).map(x=>`<li><span class="note">Q${x.n}</span> ${x.h}</li>`).join('')}</ul>`).join('');
/* A topic's questions, one folded list for each exam */
const xTopic=id=>{const a=xOn(id);return Object.keys(XE).map(e=>{const b=a.filter(x=>x.p.e===e);return b.length?`<details><summary>${XE[e].n}: ${b.length} question${b.length>1?'s':''}</summary>${xPapers(b,'h3')}</details>`:''}).join('')||'<p>None of the papers we sorted had a question on this topic.</p>'};
/* Questions close to a news story, by the same rule as related() in pyq.js */
const relatedX=(n,max=5)=>{const now=CONCEPTS.filter(p=>p.test(plain(n.h+'. '+n.sum)));
return now.length?XASKED.filter(a=>!XT[a.t]).map(a=>({...a,s:2*now.filter(p=>p.test(a.h)).length+(n.t.includes(a.t)?1:0)})).filter(a=>a.s>1).sort((a,b)=>b.s-a.s||b.p.y-a.p.y).slice(0,max):[]};
const xStory=n=>{const a=relatedX(n);return a.length?`<h3 style="margin-top:20px">In other UPSC exams</h3><ul>${a.map(x=>`<li>${x.h} <span class="note"><a href="${x.p.u}">${x.p.n}, Q${x.n}</a></span></li>`).join('')}</ul>`:''};

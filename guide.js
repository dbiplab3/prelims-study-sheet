/* Facts for the study guide, syllabus and past-paper pages. Used only by build.js.
   CUTS for 2022 to 2025 were read from UPSC's own cut-off PDFs on 27 December 2026. UPSC's archive had no 2021 file that day. */
const SYL=[
['Current events of national and international importance',['int'],'News of the last 12 to 18 months: bodies, reports, summits, places and laws.'],
['History of India and Indian National Movement',['his'],'Ancient, medieval and modern history, with art and culture.'],
['Indian and World Geography: Physical, Social, Economic Geography of India and the World',['geo'],'Climate, landforms, rivers, resources, people and maps.'],
['Indian Polity and Governance: Constitution, Political System, Panchayati Raj, Public Policy, Rights Issues, etc.',['pol'],'Articles, Parliament, courts, federal relations, local bodies and constitutional offices.'],
['Economic and Social Development: Sustainable Development, Poverty, Inclusion, Demographics, Social Sector Initiatives, etc.',['eco'],'Banking, budget, trade, farming, markets, schemes and population.'],
['General issues on Environmental ecology, Bio-diversity and Climate Change that do not require subject specialisation',['env'],'Ecology, species, protected areas, treaties, laws and pollution.'],
['General Science',['sci'],'Basic biology, physics and chemistry, plus space, computing, health and defence technology.']];
const SYL2=[['Comprehension','c'],['Interpersonal skills including communication skills',''],['Logical reasoning and analytical ability','r'],['Decision making and problem solving',''],['General mental ability','r'],['Basic numeracy: numbers and their relations, orders of magnitude, etc. (Class X level)','n'],['Data interpretation: charts, graphs, tables, data sufficiency, etc. (Class X level)','n']];
/* Commonly used books, by subject. They are paid books and we earn nothing from them. */
const BOOKS={pol:'Indian Polity by M. Laxmikanth',eco:'Indian Economy by Ramesh Singh, or Indian Economy by Nitin Singhania',env:'Environment by Shankar IAS Academy',his:'A Brief History of Modern India by Rajiv Ahir (Spectrum); Indian Art and Culture by Nitin Singhania',geo:'Certificate Physical and Human Geography by G. C. Leong, with a school atlas',sci:'No single book. Read the NCERTs and follow the science behind the news',int:'No single book. One newspaper, plus our news pages and monthly magazine'};
const U=PDF;
const CUTS=[[2025,'92.66','89.34','92.00','84.00','82.66',U+'07/civil-services-examination-2025-1.pdf'],[2024,'87.98','85.92','87.28','79.03','74.23',U+'05/civil-services-examination-2024.pdf'],[2023,'75.41','68.02','74.75','59.25','47.82',U+'07/civil-services-examination-2023-1.pdf'],[2022,'88.22','82.83','87.54','74.08','69.35',U+'07/civil-services-examination-2022-1.pdf'],[2021,'87.54','80.14','84.85','75.41','70.71','']];
/* General studies papers of other UPSC exams, on UPSC's site: [name, link] */
const OTHER=[['CAPF (Assistant Commandants) 2026, General Ability and Intelligence','07/QP-CAPF-Exam-2026-GENERAL-ABILITY-AND-INTELLIGENCE-200726.pdf'],['CDS (I) 2026, General Knowledge','07/QP-CDS-I-26-GENERAL-KNOWLEDGE-130426.pdf'],['CDS (II) 2026, General Knowledge','09/QP-CDSE-II-26-GENERAL-KNOWLEDGE-140926.pdf']].map(([n,u])=>[n,U+u]);

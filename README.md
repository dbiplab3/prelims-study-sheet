# Prelims study sheet

**Open the website: https://dbiplab3.github.io/prelims-study-sheet/**

A study site for the UPSC Civil Services Prelims (General Studies Paper 1): original practice questions, past-paper patterns, news breakdowns and a reading room. The app is static. When it is published, `build.js` also writes a plain page for every subject, topic and news story, a monthly magazine from `news.json`, and the study guide, so that search engines can read them. Not affiliated with UPSC.

- `index.html`, `app.js`: page, styles and views
- `polity.js`, `more.js`, `deep.js`: topics, questions, pattern data and the guide
- `bank.js`: 150 questions in three fixed 50-question practice papers
- `bank2.js`: 710 more questions, 700 of them in practice papers 4 to 17
- `notes.js`: revision notes for every topic and the quick tables
- `csat.js`, `csat-test.js`: the CSAT practice paper, and its clock and marking
- `guide.js`: syllabus, books and cut-offs for the study guide pages
- `pyq.js`: past-paper links, a topic and theme for each of 1,000 past questions, and the concepts that link them to news
- `pyqx.js`: the same index for 1,705 questions from 14 CAPF, CDS and APFC papers
- `magazine.js`, `magazine-view.js`: extra material for December 2026 (later stories carry theirs in `news.json`), and the folding stories of an issue
- `library.js`: the study library and the one-year plan (links to NCERT and official sources)
- `news.json`: news stories, their questions and the reading room
- `exams.json`: UPSC exam dates, taken only from upsc.gov.in
- `pastq.py`: searches the past-question themes, for the daily agent
- `UPDATER.md`: rules for the AI agent that updates `news.json` and `exams.json` every morning
- `build.js`: writes the search-friendly pages and `sitemap.xml` into `_site` (run `node build.js`). Nothing in `_site` is edited by hand
- `feedback.js`: which Google Form receives feedback. The form must not collect email addresses
- `analytics.js`: visit counts with Google Analytics, only after a visitor accepts
- `check.py`: checks both files before anything goes live
- `.github/workflows/publish.yml`: merges a checked update and publishes to GitHub Pages

To undo a bad news update, open the commit on GitHub and choose Revert.

The answers and news breakdowns have not been reviewed by a subject expert.

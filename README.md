# Prelims study sheet

A study site for the UPSC Civil Services Prelims (General Studies Paper 1): original practice questions, past-paper patterns, news breakdowns and a reading room. It is a static site with no build step. Not affiliated with UPSC.

- `index.html`, `app.js`: page, styles and views
- `polity.js`, `more.js`, `deep.js`: topics, questions, pattern data and the guide
- `bank.js`: 150 questions in three fixed 50-question practice papers
- `library.js`: the study library and the one-year plan (links to NCERT and official sources)
- `news.json`: news stories, their questions and the reading room
- `exams.json`: UPSC exam dates, taken only from upsc.gov.in
- `UPDATER.md`: rules for the AI agent that updates `news.json` and `exams.json` every morning
- `check.py`: checks both files before anything goes live
- `.github/workflows/publish.yml`: merges a checked update and publishes to GitHub Pages

To undo a bad news update, open the commit on GitHub and choose Revert.

The answers and news breakdowns have not been reviewed by a subject expert.

# Prelims study sheet

A study site for the UPSC Civil Services Prelims (General Studies Paper 1): original practice questions, past-paper patterns, news breakdowns and a reading room. It is a static site with no build step. Not affiliated with UPSC.

- `index.html`, `app.js`: page, styles and views
- `polity.js`, `more.js`, `deep.js`: topics, questions, pattern data and the guide
- `library.js`: the study library, the one-year plan and UPSC exam dates (links to NCERT and official sources)
- `news.json`: news stories, their questions and the reading room
- `UPDATER.md`: rules for the AI agent that updates `news.json` every morning
- `check.py`: checks `news.json` before anything goes live
- `.github/workflows/publish.yml`: merges a checked update and publishes to GitHub Pages

To undo a bad news update, open the commit on GitHub and choose Revert.

The answers and news breakdowns have not been reviewed by a subject expert.

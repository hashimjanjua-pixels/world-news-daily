# World News Daily

This static site displays headlines from public RSS feeds. GitHub Actions runs
every 30 minutes, asks OpenAI to produce short, factual summaries, and commits
the refreshed `news.json` file. GitHub Pages serves the site and feed.

## Enable live AI summaries

1. Create an OpenAI API key in your OpenAI account. API usage may incur charges.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions**.
3. Select **New repository secret** and add:
   - Name: `OPENAI_API_KEY`
   - Secret: your OpenAI API key
4. Open **Actions → Update live news → Run workflow** to create the first feed.
5. The schedule then refreshes the feed every 30 minutes.

Keep the API key only in GitHub Actions Secrets. Never put it in `index.html`,
`news.json`, or any other public file. Article titles and descriptions from RSS
feeds are sent to OpenAI to generate summaries.

The page uses its built-in sample headlines until the first `news.json` feed is
published.

# World News Daily

This static site displays source-linked headlines, plain-language AI explainers,
publisher-provided images and video links, and live broadcasts from official
YouTube news channels. GitHub Actions can refresh the RSS feed every 30 minutes
and ask OpenAI for neutral summaries and explainers. GitHub Pages serves the
site and `news.json`.

The browser never receives an API key. Live broadcast embeds use YouTube's
privacy-enhanced domain and load only when brought into view. Story video links
point to source videos when an RSS feed provides one; otherwise they open a
YouTube search for related coverage.

## Enable live AI summaries

1. Create an OpenAI API key in your OpenAI account. API usage may incur charges.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions**.
3. Select **New repository secret** and add:
   - Name: `OPENAI_API_KEY`
   - Secret: your OpenAI API key
4. Open **Actions → Update live news → Run workflow** to create the first feed.
5. The workflow then refreshes the feed every 30 minutes.

Keep the API key only in GitHub Actions Secrets. Never put it in `index.html`,
`news.json`, or any other public file. Article titles and descriptions from RSS
feeds are sent to OpenAI to generate summaries and explainers. API usage may
incur charges.

The page uses its built-in sample headlines if `news.json` is missing or
unavailable. The current published stories remain available until a refreshed
feed is successfully committed.

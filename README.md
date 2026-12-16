# World News Daily

This static site displays source-linked headlines, concise summaries, optional
plain-language context, publisher-provided images and video links, and live
broadcasts from official YouTube news channels. Filters include All News,
Politics, Business, Tech, region, and source. Readers can search stories and
save them locally in their browser. The installable PWA caches the site and
news feed for return visits; saved story text remains on that device. External
images, video, and source links still require a connection.

GitHub Actions refreshes the RSS feed
every 15 minutes using general news feeds and dedicated BBC Politics, Business,
and Technology feeds. The page checks for new feed data every minute, while the headline ticker advances once per second. GitHub Pages serves the site and `news.json`.

Without an `OPENAI_API_KEY`, the updater uses publisher-provided RSS summaries. To enable AI-generated summaries instead, configure the GitHub Actions secret. The browser never receives an API key. Live broadcast embeds use YouTube's
privacy-enhanced domain and load only when brought into view. Story video links
point to source videos when an RSS feed provides one; otherwise they open a
YouTube search for related coverage.

## Optional AI summaries

1. Create an OpenAI API key in your OpenAI account. API usage may incur charges.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions**.
3. Select **New repository secret** and add:
   - Name: `OPENAI_API_KEY`
   - Secret: your OpenAI API key
4. Open **Actions → Update live news → Run workflow** to create the first feed.
5. The workflow then refreshes the feed every 15 minutes.

Keep the API key only in GitHub Actions Secrets. Never put it in `index.html`,
`news.json`, or any other public file. Article titles and descriptions from RSS
feeds are sent to OpenAI to generate concise summaries and optional context.
The updater avoids filler and does not add a generic significance statement.
API usage may incur charges.

The page uses its built-in sample headlines if `news.json` is missing or
unavailable. The service worker keeps a recent feed copy for offline visits.
The current published stories remain available until a refreshed feed is
successfully committed.

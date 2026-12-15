# Building localized search pages

Run `node scripts/build-seo.js` from the repository root after changing the
home template, translations, clock page generator, or tool page markup.

The build writes localized home pages, clock pages, tool widgets and the
sitemap in that order. Other tool guides are maintained as HTML files.
The enhancement step can be run again without adding a second widget.

Each tool page uses the existing `js/app.js` implementation. Clock and alarm
pages use the device time zone. Keep the canonical URL and reciprocal
language links on each page when editing its copy.

Run `node scripts/check-seo.js` after building to check the local HTTP server,
legacy redirects, missing pages, and every sitemap URL's canonical and robots
metadata. The server redirects `www.clockdodo.com` to the canonical host.
Configure HTTPS and preserve the original Host header at the reverse proxy,
or configure the equivalent permanent redirect at the edge.

After publishing, inspect representative URLs in Search Console and compare
clicks, impressions and position by page and query. The build does not
measure rankings or submit URLs to Google.

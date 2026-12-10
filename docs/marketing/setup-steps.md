# Setup steps before the first post

These steps need the founder's own accounts, so the founder does them. Each takes 5 to 15 minutes. They are phase 0 of the [marketing plan](https://claude.ai/artifact/W7aEbp1PAb4HzeJEPXcAMv).

## 1. Google Search Console (shows which searches bring students)

1. Go to <https://search.google.com/search-console> and sign in with the Google account Neponix will use long term (not a personal one, if possible).
2. Add a property of type **Domain** and enter `neponix.com`.
3. Google shows a TXT record such as `google-site-verification=…`. In Namecheap, open **Domain List → neponix.com → Advanced DNS → Add new record**, choose **TXT Record**, host `@`, and paste the value. Save.
4. Back in Search Console, press **Verify**. If it fails, wait 30 minutes for DNS to update and try again.
5. Open **Sitemaps** and submit `https://neponix.com/sitemap.xml`. It lists three sitemaps (pages, topics, files).
6. After a week, open **Performance → Search results** each Monday for the weekly review: clicks, impressions, and the top searches.

## 2. Bing Webmaster Tools

1. Go to <https://www.bing.com/webmasters> and choose **Import from Google Search Console**. This copies the verified site and the sitemaps in one step.
2. Neponix already supports IndexNow for Bing (D-137). Check that `INDEXNOW_KEY` is set in the server's `deploy/.env.production`; if it is empty, IndexNow is off.

## 3. Social accounts (same name everywhere)

Use the handle `neponix` on each platform, or `neponix.np` / `neponixnepal` if it is taken, and the same handle on all of them.

| Platform | Account type | Profile line | Link in bio |
|---|---|---|---|
| TikTok | Business | Free SEE and NEB notes, practice and solved model papers | tagged link from [link-tags.md](link-tags.md) |
| YouTube | Channel (for Shorts) | Free SEE and NEB practice. One topic a day. | same |
| Facebook | Page, category Education | Free notes, practice and model papers for Class 10, 11 and 12 | page button "Learn more" |
| Instagram | Professional, Education | same as TikTok | same |
| Telegram | Public channel `t.me/neponix` | One free resource a day | pinned post |

- Profile picture: the Neponix mark, dark on white (`apps/student/public/favicon.svg`). No blue background (founder's rule).
- Turn on two-step verification for every account, and keep the recovery codes somewhere safe. A stolen page would be hard to recover.

## 4. Before printing

- Print `print/poster.pdf` on A3 and `print/teachers.pdf` on A4. Both are set to print at full size with no margins added; choose "Actual size" in the print dialog.
- Scan both QR codes with a phone before printing many copies.

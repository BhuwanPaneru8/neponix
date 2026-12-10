# Link tags

Every link we post carries three tags, so the Monday review can tell which channel brings learners who actually practise. The goals are in the [marketing plan](https://claude.ai/artifact/W7aEbp1PAb4HzeJEPXcAMv).

`https://neponix.com/<page>?utm_source=<source>&utm_medium=<medium>&utm_campaign=<campaign>`

## Values

| Tag | Values | Notes |
|---|---|---|
| `utm_source` | `tiktok`, `youtube`, `facebook`, `instagram`, `telegram`, `viber`, `whatsapp`, `poster`, `teachers`, `ambassador-<name>`, `teacher-<name>`, `press-<outlet>` | Lowercase, no spaces. Personal sources use a short first name or school, never a phone number |
| `utm_medium` | `video`, `post`, `bio`, `group`, `print`, `referral`, `paid` | `paid` only on boosted posts |
| `utm_campaign` | `see-2083` (whole season), or `see-week-<n>` for a weekly push, `neb-2083` after SEE | One campaign per week keeps the review simple |
| `utm_content` (optional) | the video or post slug, for example `cmath-ms1-q5` | Use it when two posts in one week link to the same page |

## Ready-made links

| Use | Link |
|---|---|
| Poster QR code | `https://neponix.com/?utm_source=poster&utm_medium=print&utm_campaign=see-2083` |
| Teacher one-pager QR code | `https://neponix.com/?utm_source=teachers&utm_medium=print&utm_campaign=see-2083` |
| TikTok bio | `https://neponix.com/?utm_source=tiktok&utm_medium=bio&utm_campaign=see-2083` |
| YouTube channel and video descriptions | `https://neponix.com/model-papers?utm_source=youtube&utm_medium=video&utm_campaign=see-2083` |
| Facebook page button | `https://neponix.com/?utm_source=facebook&utm_medium=bio&utm_campaign=see-2083` |
| Instagram bio | `https://neponix.com/?utm_source=instagram&utm_medium=bio&utm_campaign=see-2083` |
| Telegram channel posts | `https://neponix.com/<page>?utm_source=telegram&utm_medium=post&utm_campaign=see-week-<n>` |

## Rules

- Tag every link we post ourselves. Don't tag links in replies that look like spam; plain `neponix.com` there is fine.
- Never put personal data in a tag.
- Keep the poster and one-pager tags unchanged after printing; the QR codes in `print/` encode them.
- Tags only tell us where a visit came from. Whether it led to practice is read from the Neponix database in the weekly report. Check first what the server already records from these tags before building anything new.

# Winx

[![Winx](public/images/screenshot.jpg)](https://winx-cloudflare.gallop.software)

A calm, fast publication for writers who already love the WordPress editor. Write in WordPress as you always have, and your readers get a modern site with comments, a newsletter and full-text search.

**Demo:** [winx-cloudflare.gallop.software](https://winx-cloudflare.gallop.software)  
**Repository:** [github.com/gallop-software/winx](https://github.com/gallop-software/winx)  
**Category:** Headless WordPress Blog Template  
**Type:** Website  
**Stack:** Next.js, WordPress  
**Style:** Editorial, Minimal, Light  
**Industry:** Blog, Creative  
**License:** MIT

## Pages

- [Essays](https://winx-cloudflare.gallop.software/essays/)
- [Article](https://winx-cloudflare.gallop.software/2026/04/the-series-a-story-starts-before-the-seed-metrics-look-good/)
- [About](https://winx-cloudflare.gallop.software/about/)
- [Contact](https://winx-cloudflare.gallop.software/contact/)

## Why Winx

WordPress is a fine place to write and a hard place to be fast. Winx keeps the half you like. Your posts, pages, members and comments stay in WordPress, and a separate site shows them to readers without a theme or a page builder in the way.

The design gets out of the way too: one column to read, the menu on the left, your archive and your introduction on the right. It suits essayists, journalists, newsletters and company blogs, above all the ones with years of posts they do not want to move.

> Keep writing where you write. Change what your readers see.

## Features

- **Your WordPress, unchanged**: the same editor, users and posts, with a new site in front of them
- **Made for reading**: quiet type, one clear column and a menu that stays in reach
- **Search every word**: readers search the full text of every post as they type
- **Comments and members**: threaded comments, sign-up, profiles and password reset, all kept in WordPress
- **Newsletter built in**: confirmed sign-up, and send any post to your list with opens, clicks and bounces
- **Numbers without trackers**: page views, readers, places and referrers, with no third-party script
- **Likes and shares**: counted on every post, with no account needed
- **Built to be found**: structured data, sitemaps and a feed, made from what you publish
- **Made for AI**: clear rules in the code keep Gallop on your design, page after page

## Built to be found

Years of writing are worth something in search. Winx keeps the addresses your posts already have and gives each one the best chance of being read.

| What is in place | Why it matters |
|---|---|
| **The addresses you have** | Common WordPress links keep working or lead to the right page, so a move does not lose your readers |
| **Structured data on every page** | Articles, authors, categories and breadcrumbs are labelled for Google and AI assistants |
| **Content in the HTML** | Crawlers that never run JavaScript still read every post |
| **Archives for everything** | Category, tag, author and date pages, each with its own title |
| **Sitemaps and a feed** | Posts, pages, authors, categories and tags are listed as you publish |
| **Saved pages** | A page is kept ready close to the reader and refreshed when the post changes |

No template can promise you a ranking. This one makes sure nothing in the code holds you back, so your writing can do its work.

## Everything a publication needs

- **Home**: a featured essay, then the newest writing
- **Archive**: every essay, grouped by subject
- **Articles**: galleries, quotes, tables, audio and video from the WordPress editor
- **Readers**: accounts, comments, likes and a newsletter
- **A toolbar for you**: sync posts, send email, and see your numbers from the site itself
- **Visit reports**: an email each time a visitor signs up or writes to you, with what they read first

The demo has a button called **Try the admin toolbar**. It opens the real toolbar with made-up numbers, so you can see all of it before you install anything.

## Make it yours with AI

Open the project in [Gallop](https://gallop.software) and say what you want. Start here:

```prompt
Set this up for my WordPress site at example.com. Follow the setup guide, tell me
what to click in WordPress, and stop when you need a key from me.
```

```prompt
Make this publication mine. It is called Slow Garden and it is about growing food
in small spaces. Change the name, colors, introduction and about page.
```

```prompt
Add a newsletter sign-up under every essay, and a short thank-you page after it.
```

```prompt
Group my archive by season instead of by category, using the date of each post.
```

Gallop does well here because the project tells it how. The rules are written down in the project and checked automatically, so the tenth page matches the first.

## Get started

1. [Download Gallop](https://gallop.software/download), free for Mac and Windows
2. Open **Actions**, choose **Winx** and use the template
3. Give Gallop the address of your WordPress site, and ask it to set everything up

You need a WordPress site you can administer, with the free [Gallop WP](https://gallop.software/headless-wordpress) plugin, and a Cloudflare account. Winx runs on Cloudflare, which holds its database, page cache and email. [The setup guide](_scripts/setup-guide.md) covers every step, from the first run to a live site.

"Founder Notes" is a made-up publication, and so are its editor, its readers and what they say. Replace them with your own before you launch.

## Technologies

### Frontend (Runtime)

A current, widely used stack, so any developer or AI can pick it up.

- **Next.js** `16.2` - the framework
- **React** `19` - the interface
- **Tailwind CSS** `4.2` - the styling
- **TypeScript** `5` - safer changes
- **html-react-parser** `6.0` - turns WordPress content into the site's own components
- **Prisma** `7.10` - the database
- **Headless UI** `2.2` - accessible menus and dialogs
- **Framer Motion** `12.38` - animation

### Hosting

- **WordPress** on any host, for writing
- **Cloudflare Workers** through OpenNext, with D1, KV and Queues
- **Cloudflare Email Service** for the contact form and newsletter

## License

MIT. Use it for your own publication or your clients' sites. See [LICENSE](LICENSE).

Made by [Gallop](https://gallop.software): [Chris Baldelomar](https://github.com/webplantmedia), [Niel Wostan](https://github.com/NielWostan) and [Rabpreet Singh](https://github.com/Rabpreet1233).

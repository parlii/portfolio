# divesh.dev

Source for my personal portfolio and blog, live at [divesh.dev](https://divesh.dev).

Built with [Gatsby](https://www.gatsbyjs.com/) and [Tailwind CSS](https://tailwindcss.com/), deployed on [Vercel](https://vercel.com/).

## Running locally

Requires Node 22.

```sh
npm install
npm run dev      # dev server at http://localhost:8000
npm run build    # production build in public/
npm run serve    # serve the production build
npm run format   # run Prettier
```

## Updating content

| What                                           | Where                                |
| ---------------------------------------------- | ------------------------------------ |
| Bio, projects, custom GPTs, experience, skills | `siteMetadata` in `gatsby-config.js` |
| Resume                                         | `static/Divesh_Rizal_Resume.pdf`     |
| Profile photo                                  | `static/profile-succulent.jpg`       |
| Blog posts                                     | `content/blog/<slug>/index.md`       |

Keep the resume filename the same, since the site header links to it directly.

Blog posts are Markdown with this frontmatter, and are published at `/blog/<slug>/`:

```md
---
title: Post title
date: '2026-01-31T12:00:00.00Z'
description: Short summary shown on the home and blog pages
---
```

## Deploying

Pushing to `master` deploys to production on Vercel.

## Credits

Based on the [Devfolio](https://github.com/RyanFitzgerald/devfolio) template by Ryan Fitzgerald. [MIT licensed](LICENSE.md).

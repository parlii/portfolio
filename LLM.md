# Project notes for AI assistants

Personal portfolio and blog for Divesh Rizal, live at https://divesh.dev. See `README.md` for commands, content locations and deployment.

- Gatsby 5 with React 18 and Tailwind CSS 1.x, so newer Tailwind classes are not available.
- Page content comes from `siteMetadata` in `gatsby-config.js`. New metadata fields also need adding to the page query in `src/pages/index.jsx`.
- Keep the experience and skills sections in sync with `static/Divesh_Rizal_Resume.pdf`.
- `src/pages/` holds the home, blog index and 404 pages; `src/templates/blog-post.jsx` renders posts.

module.exports = {
  siteMetadata: {
    siteUrl: `https://divesh.dev`,
    name: 'Divesh Rizal',
    title: `Divesh | Senior Software Engineer`,
    description: `Senior Software Engineer focused on applied AI: agents, LLM gateways, MCP integrations and evals.`,
    github: `https://github.com/parlii`,
    linkedin: `https://www.linkedin.com/in/divesh-rizal`,
    about: `Senior Software Engineer with 9+ years of experience shipping production systems, now focused on applied AI. Strong in systems design, AWS/GCP, Kubernetes and mentoring.`,
    projects: [
      {
        name: "Parlii's Marketplace",
        description:
          'Claude Code plugins for personal productivity: Reflect coaches you on how you work, and Run Experiment tests ideas before you build them',
        link: 'https://github.com/parlii/marketplace',
      },
      {
        name: 'Nepali English Interpreter',
        description:
          'An AI based interpreter that translates between Nepali and English',
        link: 'https://live.rjinterpreting.com/',
      },
      {
        name: 'Bitly AI Chatbot',
        description:
          'An LLM based chatbot with function calling to support shortening links, fetching metrics, and more',
        link: 'https://chauncey.vercel.app',
      },
      {
        name: 'Reverse Lookup',
        description: 'Reverse lookup a word from a given description',
        link: 'https://reverse-lookup.vercel.app/',
      },
      {
        name: 'Bitly Card',
        description:
          'A beautiful short link card generator with multiple themes',
        link: 'https://bitly-card2.vercel.app/',
      },
    ],
    customGPTs: {
      created: [
        {
          name: 'Thoughtful Engineer',
          description:
            'Reviews messages (PR comments, slack messages, etc) and provides feedback for better communication',
          link:
            'https://chatgpt.com/g/g-67ddbd40b1d48191ba9799d14b11520c-thoughtful-engineer',
        },
      ],
    },
    experience: [
      {
        name: 'Zoox',
        description: 'Senior Software Engineer, July 2025 - Present',
        link: 'https://zoox.com/',
      },
      {
        name: 'Bitly',
        description: 'Senior Software Engineer, December 2021 - July 2025',
        link: 'https://www.bitly.com',
      },
      {
        name: 'Pegasystems',
        description: 'Systems Architect, July 2017 - December 2021',
        link: 'https://www.pega.com/',
      },
    ],
    skills: [
      {
        name: 'AI & LLM',
        description:
          'Pydantic AI, MCP, LiteLLM, AWS Bedrock, Anthropic API, RAG, Agent evals, Claude Code',
      },
      {
        name: 'Languages & Frameworks',
        description:
          'Python, Go, TypeScript, JavaScript, FastAPI, React, Next.js',
      },
      {
        name: 'Cloud & Infrastructure',
        description:
          'AWS (EKS, Bedrock), GCP, Kubernetes, Helm, ArgoCD / Kargo, Docker, Vault, CI/CD',
      },
      {
        name: 'Data & Observability',
        description:
          'Postgres, MySQL, BigTable, Redis, ClickHouse, DuckDB, Databricks, Grafana, Looker',
      },
    ],
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 590,
              wrapperStyle: `margin: 0 0 30px;`,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          `gatsby-remark-prismjs`,
          `gatsby-remark-copy-linked-files`,
          `gatsby-remark-smartypants`,
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    `gatsby-plugin-postcss`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              return allMarkdownRemark.nodes.map((node) => {
                return {
                  ...node.frontmatter,
                  description: node.excerpt,
                  date: node.frontmatter.date,
                  url: site.siteMetadata.siteUrl + node.fields.slug,
                  guid: site.siteMetadata.siteUrl + node.fields.slug,
                  custom_elements: [{ 'content:encoded': node.html }],
                };
              });
            },
            query: `
              {
                allMarkdownRemark(
                  sort: { order: DESC, fields: [frontmatter___date] }
                ) {
                  nodes {
                    excerpt
                    html
                    fields { slug }
                    frontmatter {
                      title
                      date
                    }
                  }
                }
              }
            `,
            output: '/rss.xml',
            title: "Divesh Rizal's RSS Feed",
            match: '^/blog/',
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Divesh Rizal`,
        short_name: `Divesh`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#663399`, // This color appears on mobile
        display: `minimal-ui`,
        icon: `src/images/icon.png`,
      },
    },
  ],
};

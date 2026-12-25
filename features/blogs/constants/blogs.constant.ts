import type { BlogCardProps } from '../types/blogs.type';

export const blogsList: BlogCardProps[] = [
  {
    id: 1,
    slug: 'nextjs-rendering-types',
    image: '/images/framework-blog.png',
    title: 'What Are the Different Types of Rendering in Next.js?',
    description:
      'A practical guide to prerendering, dynamic rendering, client-side rendering, and streaming in Next.js.',
    category: 'Next.js',
    publishedAt: '15 Oct 2026',
    readTime: '8 min read',
    sections: [
      {
        heading: 'Rendering in Next.js, in plain terms',
        paragraphs: [
          'Rendering is the work of turning your React components and data into the interface a visitor sees. In Next.js, that work can happen ahead of time, on the server for a request, or in the browser. A route can also combine these approaches instead of choosing only one.',
          'The useful question is not just “which rendering type is fastest?” It is “when does this content need to be computed, and how fresh does it need to be?”',
        ],
      },
      {
        heading: 'Static rendering and prerendering',
        paragraphs: [
          'With static rendering, Next.js produces HTML before a visitor requests the page, commonly during a build. The result can be served quickly from a CDN and reused across visitors. This works well for content that is shared and changes infrequently, such as documentation or published articles.',
          'Static does not have to mean frozen forever. Revalidation can regenerate cached output after a time interval or when your application asks for it. Dynamic routes can also be prerendered when their known paths are supplied with generateStaticParams.',
        ],
        items: [
          {
            title: 'Good fit',
            description:
              'Public pages where the same content can be reused for many visitors.',
          },
          {
            title: 'Trade-off',
            description:
              'You need a revalidation or rebuild strategy when the source content changes.',
          },
        ],
      },
      {
        heading: 'Dynamic server rendering',
        paragraphs: [
          'Dynamic rendering happens on the server when a request arrives. It is useful when the response depends on request-specific information, such as a signed-in user, request headers, cookies, or a search query. The server can return HTML that already reflects that request.',
          'This can make personalized data straightforward, but it adds work to the request path. Cache independent data where appropriate, and avoid making an entire page dynamic just because one small part needs request-specific information.',
        ],
      },
      {
        heading: 'Client-side rendering',
        paragraphs: [
          'With client-side rendering, the browser runs JavaScript to build or update an interface, often after fetching data from an API. This is useful for highly interactive areas such as dashboards, editors, and live filters.',
          'A Next.js Client Component is not automatically client-rendered from a blank screen. On an initial visit, Next.js can include rendered HTML for it; the browser then hydrates the component so it becomes interactive. Use client rendering for interaction, not as a synonym for every component marked with use client.',
        ],
      },
      {
        heading: 'Streaming is about delivery',
        paragraphs: [
          'Streaming lets the server send ready parts of a page while slower parts continue rendering. It improves perceived speed by showing a useful shell or loading state sooner. It is best understood as a way to deliver rendered UI progressively, not as a separate alternative to static, dynamic, or client-side rendering.',
          'In modern Next.js, static and dynamic work can coexist at component boundaries. Caching, revalidation, and streaming all influence when parts are computed and delivered, so the old one-route-one-rendering-mode picture is often too simple.',
        ],
      },
      {
        heading: 'How to choose',
        items: [
          {
            title: 'Choose prerendering',
            description:
              'When content is public and can be reused, with updates handled by a rebuild or revalidation.',
          },
          {
            title: 'Choose dynamic rendering',
            description:
              'When the response must use request-specific data that cannot be shared between visitors.',
          },
          {
            title: 'Choose client-side rendering',
            description:
              'For interactions or data that naturally update in the browser after the page loads.',
          },
          {
            title: 'Use streaming where useful',
            description:
              'When parts of the page can be shown before slower content is ready.',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    slug: 'ai-engineer-vs-ai-developer',
    image: '/images/design-frontend-app.png',
    title: 'AI Engineer vs. AI Developer: What Is the Difference?',
    description:
      'Compare the focus, skills, and day-to-day work behind two closely related roles in applied AI.',
    category: 'Artificial Intelligence',
    publishedAt: '15 Oct 2026',
    readTime: '7 min read',
    sections: [
      {
        heading: 'Two titles, plenty of overlap',
        paragraphs: [
          'AI Engineer and AI Developer are job titles, not universally standardized disciplines. Companies use them differently, and the responsibilities often overlap. Both roles turn AI capabilities into something people or other software can use.',
          'A helpful distinction is emphasis: AI engineering often focuses on making AI systems reliable in production, while AI development often describes building product features and applications that use AI. Always read the responsibilities in a job description before inferring the scope from its title.',
        ],
      },
      {
        heading: 'What an AI Engineer may focus on',
        paragraphs: [
          'An AI Engineer commonly works across the system surrounding a model: data preparation, model selection or fine-tuning, evaluation, deployment, monitoring, and cost or latency constraints. The job is not only about making a model perform well in a notebook; it is about making the whole service dependable.',
        ],
        items: [
          {
            title: 'System quality',
            description:
              'Measure accuracy and failure modes, then add evaluation and monitoring that continue after launch.',
          },
          {
            title: 'Production integration',
            description:
              'Build data and model pipelines, serving infrastructure, and safeguards around AI behavior.',
          },
          {
            title: 'Operational constraints',
            description:
              'Balance quality with latency, reliability, privacy, and infrastructure cost.',
          },
        ],
      },
      {
        heading: 'What an AI Developer may focus on',
        paragraphs: [
          'An AI Developer commonly builds user-facing software that incorporates AI. That might mean connecting a product to a model API, designing a useful interaction, managing conversation or application state, and handling errors so the feature fits naturally into the product.',
        ],
        items: [
          {
            title: 'Product experience',
            description:
              'Shape prompts, workflows, and interfaces around what users need to accomplish.',
          },
          {
            title: 'Application integration',
            description:
              'Connect models to existing services, databases, APIs, and frontend or backend code.',
          },
          {
            title: 'Responsible behavior',
            description:
              'Handle uncertain output, permissions, validation, and clear user expectations.',
          },
        ],
      },
      {
        heading: 'A quick comparison',
        items: [
          {
            title: 'Typical center of gravity',
            description:
              'AI Engineer: model and system performance. AI Developer: application features and product workflows.',
          },
          {
            title: 'Common strengths',
            description:
              'AI Engineer: data, evaluation, deployment, and operations. AI Developer: software engineering, APIs, and interaction design.',
          },
          {
            title: 'Shared ground',
            description:
              'Both need to understand model limits, test real outcomes, protect user data, and make failures understandable.',
          },
        ],
      },
      {
        heading: 'Which path should you pursue?',
        paragraphs: [
          'If you enjoy experiments, data quality, model evaluation, and production infrastructure, explore AI engineering work. If you are drawn to turning model capabilities into polished applications and workflows, explore AI development. Many teams need people who can do both.',
          'Build a small project end to end: connect a model to a real use case, evaluate its behavior, add a usable interface, and document its limits. That gives you evidence of your strengths beyond a job title.',
        ],
      },
    ],
  },
];

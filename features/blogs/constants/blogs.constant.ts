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
  {
    id: 3,
    slug: 'react-fiber-reconciliation',
    image: '/images/framework-blog.png',
    title: 'React Fiber and Reconciliation: How Updates Work Step by Step',
    description:
      'Understand Fiber, how React calls components while reconciling their output, and when changes reach the DOM.',
    category: 'React',
    publishedAt: '25 Dec 2026',
    readTime: '8 min read',
    sections: [
      {
        heading: 'What React reconciliation means',
        paragraphs: [
          'When state or props change, React needs to work out what the next interface should look like and which parts of the existing UI can be kept. Reconciliation is the process of matching the elements produced by a new render with the existing component tree. It is not a comparison of the browser DOM against a second DOM tree.',
          'Rendering, reconciliation, and DOM updates are related but distinct: rendering calculates a component’s output, reconciliation determines how that output relates to existing work, and the commit phase applies the required changes.',
        ],
      },
      {
        heading: 'What Fiber contributes',
        paragraphs: [
          'Fiber is React’s internal architecture for representing and scheduling rendering work. A Fiber node tracks information for a component or host element, including its type, props, state, links to children and siblings, and work that may need to be committed. An alternate link can connect it to the corresponding node in the other tree.',
          'React builds a work-in-progress tree alongside the current tree. Fiber lets React process work in units and, when scheduling requires it, pause, resume, restart, or abandon render work. Fiber is an implementation architecture, not a separate public API.',
        ],
        codeSnippets: [
          {
            title: 'Simplified Fiber node (conceptual)',
            language: 'javascript',
            code: `const fiber = {
  type: Counter,
  key: null,

  pendingProps: {},
  memoizedProps: {},
  memoizedState: null,

  child: null,
  sibling: null,
  return: null,

  alternate: null,
  flags: 0,
};`,
          },
        ],
      },
      {
        heading: 'An update, step by step',
        paragraphs: [
          'Suppose a Counter component displays a count and calls setCount after a button click. The setter queues an update and schedules React work; it does not directly change the DOM.',
        ],
        codeSnippets: [
          {
            title: 'A Counter component',
            language: 'jsx',
            code: `function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <h1>Counter</h1>
      <p>{count}</p>
      <button onClick={() => setCount((current) => current + 1)}>
        Increment
      </button>
    </div>
  );
}`,
          },
        ],
        items: [
          {
            title: '1. React starts render work',
            description:
              'React processes the scheduled update using the current committed tree as its reference and prepares work for the next tree.',
          },
          {
            title: '2. React evaluates the component',
            description:
              'When React processes the Counter Fiber, it calls the function component with its props and provides the updated hook state. The function returns new React elements. A function component has no class instance; its hook state is associated with its Fiber.',
          },
          {
            title: '3. React reconciles the returned children',
            description:
              'React matches the new elements against existing child Fibers using their types, positions, and keys. For a paragraph whose text changed from 0 to 1, React can reuse the paragraph and record that its text needs updating.',
          },
          {
            title: '4. React completes render work',
            description:
              'React processes the relevant descendants and records the work needed for the commit. No DOM changes are made just because a component function ran.',
          },
          {
            title: '5. React commits the result',
            description:
              'After a render completes, React applies the necessary host changes to the DOM. The existing elements can remain in place while only the changed text is updated.',
          },
        ],
      },
      {
        heading: 'A simple element diff',
        paragraphs: [
          'After the Counter function returns its new elements, React reconciles them against the existing child Fibers. The following JSX shows the old and new output for one count update.',
        ],
        codeSnippets: [
          {
            title: 'Previous render',
            language: 'jsx',
            code: `<div>
  <h1>Counter</h1>
  <p>0</p>
  <button>Increment</button>
</div>`,
          },
          {
            title: 'New render',
            language: 'jsx',
            code: `<div>
  <h1>Counter</h1>
  <p>1</p>
  <button>Increment</button>
</div>`,
          },
        ],
        items: [
          {
            title: 'The div',
            description:
              'The element type and identity match, so React can reuse the existing DOM element.',
          },
          {
            title: 'The h1',
            description:
              'Its type and text are unchanged, so there is no DOM update to make.',
          },
          {
            title: 'The paragraph',
            description:
              'The element type is unchanged but its text changed from 0 to 1, so React records the text update for commit.',
          },
          {
            title: 'The button',
            description:
              'It remains the same element, so React can preserve the existing button DOM node.',
          },
        ],
      },
      {
        heading: 'What render work determined',
        paragraphs: [
          'After the relevant Fiber work completes, React has prepared the changes for commit. It has not yet changed the real DOM during the render phase.',
        ],
        items: [
          {
            title: 'Keep the existing div',
            description: 'The element still has the same type and identity.',
          },
          {
            title: 'Keep the existing h1',
            description: 'Its content has not changed.',
          },
          {
            title: 'Update the paragraph text',
            description: 'The displayed count changed from 0 to 1.',
          },
          {
            title: 'Keep the existing button',
            description: 'The button element remains unchanged.',
          },
        ],
      },
      {
        heading: 'How does React decide whether to call a component?',
        paragraphs: [
          'When a parent renders again, React reconciles the child elements it returns. Unless React can bail out of the child’s work, the child function may run even if its output and the resulting DOM stay the same.',
        ],
        codeSnippets: [
          {
            title: 'Parent and Child',
            language: 'jsx',
            code: `function Parent() {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <Child />
      <button onClick={() => setCount((current) => current + 1)}>
        Increment
      </button>
    </div>
  );
}

function Child() {
  console.log('Child rendered');
  return <p>Hello</p>;
}`,
          },
        ],
        items: [
          {
            title: 'Without a bailout',
            description:
              'Updating Parent usually causes React to render Child too. Child can run while its unchanged paragraph is reused without a DOM mutation.',
          },
          {
            title: 'With React.memo',
            description:
              'React may skip rendering a memoized child when its props are unchanged and it has no relevant state or context update.',
          },
        ],
      },
      {
        heading: 'Are components called before or after comparing trees?',
        paragraphs: [
          'There is no single step where React first constructs and compares two complete element trees and then calls all the components. The work is interleaved: React processes a component, calls it when needed to obtain its new output, reconciles that output with the existing children, and then processes those children.',
          'For example, React processes App and calls App to get its output, reconciles the returned Parent element, then processes Parent and calls it to get its output. It continues this way through the tree. By default, an update to a parent can also cause its children to render, even when their visible output does not change.',
          'React can skip work when it can bail out, such as when a memoized component’s props are unchanged and it has no relevant state or context update. Development Strict Mode may call components more than once, and concurrent rendering may restart or abandon render work. A render is not a promise that a DOM commit will follow.',
        ],
        codeSnippets: [
          {
            title: 'A small component tree',
            language: 'jsx',
            code: `function App() {
  return <Parent />;
}

function Parent() {
  return <Child />;
}

function Child() {
  return <h1>Hello</h1>;
}`,
          },
        ],
        items: [
          {
            title: 'Follow the render traversal',
            description:
              'Process App and call App() to get <Parent />; reconcile and process Parent; call Parent() to get <Child />; then process Child and call Child() to get <h1>Hello</h1>. React reconciles each returned output as it moves through the tree, completes the render work, and commits the necessary changes.',
          },
        ],
      },
      {
        heading: 'How type, position, and keys affect identity',
        paragraphs: [
          'When React encounters the same element type in the same position, it can usually reuse the existing Fiber and preserve state while updating changed props or children. If the type changes, React replaces that subtree. Changing a component’s key also gives it a new identity, so its previous state is not preserved.',
          'Keys are especially useful in lists because they let React match an item with the same logical identity when the list is reordered or new items are inserted.',
        ],
        items: [
          {
            title: 'Prefer stable keys',
            description:
              'Use a unique, stable identifier for each item so React can match it across renders.',
          },
          {
            title: 'Avoid array indexes for changing lists',
            description:
              'Inserting or reordering items changes their indexes, which can make React associate existing component state with a different item.',
          },
        ],
      },
      {
        heading: 'Render phase and commit phase',
        items: [
          {
            title: 'Render phase',
            description:
              'React processes updates, calls components when needed, reconciles their returned elements, and determines the work for the next UI. This work may be restarted or abandoned.',
          },
          {
            title: 'Commit phase',
            description:
              'React applies the completed changes to the host environment. For React DOM, this means updating, inserting, or removing DOM nodes. The commit itself is synchronous.',
          },
        ],
      },
      {
        heading: 'The interview answer',
        paragraphs: [
          'React reconciliation is the process of matching the elements produced by a new render with the existing tree to determine what can be reused, updated, or replaced. Fiber represents and schedules this work. React calls function components as it processes them during the render phase, then reconciles their returned children; it does not first compare two complete trees and only afterward call every component. Once rendering completes, the commit phase applies the necessary DOM changes.',
        ],
      },
    ],
  },
];

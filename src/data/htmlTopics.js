export const htmlTopics = [
  {
    id: 'intro',
    title: 'HTML Basics',
    description:
      'Learn what HTML is, how tags and attributes work, and how browsers parse documents to render pages.',
    definition:
      'HTML (HyperText Markup Language) is the standard markup language for structuring content on the web. It uses elements like <p>, <a>, <img>, and <div>—made of tags and attributes—to describe the meaning and structure of documents. Browsers parse HTML into the DOM (Document Object Model), which scripts and styles can then manipulate and present. Good HTML focuses on semantics (what content is) rather than appearance (how it looks), which is handled by CSS and behavior handled by JavaScript.',
    animation: 'dom',
    examples: [
      {
        id: 'hello-world',
        title: 'Hello, world structure',
        html: '<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8" />\n    <title>Hello</title>\n  </head>\n  <body>\n    <h1>Hello, world!</h1>\n    <p>This is a page.</p>\n  </body>\n</html>',
        explanation:
          'Every HTML page starts with a doctype and an html element that contains head (settings) and body (visible content).'
      }
    ]
  },
  {
    id: 'structure',
    title: 'Document Structure',
    description:
      'Understand doctype, html, head, and body, and how to organize content with proper outlines.',
    definition:
      'A well-formed HTML document starts with <!doctype html> to enable standards mode, followed by <html> with a language attribute (e.g., lang="en"). The <head> contains metadata (title, character encoding, viewport settings, descriptions, links to styles/scripts), and the <body> contains the content users see and interact with. Organize content into meaningful sections to form a clear outline that improves accessibility, navigation, and maintainability.',
    animation: 'dom',
    examples: [
      {
        id: 'head-body',
        title: 'Head and body roles',
        html: '<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Structure</title>\n</head>\n<body>\n  <main>Visible content here</main>\n</body>',
        explanation:
          'The head holds metadata like title and viewport. The body contains the content users see and interact with.'
      }
    ]
  },
  {
    id: 'text',
    title: 'Text Content',
    description:
      'Use headings, paragraphs, spans, strong/em, code, and blockquotes to express meaning and hierarchy.',
    definition:
      'Text content relies on semantic elements to convey meaning and hierarchy. Use headings (<h1>–<h6>) to structure sections, <p> for paragraphs, <strong> for importance, <em> for emphasis, <code> for code, and <blockquote> for quotations. Inline elements like <span> carry no semantic meaning and should be used sparingly. Proper use of semantics improves readability, screen-reader output, and search engine understanding.',
    animation: 'text',
    examples: [
      {
        id: 'headings',
        title: 'Headings create an outline',
        html: '<h1>Page Title</h1>\n<h2>Section</h2>\n<p>Paragraph text.</p>',
        explanation:
          'Use h1–h6 to shape the document outline and improve readability and accessibility.'
      }
    ]
  },
  {
    id: 'links',
    title: 'Links & Navigation',
    description:
      'Create hyperlinks, anchors, and navigation structures; control link behaviors and accessibility.',
    definition:
      'Links (<a href="...">) connect documents and sections, making the web navigable. Provide meaningful link text (not “click here”) so users and assistive technologies understand the destination. Use fragment identifiers (e.g., #faq) to jump to specific sections, and use rel and target responsibly (e.g., rel="noopener" with target="_blank"). Group primary navigation within <nav> and keep it consistent across pages.',
    animation: 'links',
    examples: [
      {
        id: 'basic-link',
        title: 'Basic link',
        html: '<a href="/about">About us</a>',
        explanation:
          'A text link with a meaningful label helps users and screen readers understand the destination.'
      },
      {
        id: 'anchor-link',
        title: 'Jump to section',
        html: '<a href="#faq">Skip to FAQ</a>\n...\n<h2 id="faq">FAQ</h2>',
        explanation:
          'Anchor links move the viewport to a specific part of the page with matching id.'
      }
    ]
  },
  {
    id: 'lists',
    title: 'Lists',
    description:
      'Order information with ordered, unordered, and description lists; nest lists for complex hierarchies.',
    definition:
      'Lists group related items for scannability and structure. Use <ul> for unordered sets, <ol> for ordered sequences, and <dl> with <dt>/<dd> for name–value pairs (definitions). Nest lists when you need subitems, but keep depth manageable. Choose the list type based on meaning, not appearance—CSS handles styling.',
    animation: 'list',
    examples: [
      {
        id: 'ul-ol',
        title: 'Unordered vs ordered',
        html: '<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>\n<ol>\n  <li>Step one</li>\n  <li>Step two</li>\n</ol>',
        explanation:
          'Use ul for sets with no order and ol for sequences like steps.'
      }
    ]
  },
  {
    id: 'media',
    title: 'Images & Media',
    description:
      'Embed images, audio, and video; use responsive images (srcset/sizes) and provide captions with figure.',
    definition:
      'Use <img> for images with meaningful alt text that describes function or content. For responsive images, use srcset and sizes so the browser picks the best resource. Wrap visuals and captions in <figure> and <figcaption> when the caption is part of the content. Use <audio> and <video> with controls and provide transcripts or captions for accessibility.',
    animation: 'media',
    examples: [
      {
        id: 'responsive-img',
        title: 'Responsive image',
        html:
          '<img\n  src="small.jpg"\n  srcset="small.jpg 480w, medium.jpg 768w, large.jpg 1200w"\n  sizes="(max-width: 600px) 90vw, 600px"\n  alt="Sunset"/>',
        explanation:
          'srcset + sizes let the browser choose the right image for the device, saving bandwidth.'
      }
    ]
  },
  {
    id: 'tables',
    title: 'Tables',
    description:
      'Structure tabular data with thead/tbody/tfoot, th/td, scope, and captions for accessible data grids.',
    definition:
      'Tables present tabular data using rows and columns, not for page layout. Mark up headers with <th> and data with <td>, and group rows within <thead>, <tbody>, and <tfoot> where appropriate. Add <caption> to describe the table and use scope or headers/id to associate cells for assistive tech. Consider responsiveness (e.g., stacked views) for narrow screens.',
    animation: 'table',
    examples: [
      {
        id: 'table-basic',
        title: 'Accessible table',
        html:
          '<table>\n  <caption>Top languages</caption>\n  <thead>\n    <tr><th scope="col">Language</th><th scope="col">Share</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope="row">HTML</th><td>100%</td></tr>\n  </tbody>\n</table>',
        explanation:
          'Use caption, thead, tbody and scope attributes to aid understanding and navigation.'
      }
    ]
  },
  {
    id: 'forms',
    title: 'Forms',
    description:
      'Build accessible forms with labels, inputs, select, textarea, fieldset/legend, validation, and semantics.',
    definition:
      'Forms collect user input using labeled controls. Associate labels with fields via for/id (or wrap the input) to improve accessibility and click targets. Use appropriate types (email, number, date) and built-in validation attributes (required, pattern, min/max) for better UX. Group related inputs with <fieldset> and <legend>, provide clear error messages, and ensure keyboard and screen-reader compatibility.',
    animation: 'form',
    examples: [
      {
        id: 'label-input',
        title: 'Label + input',
        html:
          '<label for="email">Email</label>\n<input id="email" name="email" type="email" required>',
        explanation:
          'A label tied to an input via for/id improves accessibility and click targets.'
      },
      {
        id: 'fieldset',
        title: 'Fieldset + legend',
        html:
          '<fieldset>\n  <legend>Contact</legend>\n  <label for="name">Name</label>\n  <input id="name" />\n</fieldset>',
        explanation:
          'Group related fields for better structure and announcements by screen readers.'
      }
    ]
  },
  {
    id: 'semantics',
    title: 'Semantic HTML',
    description:
      'Use header, nav, main, article, section, aside, and footer to convey meaning beyond presentation.',
    definition:
      'Semantic elements communicate the role of content: <header> for introductory content, <nav> for navigation, <main> for the page’s primary content, <article> for self-contained pieces, <section> for thematic groupings, <aside> for tangential content, and <footer> for closing information. Using these elements improves accessibility, SEO, and maintainability. Prefer native semantics first; add ARIA roles only when needed.',
    animation: 'semantics',
    examples: [
      {
        id: 'layout',
        title: 'Semantic layout',
        html:
          '<header>Brand</header>\n<nav>Site links</nav>\n<main>Content</main>\n<aside>Related</aside>\n<footer>Copyright</footer>',
        explanation:
          'Use meaningful containers so tools understand your layout without relying on CSS classes.'
      }
    ]
  },
  {
    id: 'metadata',
    title: 'Metadata & Head',
    description:
      'Control page metadata with title, meta tags (charset, viewport, description), and link/script resources.',
    definition:
      'The <head> contains metadata that doesn’t render as page content. Set a concise, descriptive <title>, declare character encoding (<meta charset="utf-8">), and configure responsive behavior with the viewport meta tag. Provide descriptive meta information (e.g., description), preload/ preconnect critical resources, link stylesheets, and load scripts appropriately. Metadata informs browsers, search engines, and social previews.',
    animation: 'head',
    examples: [
      {
        id: 'viewport',
        title: 'Viewport meta',
        html:
          '<meta name="viewport" content="width=device-width, initial-scale=1">',
        explanation:
          'Ensures the page fits small screens by matching the layout width to the device width.'
      }
    ]
  },
  {
    id: 'a11y',
    title: 'Accessibility (A11y)',
    description:
      'Design for everyone: semantic roles, ARIA when necessary, focus order, alt text, and keyboard navigation.',
    definition:
      'Accessibility ensures people of all abilities can use your site. Prefer semantic HTML so roles and names are built-in, label controls clearly, provide alt text for images, and maintain logical heading and focus order. Ensure everything works via keyboard, manage visible focus states, and use ARIA only to fill semantic gaps—never to override correct native semantics.',
    animation: 'a11y',
    examples: [
      {
        id: 'alt',
        title: 'Image alt text',
        html:
          '<img src="chart.png" alt="Sales chart for Q1–Q4 showing growth">',
        explanation:
          'Describe the image function or content to users who cannot see it.'
      }
    ]
  },
  {
    id: 'seo',
    title: 'SEO Essentials',
    description:
      'Craft meaningful content structure, headings, metadata, and linking to help search engines understand pages.',
    definition:
      'SEO begins with high-quality, well-structured content. Use clear headings, descriptive titles and meta descriptions, and meaningful internal links. Ensure pages are mobile-friendly, accessible, and fast—technical quality helps crawling and ranking. Structured data can enhance search results, but fundamentals (content, semantics, performance) matter most.',
    animation: 'seo',
    examples: [
      {
        id: 'title-desc',
        title: 'Title + description',
        html:
          '<title>Learn HTML the Visual Way</title>\n<meta name="description" content="Visual HTML tutorials with 3D animations.">',
        explanation:
          'Accurate titles and meta descriptions improve search snippets and click-through.'
      }
    ]
  },
  {
    id: 'graphics',
    title: 'Canvas & SVG',
    description:
      'Draw and animate graphics using the canvas API or scalable SVG for crisp visuals at any resolution.',
    definition:
      '<canvas> is a pixel (bitmap) drawing surface manipulated with JavaScript, ideal for games and dynamic visuals; it does not expose internal structure to the DOM. SVG is a vector, XML-based format where shapes are elements, scale crisply, and can be styled, animated, and made accessible. Choose canvas for high-frequency, pixel-level drawing; choose SVG for icons, diagrams, and graphics that need interaction and scalability.',
    animation: 'graphics',
    examples: [
      {
        id: 'svg-icon',
        title: 'Simple SVG',
        html:
          '<svg viewBox="0 0 24 24" width="24" height="24" role="img" aria-label="star">\n  <polygon points="12,2 15,10 24,10 17,15 20,23 12,18 4,23 7,15 0,10 9,10"/>\n</svg>',
        explanation:
          'SVG draws shapes with math, staying crisp at any size and zoom level.'
      }
    ]
  },
  {
    id: 'components',
    title: 'Web Components',
    description:
      'Create reusable UI with custom elements, Shadow DOM, and templates for encapsulated, interoperable components.',
    definition:
      'Web Components provide standards-based encapsulation and reuse. Custom elements define new tags with lifecycle callbacks; Shadow DOM scopes markup and styles to avoid collisions; <template> and <slot> support composition and content projection. They work with any framework—or none—promoting interoperability and long-term maintainability.',
    animation: 'components',
    examples: [
      {
        id: 'custom-el',
        title: 'Custom element',
        html: '<my-rating value="4"></my-rating>',
        explanation:
          'Custom elements define new tags that encapsulate behavior and styles.'
      }
    ]
  },
  {
    id: 'perf',
    title: 'Performance',
    description:
      'Optimize loading and rendering with resource hints, async/defer scripts, preconnect, and modern asset delivery.',
    definition:
      'Web performance focuses on fast loading and smooth interaction. Minimize render-blocking resources (use async/defer for scripts), compress and cache assets, optimize and lazy-load images, and use resource hints (preload, preconnect) for critical paths. Efficient HTML structure, critical CSS, and reduced JS payloads improve Largest Contentful Paint, interactivity, and overall user experience.',
    animation: 'perf',
    examples: [
      {
        id: 'defer',
        title: 'Defer scripts',
        html: '<script src="app.js" defer></script>',
        explanation:
          'defer lets the browser parse HTML first, improving perceived performance.'
      }
    ]
  }
];

export default htmlTopics;

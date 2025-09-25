export const htmlInterviewQA = {
  general: [
    { q: 'What is HTML?', a: 'HTML is the standard markup language for documents designed to be displayed in a web browser. It uses tags to describe structure and meaning.' },
    { q: 'What is the HTML5 doctype?', a: '<!doctype html> — a short declaration that tells the browser to use standards mode.' },
    { q: 'Block vs inline elements?', a: 'Block elements start on a new line and take full width (e.g., <div>, <p>). Inline elements flow within a line (e.g., <span>, <a>).'},
    { q: 'What is semantic HTML?', a: 'Using meaningful elements like <header>, <main>, <article>, <nav> that describe content, improving accessibility and SEO.' },
    { q: 'How do you make images accessible?', a: 'Provide descriptive alt text. If the image is decorative, use empty alt (alt="").' },
    { q: 'How do you link to a section on the same page?', a: 'Give the target an id and use an anchor link: <a href="#faq">Go to FAQ</a>.' },
    { q: 'What does the viewport meta do?', a: '<meta name="viewport" content="width=device-width, initial-scale=1"> makes layouts fit mobile screens.' },
    { q: 'Difference between <strong> and <b>?', a: '<strong> conveys importance (semantic). <b> is stylistic bold with no semantic meaning.' },
    { q: 'Labels and inputs?', a: 'Associate labels with inputs using for and id to improve accessibility and click targets.' },
    { q: 'Tables accessibility basics?', a: 'Use <caption>, <th>, and scope="col|row" so assistive tech can map headers to cells.' }
  ],
  perTopic: {
    links: [
      { q: 'How to open a link in new tab?', a: 'Use target="_blank" and rel="noopener noreferrer" for security.' },
      { q: 'What is an anchor link?', a: 'A link to an element with an id on the same page (e.g., href="#intro").' }
    ],
    forms: [
      { q: 'Client-side validation without JS?', a: 'Use required, type, min, max, pattern, and constraint attributes.' },
      { q: 'Group related fields?', a: 'Use <fieldset> with a <legend> for a clear structure.' }
    ],
    tables: [
      { q: 'When to use tables?', a: 'Only for tabular data, not for layout. Use CSS for page layout.' },
      { q: 'What does scope do?', a: 'It ties a header cell to a row or column so screen readers can announce context.' }
    ],
  }
}

export default htmlInterviewQA


export const projects = [
  {
    slug: 'credit-card-behavior',
    title: 'Credit Card Usage Behavior',
    type: 'Analytics Case Study',
    summary: 'Analyzed consumer financial data to understand the factors associated with credit card payment preferences.',
    question: 'TODO: the business question you were answering',
    data: 'TODO: source, number of rows/columns',
    tools: ['Tableau', 'Excel'],          // use the exact names from Skills.jsx
    approach: [
      'TODO: how you cleaned the data',
      'TODO: which tests you ran',
    ],
    findings: [
      'Income level and number of cards held were the strongest predictors.',
      'TODO: add your real numbers, such as a percentage or p-value',
    ],
    recommendation: 'TODO: what the business should do with this',
    links: {},                            // { live: 'Tableau Public URL' }
  },
  {
    slug: 'air-quality-dashboard',
    title: 'Air Quality Analytics Dashboard',
    type: 'Analytics Dashboard',
    summary: 'Built a Streamlit dashboard for exploring hourly air-pollution and weather measurements.',
    question: 'TODO',
    data: 'UCI Air Quality dataset',
    tools: ['Python', 'Git'],
    approach: ['Replaced -200 missing-value markers and standardized date, time, and numeric fields.'],
    findings: ['TODO: one real pattern you saw, with a number'],
    recommendation: 'TODO',
    links: { repo: 'https://github.com/BIbash09/Air_Quality_Group_7' },
  },
  {
    slug: 'react-ecommerce',
    title: 'React E-Commerce Interface',
    type: 'Web Application',
    summary: 'Component-based e-commerce interface built with React and Vite.',
    question: 'TODO',
    data: 'N/A',
    tools: ['React', 'JavaScript', 'Git'],
    approach: ['Separated navigation and main content into reusable components.'],
    findings: ['TODO'],
    recommendation: 'TODO',
    links: { repo: 'https://github.com/BIbash09/ReactEcommerce' },
  },
]
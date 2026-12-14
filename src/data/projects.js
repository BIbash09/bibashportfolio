export const projects = [
{
    slug: 'aviation-risk-intelligence',
    title: 'Canadian Aviation Risk Intelligence',
    type: 'Capstone Project',
    summary:
      'Group capstone for the Master of Data Analytics: a reproducible PostgreSQL, Python and Power BI workflow on 407,168 Transport Canada aviation occurrence reports. My lead area was data acquisition, preparation, integration and SQL.',
    question:
      'How do reported aviation occurrences vary by time, place and category, which report characteristics are associated with recorded accident status, and which airport-category months show unusually high reporting?',
    data:
      'Transport Canada CADORS open data: five linked CSV files with 407,168 occurrence reports (snapshot downloaded 2026-10-15 and checksummed). Reports are preliminary, and without flight numbers every figure is a count of reports, not a measure of risk.',
    tools: ['PostgreSQL', 'SQL', 'Python', 'Power BI', 'Jupyter', 'Git'],
    approach: [
      'Registered the five source files with SHA-256 checksums and loaded them into PostgreSQL in staging, core and analytics layers, with reconciliation checks so every figure ties back to 407,168 reports.',
      'Profiled data quality and turned the findings into rules: 22.74% of reports have no aerodrome, reporting practice changed around 2000-2001 (so models use 2001-2025), and a careless join returns 732,911 rows instead of 407,168 reports.',
      'Fitted a fixed-effects count model for bird-report seasonality, a dummy baseline and logistic regression for recorded accident status (tested on 2022-2025), and a monitoring model with seasonal benchmarks and rolling historical evaluation.',
      'Built a four-page Power BI dashboard on the PostgreSQL database, reconciled to the SQL counts, and wrote a recommendation memo for a safety analyst.',
    ],
    findings: [
      'Reports peak in summer: July (10.82%) and August (10.79%) have the most, February (6.59%) the fewest. After adjusting for airport and year, there were about 14 times more bird reports in August than in January (95% CI 12.3 to 16.1).',
      'On the 2022-2025 test years the accident-status model reached PR-AUC 0.276 against 0.016 for the baseline. At the chosen cut-off it flagged 592 of 46,369 reports and 202 were recorded accidents, but recall was only 0.27, so it sets reading order and does not replace review.',
      'The monitoring model flagged 1,268 airport-category months in 2022-2025 (about 26 a month, never more than 45) against about 159 a month for the simple seasonal method, and 137 airport-category pairs were flagged three or more times.',
      'Recorded accidents fell from 3.34% of reports in 2001-2018 to 1.60% in 2022-2025, so the classifier needs a yearly check.',
    ],
    recommendation:
      'Use the classifier to decide which new reports to read first and retrain it every year. Treat the monthly flags as a short review list, not a list of problems. Do not compare months, regions or years by raw report counts, and add flight-movement data before drawing any conclusion about risk.',
    links: { repo: 'https://github.com/BIbash09/Canadian-Aviation-Risk-Intelligence' },
  },
  {
    slug: 'finance-analysis',
    title: 'Financial Data Analysis',
    type: 'Analytics Case Study',
    summary:
      'Analyzed consumer financial data to understand the factors associated with credit card payment preferences. Build interactive dashboards in Tableau and Excel to visualize the findings and provide actionable recommendations for merchants.',
    question: 'Merchants want to know which factors are associated with consumers paying their credit card bills in full versus carrying a balance.',
    data: 'The workbook contains 1,118 rows including headers with 5 sheets: demographics, credit card usage, payment history, and financial behavior. The data was cleaned and prepared for analysis in Tableau and Excel.',
    tools: ['Tableau', 'Excel'],
    approach: [
      'Upload the data into Tableau and Excel, clean and prepare the data for analysis.',
      'Explore the data to identify patterns and relationships between variables.',
      'Build interactive dashboards to find key insights and communicate findings to stakeholders.',
      'Present the findings to stakeholders and provide actionable recommendations.',
    ],
    findings: [
      'Income level and number of cards held were the strongest predictors.',
      'Real findings: Consumers with higher income levels and multiple credit cards are more likely to pay their credit card bills in full, while those with lower income levels and fewer credit cards are more likely to carry a balance.',
    ],
    recommendation: 'Food and Tech merchants should target consumers with higher income levels and multiple credit cards for marketing campaigns.',
    links: {
      live: 'https://public.tableau.com/app/profile/bibash.gautam7958/viz/Bibash_Gautam_Finance_Analysis/ProjectAnalysis?publish=yes',
    },
  },
  {
    slug: 'nyc-dob-now-dashboard',
    title: 'NYC DOB NOW Job Applications Dashboard',
    type: 'Analytics Dashboard',
    summary:
      'Team project (four members, Agile workflow): a Streamlit dashboard and Jupyter analysis of 236,544 New York City building job application records.',
    question:
      'How often and how quickly are building job applications approved across NYC boroughs, job types and construction scale?',
    data:
      'NYC Open Data, DOB NOW: Build - Job Application Filings. 236,544 source rows and 95 columns (236,492 distinct filing numbers), with no duplicate rows. The 200 MB CSV was split into 11 lossless compressed parts to fit GitHub limits.',
    tools: ['Python', 'Pandas', 'Streamlit', 'Jupyter', 'Git'],
    approach: [
      'Loaded and validated the full dataset, removed 12 columns with heavy missing data (95 down to 83 columns) and converted four date columns to proper dates.',
      'Defined the metrics up front so every chart agrees: distinct job filings, approved filings (those with a valid approval date) and approval rate.',
      'Wrote reusable analysis functions with pytest tests, five notebooks and a Streamlit dashboard with Borough, Job Type and Filing Status filters.',
      'Worked in an Agile workflow with branches, pull requests and team review.',
    ],
    findings: [
      'About 89.94% of the 236,544 application records have an approval (212,737 approved).',
      'Manhattan has the most applications (85,902, or 36.3%) and the highest approval rate (97.6%) with the fastest median approval of 4.5 days. Brooklyn has 65,044 applications, a 94.6% approval rate and a 7.5-day median.',
    ],
    recommendation:
      'Treat borough as the first factor when planning filing timelines or looking for processing delays: median approval time was 4.5 days in Manhattan against 7.5 in Brooklyn.',
    links: { repo: 'https://github.com/BIbash09/Agile_Final_Project' },
  },
]
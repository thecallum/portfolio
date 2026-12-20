// Single place for personal details and page content.
export const site = {
  name: 'Callum Macpherson',
  monogram: 'C',
  title: 'Callum Macpherson, software developer',
  description: 'Callum Macpherson is a software engineer building reliable public-sector digital services in the UK.',
  tagline: 'Software developer building reliable, accessible services that people depend on.',
  location: 'United Kingdom',
  role: 'Software Engineer',
  employer: 'London Borough of Hackney',
  email: 'hello@thecallum.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/thecallum' },
    { label: 'LinkedIn', href: 'https://uk.linkedin.com/in/callum-macpherson-0b086724b' },
  ],
  about: [
    'I am a software developer with 8+ years of experience in digital public services. I work mainly in C#, .NET and TypeScript, and I like turning complex problems into simple solutions.',
    'Most of my work is C# and TypeScript, with a focus on testing, accessibility and keeping systems simple enough to change safely.',
    'Outside work I build small tools and side projects, mostly to learn something new.',
  ],
  stats: [
    { value: '8+', label: 'years as a software developer' },
    { value: '~500', label: 'daily users on a system I own' },
    { value: '£50k', label: 'saved a year by one project' },
  ],
  experience: [
    {
      role: 'Software Engineer',
      org: 'London Borough of Hackney',
      period: '2021 – Present',
      summary:
        'Designing, building and maintaining digital services used daily by council staff, in an agile multidisciplinary team. Technical owner of Repairs Hub, taking decisions on architecture and technical priorities.',
      highlights: [
        'Replaced an unreliable background sync with real-time fetching, cutting issues to near zero',
        'Migrated a legacy MS Access database to a Next.js application',
        'Added S3 photo upload, replacing a clumsy Google Forms workflow',
        'Mentored junior and apprentice developers through pairing and code review',
      ],
      tech: ['C#', '.NET', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'AWS', 'Terraform', 'Jest', 'Cypress'],
    },
    {
      role: 'Web Developer',
      org: 'Colchester Borough Council',
      period: '2019 – 2021',
      summary:
        'Built and improved public-facing services for a local authority, working with content designers and service teams on accessible, user-centred solutions for residents.',
      highlights: [
        'Built an accessible, printable recycling calendar that saved £50,000 a year',
        'Introduced Algolia search and used analytics to improve it',
        'Created 5 reusable templates covering 90% of the council website',
        'Moved the toolchain from Gulp to Webpack to shrink bundles',
      ],
      tech: ['C#', 'Vue.js', 'PHP', 'SCSS', 'Algolia'],
    },
  ],
  caseStudies: [
    {
      title: 'Repairs Hub',
      summary:
        'A housing repairs system used every day by about 500 staff. It covers the full life of a repair, from raising a job to scheduling, assignment and completion, across different teams and contractors.',
      outcome: 'I have taken full technical ownership for the past couple of years, reducing paperwork and improving operational efficiency across the housing directorate.',
      metric: { value: '~500', label: 'staff across the council use it daily' },
      tags: ['C#', '.NET', 'PostgreSQL', 'SOAP', 'Next.js'],
    },
    {
      title: 'Follow-on repairs',
      summary:
        'A follow-on is extra work an operative spots during a repair that needs another visit. Follow-ons were recorded separately in Google Forms, so we had very little oversight of them and almost no data. The task was to bring the process into Repairs Hub, streamline it, and capture data the business could use to make decisions. Working with user researchers, I built prototypes and tested them with users. We then rolled it out to operatives, replacing the Google Form entirely.',
      outcome: 'The rollout went better than expected. So many more follow-ons were raised that the service said it was inundated with emails, which suggests many follow-ons were never being raised before.',
      metric: { value: '15 → 70', label: 'follow-ons raised a day after moving them into the system' },
      tags: ['User research', 'Prototyping', 'Data modelling', 'Next.js'],
    },
    {
      title: 'Rebuilding the scheduling integration',
      summary:
        'Repairs Hub depends on DRS, an external scheduling system, to plan when operatives visit. The integration was notoriously unreliable. Sometimes jobs did not update, and sometimes it crashed entirely. It was a known risk that nobody had managed to solve, so I took it on and rebuilt it. The old integration polled DRS in the background, checking order after order for changes whether or not anyone was looking at them. In the DRS documentation I found a poorly defined endpoint that returns the jobs assigned to a single operative. That meant we could fetch an operative\'s jobs only when they open them, instead of checking every job for updates.',
      outcome: 'Requests to DRS fell from about 171,000 to 16,000 per weekday, and the integration has not gone down once since the rebuild. Jobs stay up to date, and the team no longer spends its time firefighting it.',
      metric: { value: '~90%', label: 'fewer requests to the scheduling system' },
      tags: ['C#', '.NET', 'SOAP', 'Adapter pattern'],
    },
    {
      title: 'Recycling calendar',
      summary:
        'Colchester collects recycling and rubbish from about 85,000 properties, on different routes, days and weeks. For years the council printed and posted around 45,000 paper calendars, and those calendars did not match the collection days or weeks of about 20,000 households. Working with a designer, I built an online calendar driven by the council\'s route and address data. Residents enter their address and see their own collection days, what is being collected, and future dates so they can plan ahead. They can also download an A4 PDF that prints without colour, because many people pin it to the fridge. Customer service staff use the same PDF for the residents who need a printed copy.',
      outcome: 'The council stopped printing and posting calendars, saving over £50,000 a year, and every household now gets a calendar that matches its own collections.',
      metric: { value: '£50k', label: 'in yearly printing and postage costs eliminated' },
      tags: ['Accessibility', 'WCAG', 'C#'],
    },
  ],
  principles: [
    { title: 'Pragmatic, not clever', text: 'I look for the simplest thing that solves the real problem. Complex problems rarely need complex solutions. Sometimes Google Sheets is better than building a new system.' },
    { title: 'Fix the time sucks', text: 'If something keeps eating the team’s time, I would rather fix it properly than keep working around it. Rebuilding the scheduling integration ended the constant firefighting.' },
    { title: 'Take ownership', text: 'When something needs an owner, I step up. I took on Repairs Hub when the lead developer left, and the integration nobody had managed to fix. If something is everybody’s responsibility, it is nobody’s.' },
    { title: 'Be honest about mistakes', text: 'Mistakes are how people and teams learn. I own mine openly, and try to make it safe for others to do the same.' },
    { title: 'Always learning', text: 'I learn best by building. Personal projects got me my first developer role, and I still use side projects to learn something new.' },
  ],
  skillGroups: [
    { label: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Elixir'] },
    { label: 'Backend', items: ['.NET', 'Node.js', 'Entity Framework', 'PostgreSQL'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
    { label: 'Testing', items: ['NUnit', 'Moq', 'Jest', 'Cypress'] },
    { label: 'Cloud & delivery', items: ['AWS (S3, Lambda)', 'Docker', 'Terraform', 'CircleCI', 'GitHub'] },
    { label: 'Practices', items: ['Agile', 'TDD', 'CI/CD', 'Code review', 'Pair programming', 'WCAG', 'GDS standards'] },
  ],
  skills: ['C#', '.NET', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'AWS', 'Terraform', 'Docker', 'Jest', 'Cypress'],
  now: ['Building a chess app', 'Building a pomodoro timer', 'Learning Elixir and functional programming', 'Mentoring developers'],
};

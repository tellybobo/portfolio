
export const projects = [
  {
    title: 'Global Logistics Shipping Agency',
    description:
      'A shipment tracking system where admins manage shipments and clients track them with a unique tracking number.',
    bullets: [
      'Built an admin dashboard to create, edit and update shipment and client records',
      'Auto-generates unique tracking numbers and exposes shipment data through REST API endpoints',
      'Built a responsive tracking page where clients paste a number to see their shipment details instantly',
      'Sends email notifications using the SendGrid API',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'SendGrid', 'Render'],
    live: 'https://client-side-94ot.onrender.com/',
    GitHub: 'https://github.com/tellybobo/tracking-app-clean',
  },
  {
    title: 'Expense Tracker',
    description:
      'A full-stack expense tracker where each user has a private account, their own transactions and their own monthly budget.',
    bullets: [
      'Secure registration and login (hashed passwords, JWT sessions); each user sees only their own data',
      'Add, edit and delete transactions, with filters by type and category and search by title',
      'Monthly budget with progress bar and remaining amount',
      'Income vs. expenses chart (6 months) and spending-by-category chart',
      'Fully responsive on phone and laptop',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'React Router', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    note: 'Backend is on a free plan, so the first load may take 30 seconds.',
    live: 'https://expense-tracker-three-bay-14.vercel.app/',
    GitHub: 'https://github.com/tellybobo/expense-tracker',
  },
]
console.log(projects);
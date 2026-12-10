export type TimelineItem = {
  period: string;
  title: string;
  organisation: string | null;
  description: string | null;
  details?: string[];
};

export const experience: TimelineItem[] = [
  {
    period: 'November 2025 – February 2026',
    title: 'Data Science Intern',
    organisation: 'Adviktech Beat Services OPC',
    description: null,
    details: [
      'Data preprocessing, exploratory data analysis, and feature engineering for ML workflows',
      'Model development and evaluation using Python and Scikit-learn',
      'Performance assessment with accuracy, precision, recall, and F1-score',
      'Data visualization, reporting, and technical documentation using Pandas, NumPy, and Matplotlib'
    ]
  }
];

export const education: TimelineItem[] = [
  {
    period: '2022 – 2026 · CGPA: 8.55 / 10',
    title: 'B.Tech in Information Technology',
    organisation: 'Gautam Buddha University',
    description: null
  }
];

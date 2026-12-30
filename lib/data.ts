export const links = {
  email: "sathiya0881@gmail.com",
  linkedin: "https://www.linkedin.com/in/sathiya366059",
  github: "https://github.com/SATHIYA-49",
};
export type TimelineEntry = {
  date: string;
  title: string;
  description: string;
  organization?: string;
  location?: string;
  responsibilities?: string[];
  skills?: string[];
};
export const nav = ["About","Skills","Projects","Experience","Education","Certifications","Contact"];
export const skills = [
  ["Programming and query", "Python, SQL"],
  ["Analysis", "Data analysis, analytical problem-solving"],
  ["Visualization and reporting", "Power BI, Excel, dashboard creation, business reporting"],
];
export const projects = [
  { title: "GoMart competitor analytics", image: "gomart.png", status: "",
    summary: "A competitive market study for GoMart covering Swiggy, Zomato, Blinkit, Zepto and BigBasket.",
    details: [["My part","Power BI competitor dashboard with slicers, SWOT analysis and opportunity matrix (two tasks in a ten-task framework)."],["Problem","Understand where competitors are strong and where gaps remain."],["Tools","Power BI, SWOT analysis"]] },
];
export const experience: TimelineEntry[] = [
  {
    date: "22 June – 21 July 2026",
    title: "Data Analytics Intern",
    organization: "Imaggar Technologies",
    description:
      "30 days of practical training in data analysis with Python, SQL and Excel, data visualization, dashboard creation and business reporting.",
  },
  {
    date: "July 2024 – August 2024 · 2 Months",
    title: "Data Analyst Intern",
    organization: "Tech Vaseegrah",
    location: "Thanjavur, Tamil Nadu, India",
    description:
      "Completed a two-month internship focused on practical data analysis and visualization.",
    responsibilities: [
      "Worked with Excel and spreadsheets to organize and manage data.",
      "Performed data cleaning to improve data quality and consistency.",
      "Created data visualizations to present information clearly.",
      "Gained practical exposure to data analysis workflows and spreadsheet-based reporting.",
    ],
    skills: ["Excel", "Spreadsheet Management", "Data Cleaning", "Data Visualization"],
  },
];
export const education: TimelineEntry[] = [
  {
    date: "2025 – 2027",
    title: "M.Sc. Data Science",
    description: "Department of Informatics, PMIST, Thanjavur. Final year.",
  },
  {
    date: "2022 – 2025",
    title: "B.Sc. Data Science",
    description: "Periyar Maniammai Institute of Science and Technology",
  },
];

export const projects: {
  title: string;
  description: string;
  href: string;
  gradient: string;
  linkType: "demo" | "repository";
  category?: string;
}[] = [
  {
    title: "Delta Solar Energy",
    description:
      "A French-language solar energy landing page that presents installation services and guides visitors toward requesting a quote.",
    href: "https://delta-solar-energy.vercel.app/",
    gradient: "from-amber-400 via-orange-500 to-yellow-300",
    linkType: "demo",
    category: "Landing page",
  },
  {
    title: "Electricité",
    description:
      "A service-focused landing page for an electrical contractor, showcasing installation, repairs, safety upgrades, and quote requests.",
    href: "https://electric-project-olive.vercel.app/",
    gradient: "from-sky-400 via-blue-500 to-indigo-500",
    linkType: "demo",
    category: "Landing page",
  },
  {
    title: "CVora",
    description:
      "An AI-powered CV analysis product that scores resumes, checks ATS readability, and offers practical improvement recommendations.",
    href: "https://cvora-front.vercel.app/",
    gradient: "from-indigo-400 via-blue-500 to-cyan-400",
    linkType: "demo",
    category: "Web application",
  },
  {
    title: "SerOps Project",
    description:
      "A Web platform where you can monitor your servers and services in real-time and the IA model will auto analyse and suggest actions to fix the issues detected.",
    href: "http://5.161.252.26:3003",
    gradient: "from-violet-500 via-purple-500 to-blue-500",
    linkType: "demo",
  },
  {
    title: "Plantz",
    description:
      "A web platform where you can upload an image of a plant and our IA system will auto detect the plant name also the disease if it is diseased.",
    href: "https://github.com/Abdelkaderbh/plants-app",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    linkType: "repository",
  },
  {
    title: "RH management APP",
    description:
      "A web application to manage human resources tasks such as employee records, attendance, and performance evaluations.",
    href: "https://github.com/Abdelkaderbh/gestion-rh-api",
    gradient: "from-green-500 via-teal-500 to-cyan-500",
    linkType: "repository",
  },
  {
    title: "Stock Management",
    description:
      "A comprehensive inventory management system with real-time tracking and reporting features.",
    href: "https://github.com/Abdelkaderbh/stock-management",
    gradient: "from-pink-500 via-red-500 to-orange-500",
    linkType: "repository",
  },
  {
    title: "Online Pharmacy",
    description:
      "A web application for managing online prescriptions and medication orders.",
    href: "https://github.com/Abdelkaderbh/Online-Pharmacy-Project",
    gradient: "from-yellow-500 via-orange-500 to-red-500",
    linkType: "repository",
  },
  {
    title: "Portfolio Website",
    description:
      "A modern portfolio website showcasing projects with interactive animations.",
    href: "https://github.com/yourproject6",
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    linkType: "repository",
  },
];
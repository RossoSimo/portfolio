import { StaticImageData } from "next/image";

import easycatastoLogo from "@/assets/images/works/easycatasto.webp";

export interface WorkExperience {
    title: string;
    role: string;
    location: string;
    startDate: Date;
    endDate: Date | null;
    description: string;
    technologies: string[];
    logo: StaticImageData;
}

export const workExperiences: (WorkExperience & { relevant: boolean })[] = [
    {
        title: "Easycatasto",
        role: "Software Engineer",
        location: "Italy (Remote)",
        startDate: new Date("2024-10-01"),
        endDate: null,
        description: "Spearheaded the end-to-end development of a prop-tech platform that revolutionized how over 200 real-estate agents handle property data. By automating tedious cadastral workflows, I restored up to 4 hours of productivity to each agent's day. I architected the entire application with a Django/PostgreSQL backend and built a Celery/Redis scraping engine for async data aggregation. Beyond the code, I designed a resilient, decoupled AWS infrastructure.",
        technologies: ["Python", "HTML", "JavaScript", "CSS", "Django", "Redis", "Celery", "Docker"],
        logo: easycatastoLogo,
        relevant: true,
    },
    {
        title: "Travelling Languages",
        role: "Web Developer Intern",
        location: "Dublin, Ireland",
        startDate: new Date("2022-06-01"),
        endDate: new Date("2022-07-01"),
        description: "Assisted in the development and maintenance of web applications using React and Node.js.",
        technologies: ["Javascript", "PHP", "HTML"],
        logo: easycatastoLogo,
        relevant: true,
    },
];
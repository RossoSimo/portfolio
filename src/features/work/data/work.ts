import { StaticImageData } from "next/image";

import easycatastoLogo from "@/assets/images/works/easycatasto.webp";
import travellingLanguagesLogo from "@/assets/images/works/tl.webp";
import previnetLogo from "@/assets/images/works/previnet.webp";

export interface WorkExperience {
    title: string;
    role: string;
    location: string;
    startDate: Date;
    endDate: Date | null;
    highlights: string[];
    technologies: string[];
    logo?: StaticImageData;
}

export const workExperiences: (WorkExperience & { relevant: boolean })[] = [
    {
        title: "Easycatasto",
        role: "Software Engineer",
        location: "Italy (Remote)",
        startDate: new Date("2024-10-01"),
        endDate: null,
        highlights: [
            "Primary developer of a production platform used by ~200 real-estate agents, automating cadastral and property-data workflows that previously required 3–4 hours of manual work and can now be completed in seconds.",
            "Designed and implemented the application backend with Python, Django and PostgreSQL.",
            "Developed automated data scrapers to retrieve cadastral maps, property-owner information and related property data, with background processing on Celery and Redis.",
            "Designed and deployed the production infrastructure on AWS: Django and Celery workers on dedicated EC2 instances, RDS for PostgreSQL and S3 for invoices, logs and images.",
            "Containerized Django, Celery and Redis with Docker and automated CI/CD deployments.",
        ],
        technologies: ["Python", "Django", "PostgreSQL", "Celery", "Redis", "AWS", "Docker"],
        logo: easycatastoLogo,
        relevant: true,
    },
    {
        title: "Travelling Languages",
        role: "Web Developer Intern",
        location: "Dublin, Ireland",
        startDate: new Date("2022-06-01"),
        endDate: new Date("2022-07-01"),
        highlights: [
            "Independently developed frontend customizations and minor PHP changes for an existing WordPress-based tourism platform offering interactive travel content for Ireland.",
        ],
        technologies: ["WordPress", "PHP", "JavaScript", "HTML", "CSS"],
        logo: travellingLanguagesLogo,
        relevant: true,
    },
    {
        title: "Previnet",
        role: "Software Developer Intern",
        location: "Treviso, Italy",
        startDate: new Date("2022-05-01"),
        endDate: new Date("2022-06-01"),
        highlights: [
            "Optimized inefficient SQL queries by restructuring JOINs and subqueries, reducing execution times from 5–10 minutes to seconds.",
            "Developed Python scripts to automate bulk database operations and support the creation and maintenance of SQL queries.",
            "Fixed frontend issues in a production web application and implemented backend changes using Java.",
            "Developed Java-based document templates for a major Italian bank using a reporting framework.",
        ],
        technologies: ["SQL", "Python", "Java"],
        logo: previnetLogo,
        relevant: true,
    },
];

export const currentExperience = workExperiences.find((experience) => experience.endDate === null);

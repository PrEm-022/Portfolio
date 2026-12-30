import React from "react";
import { Briefcase, Building2, MapPin, ExternalLink } from "lucide-react";

const experiences = [

{
  role: "Full Stack Development Intern",
  company: "Evol Technobits Digital Pvt. Ltd.",
  location: "Vadodara, Gujarat",
  product: "Office Manager – TrueValue Platform",
  website: "https://truevalueplatform.com",
  bullets: [
    "Contributed to Office Manager, a multi-tenant SaaS product for workplace and business operations management.",
    "Developed modules for service requests, job management, approvals, asset and inventory management, and expense tracking.",
    "Worked on workflow automation, role-based access control (RBAC), notifications, and multi-site operations.",
    "Enhanced frontend interfaces, backend business logic, REST API integrations, and operational dashboards.",
    "Improved software license management, cost tracking, and partial payment workflows.",
    "Performed end-to-end testing, debugging, permission validation, and UI/UX optimization."
  ],
  duration: "[2026] - Present"
},

  
  {
    role: "MERN Stack Developer Trainee",
    bullets: [
      "Completed MERN Stack training, specializing in full-stack web application development.",
      "Developed responsive, high-performance web applications using React.js, Next.js, Node.js, and Express.js.",
      "Built robust RESTful APIs and managed MongoDB database schemas and data integration.",
      "Implemented secure user authentication and authorization workflows using JWT and bcrypt.",
      "Designed reusable, component-based user interfaces adhering to modern frontend best practices.",
      "Managed project repositories, full-stack deployments, and version control using Git and GitHub."
    ],
    duration: "Jan 2026 - Oct 2026"
  },
  {
    role: "Web Design Intern - IT Universe Techsol Pvt. Ltd.",
    bullets: [
      "Assisted in developing responsive web pages using HTML, CSS, and JavaScript",
      "Worked on UI enhancements and Website maintenance tasks.",
      "Collaborated with developers and designers to implement project requirements",
    ],
    duration: "Aug 2022 - Nov 2022",
  },
  
];

export default function Experiences() {
  return (
    <section className="w-full py-16 md:py-20 2xl:py-24 bg-gray-100/50 dark:bg-[#0b0f19] transition-colors duration-300">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 md:gap-12 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center gap-4">
          <div className="self-center">
            <div className="flex items-center justify-center rounded-xl bg-gray-200 dark:bg-gray-800 px-5 py-1 transition-colors duration-300">
              <p className="text-normal text-sm font-medium text-gray-900 dark:text-gray-200">
                Work Experience
              </p>
            </div>
          </div>
          <p className="text-normal text-lg md:text-xl max-w-xl text-center text-gray-600 dark:text-gray-300 leading-relaxed">
            Here is a quick summary of my most recent experiences:
          </p>
        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-8 mt-8 items-center w-full">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className="rounded-xl bg-white dark:bg-[#111827] shadow-md dark:shadow-2xl border border-gray-100 dark:border-gray-800/80 mx-auto flex w-full max-w-4xl flex-col justify-between gap-4 p-8 md:flex-row md:gap-8 transition-colors duration-300"
            >
              
              {/* Left Column: Logo/Icon */}
              <div className="max-md:order-1 md:w-1/4 flex items-start">
                <div className="flex items-center gap-2 text-emerald-500 font-semibold">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                    <Briefcase className="h-6 w-6 text-emerald-500" />
                  </div>
                  <span className="md:hidden text-lg text-gray-900 dark:text-gray-100">
                    {exp.role}  
                  </span>
                </div>
              </div>

              {/* Middle Column: Details */}
              <div className="flex flex-col gap-4 max-md:order-3 md:w-2/4">
                <div className="flex flex-col gap-2">
                  <p className="text-lg md:text-xl font-semibold text-gray-900 dark:text-gray-50 hidden md:block transition-colors">
                    {exp.role}
                  </p>
                  {(exp.company || exp.location) && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 dark:text-gray-400">
                      {exp.company && (
                        <span className="inline-flex items-center gap-1.5 font-medium text-gray-800 dark:text-gray-200">
                          <Building2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          {exp.company}
                        </span>
                      )}
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  )}
                  {(exp.product || exp.website) && (
                    <div className="flex flex-col gap-1 text-sm">
                      {exp.product && (
                        <p className="text-gray-600 dark:text-gray-400">
                          Product:{" "}
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {exp.product}
                          </span>
                        </p>
                      )}
                      {exp.website && (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-fit items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <span>{exp.website}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <ul className="flex list-disc pl-5 flex-col gap-2 text-gray-600 dark:text-gray-300 text-normal text-base leading-relaxed">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Duration */}
              <div className="max-md:order-2 md:w-1/4">
                <p className="text-base text-gray-500 dark:text-gray-400 md:text-right font-medium">
                  {exp.duration}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

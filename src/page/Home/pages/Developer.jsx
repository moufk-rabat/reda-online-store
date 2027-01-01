import React from "react";
import toast from "react-hot-toast";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaCode,
  FaServer,
  FaLaptopCode,
  FaDatabase,
  FaShieldAlt,
  FaTools,
  FaGraduationCap,
  FaCertificate,
  FaLanguage,
  FaDownload,
  FaCopy,
  FaCheckCircle,
  FaBriefcase,
} from "react-icons/fa";
import PageTransition from "../../../componets/PageTransition";
import "./pages.css";

const skillGroups = [
  {
    title: "Frontend",
    icon: <FaCode />,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Vite",
      "React Router",
      "Context API",
      "Bootstrap",
      "Responsive UI",
    ],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    items: ["Python", "Django", "FastAPI", "REST API Concepts"],
  },
  {
    title: "Programming",
    icon: <FaLaptopCode />,
    items: [
      "C# / .NET",
      "Java",
      "Python",
      "JavaScript",
      "Object-Oriented Programming",
    ],
  },
  {
    title: "Databases",
    icon: <FaDatabase />,
    items: ["SQL", "SQL Server", "Relational Database Design"],
  },
  {
    title: "Security & Systems",
    icon: <FaShieldAlt />,
    items: [
      "Nmap",
      "Wireshark",
      "Metasploit",
      "Kali Linux",
      "Active Directory",
      "Windows",
      "Linux",
    ],
  },
  {
    title: "Development",
    icon: <FaTools />,
    items: [
      "Git & GitHub",
      "API Testing",
      "Debugging",
      "Code Splitting (React.lazy)",
      "SPA Routing",
    ],
  },
];

const projectsTraining = [
  {
    title: "Reda Online Store & Full-Stack Web Development",
    subtitle: "Portfolio, Training & Academic Projects",
    points: [
      "Engineered a responsive React.js & Vite e-commerce SPA featuring a slide-out Mini Cart Drawer, Quick View modal, 3-product comparison, multi-currency conversion (USD/EUR/SYP), printable PDF invoices, and a Mini Admin Dashboard.",
      "Optimized bundle loading using React.lazy route-based code splitting and configured SPA routing fallbacks.",
      "Practiced backend development and REST API concepts using Python, Django, and FastAPI alongside relational SQL database design.",
      "Completed programming exercises and application concepts using C#/.NET and Object-Oriented Programming.",
    ],
  },
  {
    title: "Cybersecurity & System Administration",
    subtitle: "Practical Labs",
    points: [
      "Practiced network discovery, traffic inspection, and basic troubleshooting using Nmap and Wireshark in lab environments.",
      "Explored Kali Linux, Metasploit fundamentals, Active Directory administration, and introductory Windows Server tasks.",
      "Studied SQL Injection concepts, common attack patterns, and defensive security awareness.",
    ],
  },
];

const educationList = [
  {
    degree: "Bachelor's Degree in Information Technology",
    institution: "Syrian Virtual University",
    period: "2022 – Present",
  },
  {
    degree: "Technical Institute – Electrical Engineering",
    institution: "Damascus University",
    period: "Completed",
  },
];

const certifications = [
  {
    title: "Meta Full Stack Developer: Front-End & Back-End from Scratch",
    issuer: "Meta / Coursera • Nov 2026",
  },
  {
    title: "Google AI Essentials Specialization",
    issuer: "Google / Coursera • Aug 2026",
  },
  {
    title: "IBM Cybersecurity Fundamentals Specialization",
    issuer: "IBM / Coursera • May 2026",
  },
  {
    title: "Operating Systems: Overview, Administration, and Security",
    issuer: "Coursera / Credly",
  },
  {
    title: "Introduction to Cybersecurity Tools and Cyberattacks V3",
    issuer: "Coursera / Credly",
  },
  {
    title: "Introduction to Cybersecurity Careers",
    issuer: "Coursera / Credly",
  },
  {
    title: "Python Programming",
    issuer: "Full Course Training",
  },
  {
    title: "JavaScript Complete Course (ES6+)",
    issuer: "Training",
  },
  {
    title: "React.js Front-End Practice",
    issuer: "Training",
  },
];

const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Working Proficiency" },
];

function Developer() {
  const email = "moufkrabatdev@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("Email copied to clipboard!");
    } catch {
      toast.error("Could not copy email.");
    }
  };

  return (
    <PageTransition>
      <div className="page_section">
        <div className="container">
          {/* Hero Card */}
          <div className="dev_hero">
            <div className="dev_hero_main">
              <div className="dev_avatar">MR</div>
              <div className="dev_hero_text">
                <span className="dev_role_badge">
                  Junior Full-Stack Developer
                </span>
                <h1>Moufk Rabat</h1>
                <div className="dev_contact_chips">
                  <span>
                    <FaMapMarkerAlt /> Damascus, Syria
                  </span>
                  <a href="tel:+963937410567">
                    <FaPhoneAlt /> +963 937 410 567
                  </a>
                  <a href={`mailto:${email}`}>
                    <FaEnvelope /> {email}
                  </a>
                  <a
                    href="https://linkedin.com/in/moufk-rabat-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/moufk-rabat"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="dev_hero_actions">
              <a
                href={`${import.meta.env.BASE_URL}Moufk_Rabat_Junior_Full_Stack_Developer_CV.pdf`}
                download
                className="dev_btn_primary"
              >
                <FaDownload /> Download CV (PDF)
              </a>
              <button
                type="button"
                className="dev_btn_outline"
                onClick={handleCopyEmail}
              >
                <FaCopy /> Copy Email
              </button>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="dev_section_card">
            <h2 className="dev_section_title">Professional Summary</h2>
            <p className="dev_summary_text">
              IT student and Junior Full-Stack Developer with practical training
              in web development, programming, and database technologies.
              Skilled in JavaScript, React.js, Python, Django, FastAPI, SQL, and
              C#/.NET. Completed the Meta Full Stack Developer Professional
              Certificate, Google AI Essentials Specialization, and IBM
              Cybersecurity Fundamentals Specialization. Focused on building
              practical software solutions while continuously developing
              technical and problem-solving skills.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="dev_block">
            <h2 className="dev_section_title">Technical Skills</h2>
            <div className="dev_skills_grid">
              {skillGroups.map((group) => (
                <div className="dev_skill_card" key={group.title}>
                  <div className="dev_skill_head">
                    <span className="dev_icon_circle">{group.icon}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="dev_tags">
                    {group.items.map((skill) => (
                      <span className="dev_tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects & Practical Training */}
          <div className="dev_block">
            <h2 className="dev_section_title">Projects & Practical Training</h2>
            <div className="dev_projects_grid">
              {projectsTraining.map((proj) => (
                <div className="dev_project_card" key={proj.title}>
                  <div className="dev_project_head">
                    <span className="dev_icon_circle">
                      <FaBriefcase />
                    </span>
                    <div>
                      <h3>{proj.title}</h3>
                      <span>{proj.subtitle}</span>
                    </div>
                  </div>
                  <ul className="dev_project_list">
                    {proj.points.map((point, idx) => (
                      <li key={idx}>
                        <FaCheckCircle />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages */}
          <div className="dev_two_col">
            <div className="dev_section_card">
              <h2 className="dev_section_title">
                <FaGraduationCap /> Education
              </h2>
              <div className="dev_edu_list">
                {educationList.map((edu) => (
                  <div className="dev_edu_item" key={edu.degree}>
                    <div className="dev_edu_top">
                      <h3>{edu.degree}</h3>
                      <span className="dev_period_badge">{edu.period}</span>
                    </div>
                    <p>{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="dev_section_card">
              <h2 className="dev_section_title">
                <FaLanguage /> Languages
              </h2>
              <div className="dev_lang_list">
                {languages.map((lang) => (
                  <div className="dev_lang_item" key={lang.name}>
                    <h3>{lang.name}</h3>
                    <span className="dev_period_badge">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications & Training */}
          <div className="dev_block">
            <h2 className="dev_section_title">
              <FaCertificate /> Certifications & Training
            </h2>
            <div className="dev_certs_grid">
              {certifications.map((cert) => (
                <div className="dev_cert_card" key={cert.title}>
                  <FaCertificate className="dev_cert_icon" />
                  <div>
                    <h4>{cert.title}</h4>
                    <span>{cert.issuer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default Developer;

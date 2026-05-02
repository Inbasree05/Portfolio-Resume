import React from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Award, 
  PhoneCall,
  Database,
  ExternalLink
} from "lucide-react";
import "./App.css";

const FadeInSection = ({ children, delay = 0 }) => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
  >
    {children}
  </motion.section>
);

export default function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <motion.section 
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
           initial={{ opacity: 0, y: -20, scale: 0.9 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="profile-badge">Passionate Developer</div>
        </motion.div>
        
        <motion.h1
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.7, delay: 0.2 }}
        >
          INBASREE S
        </motion.h1>
        
        <motion.p 
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Full Stack Developer | B.Tech Information Technology
        </motion.p>

        <motion.div 
          className="contact-links"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a href="mailto:inbasreeselvaraj90@gmail.com" className="btn primary">
            <Mail size={20} /> Email Me
          </a>
          <a href="https://github.com/Inbasree05" target="_blank" rel="noreferrer" className="btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.18-.34 6.52-1.54 6.52-7.95 0-1.82-.65-3.3-1.72-4.44.17-.43.74-2.1-.17-4.39 0 0-1.4-.45-4.5 1.65a15.6 15.6 0 0 0-8 0c-3.1-2.1-4.5-1.65-4.5-1.65-.91 2.29-.34 3.96-.17 4.39-1.07 1.14-1.72 2.62-1.72 4.44 0 6.39 3.33 7.61 6.5 7.95A4.8 4.8 0 0 0 8 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg> GitHub
          </a>
          <a href="https://leetcode.com/u/INBASREE/" target="_blank" rel="noreferrer" className="btn">
            <Code2 size={20} /> LeetCode
          </a>
          <a href="https://www.linkedin.com/in/inbasree-selvaraj/" target="_blank" rel="noreferrer" className="btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg> LinkedIn
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <p className="phone">
            <PhoneCall size={18} className="section-icon" />
            +91 8778966224
          </p>
        </motion.div>
      </motion.section>

      {/* Career Objective */}
      <FadeInSection delay={0.1}>
        <h2><Briefcase className="section-icon" /> Career Objective</h2>
        <div className="glass-card">
          <p style={{ margin: 0, fontSize: '1.15rem' }}>
            To demonstrate commitment and efficiency in my work, while leveraging
            and enhancing my skills to contribute to the growth and success of the
            organization.
          </p>
        </div>
      </FadeInSection>

      {/* Education */}
      <FadeInSection delay={0.1}>
        <h2><GraduationCap className="section-icon" /> Education</h2>
        <div className="grid">
          <div className="glass-card">
            <h3>B.Tech – Information Technology</h3>
            <p className="highlight">Kongu Engineering College, Perundurai</p>
            <p>2023 – 2027</p>
            <p style={{marginTop: '15px'}}><strong style={{color: '#fff'}}>CGPA:</strong> 8.68 (till 5th semester)</p>
          </div>

          <div className="glass-card">
            <h3>HSC</h3>
            <p className="highlight">Amala Matriculation Higher Secondary School</p>
            <p>2021 – 2023</p>
            <p style={{marginTop: '15px'}}><strong style={{color: '#fff'}}>Percentage:</strong> 93.67%</p>
          </div>

          <div className="glass-card">
            <h3>SSLC</h3>
            <p className="highlight">Amala High School, Gobi</p>
            <p>2020 – 2021</p>
          </div>
        </div>
      </FadeInSection>

      {/* Skills */}
      <FadeInSection delay={0.1}>
        <h2><Code2 className="section-icon" /> Skills</h2>
        <div className="glass-card">
          <div className="skills-container">
            {["Java", "Python", "HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB", "MySQL", "Express.js"].map((skill, index) => (
              <motion.span 
                key={skill} 
                className="skill-tag"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* Projects */}
      <FadeInSection delay={0.1}>
        <h2><Database className="section-icon" /> Projects</h2>
        <div className="grid">
          <motion.div className="glass-card project-card" whileHover={{ y: -8 }}>
            <h3>
              Event Management System
              <span className="badge">Ongoing</span>
            </h3>
            <p>
              Developing an event management web application enabling booking of wedding services such as decoration, catering, photography, and venues.
            </p>
            <div className="tech-stack">
              <span>React.js</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>
            <a href="https://github.com/Inbasree05/EVENT_MANAGEMENT_SYSTEM.git" target="_blank" rel="noreferrer" className="project-link">
              View Repository <ExternalLink size={16} />
            </a>
          </motion.div>

          <motion.div className="glass-card project-card" whileHover={{ y: -8 }}>
            <h3>
              Hostel Issue Reporting System
              <span className="badge">Ongoing</span>
            </h3>
            <p>
              Developing a web application for reporting and tracking hostel issues with real-time updates and user-friendly interface.
            </p>
            <div className="tech-stack">
              <span>React.js</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
            </div>
            <a href="https://github.com/Inbasree05/Hostel_issue_reporting_system" target="_blank" rel="noreferrer" className="project-link">
              View Repository <ExternalLink size={16} />
            </a>
          </motion.div>

          <motion.div className="glass-card project-card" whileHover={{ y: -8 }}>
            <h3>
              Food Application Website
              <span className="badge">2025</span>
            </h3>
            <p>
              Developed a food ordering web application with responsive design and secure data handling.
            </p>
            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>
            <a href="https://github.com/Inbasree05/Food_Resutaurent" target="_blank" rel="noreferrer" className="project-link">
              View Repository <ExternalLink size={16} />
            </a>
          </motion.div>
        </div>
      </FadeInSection>

      {/* Achievements & Certifications */}
      <FadeInSection delay={0.1}>
        <div className="grid">
          <div>
            <h2><Award className="section-icon" /> Achievements</h2>
            <div className="glass-card h-full">
              <ul>
                <li>Received <strong>Academic Excellence Award</strong> from Kongu Vellalar Institute of Technology Trust (2023 – 2024)</li>
                <li>Secured <strong>School Second</strong> in HSC</li>
              </ul>
            </div>
          </div>
          <div>
            <h2><Award className="section-icon" /> Certifications</h2>
            <div className="glass-card h-full">
              <ul>
                <li><strong>Java Programming for Beginners</strong> – IBM</li>
                <li><strong>Privacy and Security on Online Social Media</strong> – NPTEL</li>
                <li><strong>Diploma Certification Course in Python</strong> – Grade A</li>
              </ul>
            </div>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
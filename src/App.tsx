import { useState, useEffect } from 'react';
import { ChevronDown, ClipboardCheck, TrendingUp, Workflow, ShieldCheck, BarChart3, Monitor, Mail, Menu, Linkedin, ExternalLink, Download, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', ...(projects.length > 0 ? ['projects'] : []), 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), ...(certifications.length > 0 ? ['certifications'] : []), 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "IT Business Analyst with 4+ years of experience in business requirements analysis, IT consulting, process optimisation, and Agile and Waterfall delivery across financial services and insurance. Reduced incident intake by approximately 50% through automated monitoring dashboards and streamlined requirements management across 12 services. Expertise in stakeholder management, functional specifications, user acceptance testing (UAT), SQL, Power BI, JIRA, and business transformation.";

  const experience = [
    {
      company: "Infosys Limited · Client: Northwestern Mutual (Insurance)",
      role: "Senior Systems Engineer (Business Analyst)",
      location: "India",
      dates: "Jan 2025 - Aug 2025",
      highlights: [
        "Translated business and technical requirements across 12 services into user stories, functional specifications, and acceptance criteria, reducing development rework.",
        "Led requirements elicitation and stakeholder workshops with Product Owners, business stakeholders, and development teams to define business needs and system requirements.",
        "Facilitated Agile and hybrid delivery ceremonies, coordinating cross-functional teams throughout the Software Development Life Cycle (SDLC).",
        "Managed business requirements documentation, backlog refinement, and requirements validation to align business objectives with technical solutions.",
        "Conducted system output validation, User Acceptance Testing (UAT) preparation, test scenario development, and defect triage to maintain release quality.",
        "Mentored 5 junior Business Analysts on requirements analysis, documentation standards, and project governance, accelerating readiness for billable project delivery."
      ]
    },
    {
      company: "Client: Aetna CVS Health (Health Insurance)",
      role: "Infosys Limited",
      location: "India",
      dates: "Mar 2021 - Dec 2024",
      highlights: [
        "Decreased incident volume by nearly 50% during peak operating periods by developing an automated monitoring dashboard integrating Leap with mainframe systems.",
        "Eliminated 2 recurring operational bottlenecks through root cause analysis (RCA), business process optimisation, workflow analysis, and targeted code changes.",
        "Maintained regulatory compliance, IT governance, and operational controls across 3 mission-critical healthcare and insurance applications.",
        "Led business requirements analysis and stakeholder coordination, translating business needs into functional specifications and technical requirements.",
        "Developed business process maps, workflow documentation, and functional requirements across Waterfall and hybrid software delivery methodologies.",
        "Conducted end-to-end process analysis of insurance and claims processing systems to identify operational inefficiencies and process improvement opportunities.",
        "Produced effort estimates, delivery forecasts, and change request assessments for release planning, IT change management, and business transformation initiatives.",
        "Trained and mentored 10 new team members, managing knowledge transfer, onboarding, and delivery readiness to maintain project timelines.",
        "Earned the Client Award and Insta Award in December 2022 for improving system reliability and resolving operational bottlenecks."
      ]
    }
  ];

  const projects: { title: string; subtitle: string; category: string; highlights: string[] }[] = [
    {
      title: "Automated Monitoring Dashboard",
      subtitle: "Infosys Limited · Client: Aetna CVS Health",
      category: "Process Automation",
      highlights: [
        "Developed an automated monitoring dashboard integrating Leap with mainframe systems.",
        "Decreased incident volume by nearly 50% during peak operating periods."
      ]
    },
    {
      title: "Operational Bottleneck Resolution",
      subtitle: "Infosys Limited · Client: Aetna CVS Health",
      category: "Root Cause Analysis",
      highlights: [
        "Eliminated 2 recurring operational bottlenecks through root cause analysis (RCA), business process optimisation, workflow analysis, and targeted code changes.",
        "Earned the Client Award and Insta Award in December 2022 for improving system reliability and resolving operational bottlenecks."
      ]
    },
    {
      title: "Requirements Management Across 12 Services",
      subtitle: "Infosys Limited · Client: Northwestern Mutual",
      category: "Business Analysis",
      highlights: [
        "Translated business and technical requirements across 12 services into user stories, functional specifications, and acceptance criteria, reducing development rework.",
        "Led requirements elicitation and stakeholder workshops with Product Owners, business stakeholders, and development teams."
      ]
    }
  ];

  const skillCategories = [
    {
      icon: ClipboardCheck,
      title: "Business Analysis",
      skills: ["Business Requirements Analysis", "Requirements Gathering", "Requirements Elicitation", "Requirements Documentation", "Requirements Validation", "Gap Analysis", "Functional Specifications", "User Stories", "Acceptance Criteria", "Business Process Mapping", "Workflow Analysis"]
    },
    {
      icon: TrendingUp,
      title: "IT Consulting & Business Transformation",
      skills: ["Business Process Optimisation", "IT Governance", "IT Change Management", "Business Transformation", "Root Cause Analysis (RCA)", "Incident Management", "Regulatory Compliance", "Stakeholder Requirements Management"]
    },
    {
      icon: Workflow,
      title: "Project Management & Software Delivery",
      skills: ["Agile", "Scrum", "Waterfall", "Hybrid Delivery", "Software Development Life Cycle (SDLC)", "Backlog Refinement", "Release Planning", "Effort Estimation", "Change Request Management", "Post-Implementation Support"]
    },
    {
      icon: ShieldCheck,
      title: "Software Testing & Quality Assurance",
      skills: ["User Acceptance Testing (UAT)", "Test Scenario Development", "Functional Validation", "Defect Triage", "System Output Validation"]
    },
    {
      icon: BarChart3,
      title: "Data Analytics & Business Intelligence",
      skills: ["SQL", "Python", "R", "Microsoft Power BI", "Advanced Microsoft Excel", "Data Analysis", "Data Visualisation", "Dashboard Development", "Business Intelligence Reporting"]
    },
    {
      icon: Monitor,
      title: "Tools & Technologies",
      skills: ["Jira", "Confluence", "Microsoft 365", "Mainframe Systems", "Leap", "COBOL", "JCL", "Db2", "ServiceNow"]
    }
  ];

  const education = [
    {
      school: "University of Galway",
      degree: "Master of Science (MSc) in Business Analytics",
      location: "Galway, Ireland",
      dates: "2026",
      details: ""
    },
    {
      school: "Silicon University",
      degree: "Master of Technology (MTech) in Computer Science and Engineering",
      location: "India",
      dates: "2023 - 2025",
      details: ""
    },
    {
      school: "Silicon University",
      degree: "Bachelor of Technology (BTech) in Electronics and Communication Engineering",
      location: "India",
      dates: "2016 - 2020",
      details: "First Class Honours."
    }
  ];
  const papers: { title: string; publication: string; year: string; link: string }[] = [];

  const certifications: { title: string; platform: string; description: string; link: string }[] = [
    { title: "Generative AI Leader", platform: "Google Cloud", description: "Oct 2026", link: "" },
    { title: "Google AI Essentials Specialization", platform: "Google", description: "Sep 2026", link: "" },
    { title: "Introduction to Cyber Security", platform: "Infosys Lex", description: "", link: "" },
    { title: "Microsoft Power BI Developer", platform: "Infosys Lex", description: "", link: "" },
    { title: "Microsoft Power BI Advanced Developer", platform: "Infosys Lex", description: "", link: "" },
    { title: "Business Intelligence Associate", platform: "Infosys Lex", description: "", link: "" },
    { title: "Data Management Associate", platform: "Infosys Lex", description: "", link: "" },
    { title: "Data Consulting Basics", platform: "Infosys Lex", description: "", link: "" },
    { title: "Generative AI", platform: "Infosys Lex", description: "", link: "" }
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="relative flex items-center justify-center">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 flex-shrink-0">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="absolute right-0 md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <div className="relative w-36 h-36 rounded-full mx-auto mb-6 flex items-center justify-center bg-black text-white text-4xl font-display tracking-widest border-4 border-brown/30 shadow-lg overflow-hidden">
                SN
                <img
                  src="images/image.png"
                  alt="Swagat Raj Nayak"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-black mb-6 tracking-wide leading-tight break-words">
              SWAGAT RAJ NAYAK
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              IT Business Analyst
            </div>
            <div className="text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-brown/80 mb-1">
              GALWAY, IRELAND
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="Swagat_Raj_Nayak_CV.pdf"
                download="Swagat_Raj_Nayak_CV.pdf"
                className="inline-flex items-center justify-center gap-2 bg-brown text-white px-10 py-4 font-light tracking-wide hover:bg-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Download className="w-4 h-4" />
                DOWNLOAD CV
              </a>
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'YEARS OF EXPERIENCE', value: '4+', detail: 'Financial Services & Insurance' },
              { label: 'INCIDENT REDUCTION', value: '~50%', detail: 'Automated Monitoring Dashboard' },
              { label: 'SERVICES', value: '12', detail: 'Requirements Management' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              IT business analyst combining insurance and healthcare delivery experience with an MSc in Business Analytics.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: ClipboardCheck,
                title: 'Requirements & Stakeholders',
                detail: 'Elicitation workshops, user stories, functional specifications and acceptance criteria across 12 services.'
              },
              {
                icon: TrendingUp,
                title: 'Process Optimisation',
                detail: 'Root cause and workflow analysis that removed recurring bottlenecks and cut incident volume by nearly 50%.'
              },
              {
                icon: ShieldCheck,
                title: 'Delivery & Quality',
                detail: 'Agile, Waterfall and hybrid delivery, UAT preparation, defect triage and IT governance.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Business analysis at Infosys Limited for insurance and health insurance clients.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location}{role.location && role.dates ? ' · ' : ''}{role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {projects.length > 0 && (
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Selected delivery work for insurance and health insurance clients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.highlights[0]}
                </p>

              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed methodology or technical documentation?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project details.
              </button>
            </p>
          </div>
        </div>
      </section>

      )}

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">KEY CONTRIBUTIONS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].highlights.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Business analysis, transformation, delivery, testing and analytics expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  {(edu.location || edu.dates) && (
                    <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                      {edu.location}{edu.location && edu.dates ? ' · ' : ''}{edu.dates}
                    </div>
                  )}
                </div>
                {edu.details && (
                  <p className="text-brown leading-relaxed font-light">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Papers Published Section */}
      {papers.length > 0 && (
      <section id="papers" className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">PAPERS PUBLISHED</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Research and publications in AI, machine learning, and technology.
            </p>
          </div>
          <div className="space-y-8">
            {papers.map((paper, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                <p className="text-brown font-medium mb-2">{paper.publication} · {paper.year}</p>
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                >
                  View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Certifications Section */}
      {certifications.length > 0 && (
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                {cert.description && <p className="text-brown leading-relaxed font-light">{cert.description}</p>}
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                    View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 tracking-wide leading-tight break-words">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss IT business analyst roles.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/swagat-raj-nayak-1b50551b4/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:nayakswagatraj17@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                nayakswagatraj17@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2026 Swagat Raj Nayak · IT Business Analyst.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

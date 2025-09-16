import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Code, Database, Globe, Award, BookOpen, Users, Download, ExternalLink, ChevronDown, Star, TrendingUp, Target, Zap, Briefcase, GraduationCap, Menu, X } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'achievements'];
      const scrollPosition = window.scrollY + 200;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const sections = [
    { id: 'hero', label: 'Home', icon: <Users size={18} /> },
    { id: 'about', label: 'About', icon: <Target size={18} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={18} /> },
    { id: 'projects', label: 'Projects', icon: <Code size={18} /> },
    { id: 'skills', label: 'Skills', icon: <Zap size={18} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={18} /> },
    { id: 'achievements', label: 'Achievements', icon: <Award size={18} /> }
  ];

  const stats = [
    { number: '4+', label: 'Projects Completed', icon: <Code size={24} /> },
    { number: '100%', label: 'Hit Rate Achieved', icon: <Target size={24} /> },
    { number: '3.4', label: 'GPA Score', icon: <Star size={24} /> },
    { number: '4+', label: 'Certifications', icon: <Award size={24} /> }
  ];

  const experiences = [
    {
      title: "Fullstack Developer",
      company: "Tourist Destination Recommendation System",
      period: "Aug 2024 - Jul 2025",
      location: "Final Thesis Project",
      type: "Research & Development",
      description: "Developed an innovative graph-based recommendation system using advanced machine learning algorithms",
      achievements: [
        "Implemented Random Walk with Restart (RWR) algorithm with 100% Hit Rate",
        "Built scalable system handling complex graph data with Neo4j",
        "Created interactive real-time recommendation engine",
        "Achieved high-performance data processing with Python & Streamlit"
      ],
      technologies: ["Python", "Streamlit", "MySQL", "Neo4j", "Machine Learning", "Graph Theory"],
      impact: "Revolutionary approach to tourism recommendation systems",
      featured: true
    },
    {
      title: "Web Developer",
      company: "LOCALINE - Union in Technology",
      period: "Sep - Oct 2024",
      location: "IT Days 2024 Competition",
      type: "Competition Project",
      description: "Led development of innovative web platform connecting local UMKM with global markets",
      achievements: [
        "🏆 Secured 3rd place in prestigious university competition",
        "Built scalable React-based marketplace platform",
        "Designed user-centric interface for seamless experience",
        "Enabled digital transformation for traditional businesses"
      ],
      technologies: ["React", "JavaScript", "UI/UX Design", "E-commerce", "Digital Marketing"],
      impact: "Empowered local businesses to reach international markets",
      featured: true
    },
    {
      title: "Fullstack Developer",
      company: "Mavis Betta Fish E-commerce",
      period: "Aug 2023 - Dec 2024",
      location: "Academic Project",
      type: "E-commerce Development",
      description: "Developed comprehensive e-commerce solution from concept to deployment",
      achievements: [
        "Built complete end-to-end e-commerce platform",
        "Designed responsive UI/UX for optimal user experience",
        "Implemented secure payment and inventory management",
        "Achieved Grade A for exceptional project quality"
      ],
      technologies: ["Full Stack", "PHP", "MySQL", "CSS", "Web Hosting"],
      impact: "Complete digital solution for specialty pet market"
    },
    {
      title: "Web Developer",
      company: "E-Ticketing Stadium System",
      period: "2024",
      location: "Maguwoharjo Stadium",
      type: "Digital Transformation",
      description: "Built comprehensive e-ticketing platform for stadium management",
      achievements: [
        "Developed secure booking and authentication system",
        "Implemented real-time seat availability tracking",
        "Enhanced operational efficiency for stadium management",
        "Delivered responsive cross-platform solution"
      ],
      technologies: ["PHP", "Hack", "CSS", "JavaScript", "Database Design"],
      impact: "Digitalized traditional ticketing operations"
    }
  ];

  const projects = [
    {
      title: "Graph-Based Tourism Recommender",
      category: "Machine Learning",
      description: "Advanced recommendation system using graph theory and random walk algorithms achieving 100% hit rate",
      technologies: ["Python", "Neo4j", "Streamlit", "Machine Learning"],
      metrics: "100% Hit Rate Achievement",
      status: "Production Ready",
      featured: true
    },
    {
      title: "LOCALINE Marketplace Platform",
      category: "E-commerce Web Development", 
      description: "Award-winning platform connecting local UMKM with global markets, securing 3rd place in competition",
      technologies: ["React", "JavaScript", "UI/UX", "E-commerce"],
      metrics: "🏆 3rd Place Winner",
      status: "Competition Award"
    },
    {
      title: "E-Ticketing Stadium System",
      category: "Web Application",
      description: "Digital ticketing platform with real-time booking and comprehensive management features",
      technologies: ["PHP", "MySQL", "CSS", "JavaScript"],
      metrics: "Enhanced Stadium Operations",
      status: "Deployed"
    },
    {
      title: "Village Information Portal",
      category: "Community Service",
      description: "Digital transformation initiative improving rural community access to information and services",
      technologies: ["Web Development", "Content Management", "Community Service"],
      metrics: "Enhanced Community Access",
      status: "Live & Serving Community"
    }
  ];

  const skillCategories = {
    "Programming & Development": {
      skills: ["Python", "JavaScript", "PHP", "HTML/CSS", "React", "Node.js", "Laravel"],
      level: 90,
      icon: <Code size={24} />
    },
    "Database & Analytics": {
      skills: ["MySQL", "Neo4j", "Data Analysis", "Graph Theory", "Machine Learning"],
      level: 85,
      icon: <Database size={24} />
    },
    "Frameworks & Tools": {
      skills: ["Streamlit", "SAP", "Microsoft Office", "Git", "Web Hosting"],
      level: 80,
      icon: <Globe size={24} />
    },
    "Soft Skills": {
      skills: ["Leadership", "Problem Solving", "Team Collaboration", "Critical Thinking"],
      level: 95,
      icon: <Users size={24} />
    }
  };

  const achievements = [
    {
      title: "3rd Place - Web Development Competition",
      organization: "IT Days 2024, Sanata Dharma University",
      date: "October 2024",
      description: "Recognized for innovative web solution connecting local businesses to global markets with LOCALINE platform",
      badge: "🏆 Competition Winner"
    },
    {
      title: "SAP Certified Professional",
      organization: "SAP Course Certification",
      date: "June 2025",
      description: "SAP01 - SAP Overview certification demonstrating enterprise software proficiency and business process understanding",
      badge: "🎯 Professional Certified"
    },
    {
      title: "Google Program Graduate",
      organization: "Grow with Google Program",
      date: "2024",
      description: "Completed comprehensive technology and professional development program focusing on digital skills and career advancement",
      badge: "🌟 Google Graduate"
    },
    {
      title: "Teaching Assistant Certificate",
      organization: "Sanata Dharma University",
      date: "2024",
      description: "Selected to assist in academic instruction, demonstrating subject matter expertise and communication skills",
      badge: "📚 Academic Excellence"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20"></div>
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl transition-all duration-300 ease-out"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        ></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.1),transparent_50%)]"></div>
      </div>

      {/* Fixed Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              ASR
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1 bg-white/5 rounded-full p-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    activeSection === section.id
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg scale-105'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {section.icon}
                  <span className="text-sm font-medium">{section.label}</span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <button className="hidden md:flex bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform items-center space-x-2">
              <Download size={16} />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-white/10 rounded-xl transition-all duration-300"
                >
                  {section.icon}
                  <span>{section.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className="relative z-10">
        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex items-center justify-center relative px-6 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8 relative">
              <div className="w-40 h-40 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/80 via-purple-500/80 to-pink-500/80 animate-pulse"></div>
                <span className="relative z-10">ASR</span>
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-400 rounded-full animate-ping"></div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-4 leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Albertus Sony
              </span>
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-white/90">
              Setiawan Rilman
            </h2>
            
            <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
              Innovative <span className="text-cyan-400 font-semibold">Fullstack Developer</span> & 
              <span className="text-purple-400 font-semibold"> Machine Learning Enthusiast</span> 
              crafting next-generation digital solutions
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a href="mailto:rilmansonny@gmail.com" className="flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20">
                <Mail size={20} className="text-cyan-400" />
                <span>rilmansonny@gmail.com</span>
              </a>
              <a href="tel:+6281236565860" className="flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20">
                <Phone size={20} className="text-green-400" />
                <span>+62 812-3656-5860</span>
              </a>
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                <MapPin size={20} className="text-red-400" />
                <span>Sleman, Yogyakarta</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <button 
                onClick={() => scrollToSection('experience')}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                View My Work
              </button>
              <a 
                href="https://www.linkedin.com/in/albertus-sony-setiawan-rilman-35a44235a/" 
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 flex items-center space-x-2"
              >
                <Linkedin size={20} />
                <span>Connect</span>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className="text-cyan-400 mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold mb-1">{stat.number}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-white/60" size={32} />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                About Me
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                  <h3 className="text-2xl font-semibold mb-4 text-cyan-400">Professional Summary</h3>
                  <p className="text-white/80 leading-relaxed text-lg">
                    Recent Computer Science graduate from Sanata Dharma University with a passion for 
                    creating innovative digital solutions. Specialized in <span className="text-purple-400 font-semibold">machine learning</span>, 
                    <span className="text-cyan-400 font-semibold"> fullstack development</span>, and 
                    <span className="text-pink-400 font-semibold"> data analysis</span>.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                  <h3 className="text-2xl font-semibold mb-4 text-purple-400">Core Competencies</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Star className="text-yellow-400" size={20} />
                      <span className="text-white/80">Advanced Algorithm Implementation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="text-yellow-400" size={20} />
                      <span className="text-white/80">Full-Stack Web Development</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="text-yellow-400" size={20} />
                      <span className="text-white/80">Machine Learning & Data Science</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="text-yellow-400" size={20} />
                      <span className="text-white/80">Leadership & Team Collaboration</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-3xl p-8 border border-cyan-400/30">
                  <h3 className="text-2xl font-semibold mb-4 text-cyan-400">Location & Availability</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="text-green-400" size={20} />
                      <span className="text-white/80">Sleman, Special Region of Yogyakarta</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Globe className="text-blue-400" size={20} />
                      <span className="text-white/80">Open for Remote & On-site Opportunities</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="text-purple-400" size={20} />
                      <span className="text-white/80">Ready for Immediate Start</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl p-8 border border-purple-400/30">
                  <h3 className="text-2xl font-semibold mb-4 text-purple-400">What I Bring</h3>
                  <ul className="space-y-2 text-white/80">
                    <li className="flex items-start space-x-2">
                      <span className="text-pink-400 mt-1">→</span>
                      <span>Innovative problem-solving approach</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-pink-400 mt-1">→</span>
                      <span>Strong analytical and critical thinking</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-pink-400 mt-1">→</span>
                      <span>Proven track record in team leadership</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-pink-400 mt-1">→</span>
                      <span>Commitment to continuous learning</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 px-6 bg-white/5">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Professional Experience
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-4"></div>
              <p className="text-white/60 text-lg">Building innovative solutions that make a difference</p>
            </div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div 
                  key={index} 
                  className={`relative group ${exp.featured ? 'bg-gradient-to-br from-cyan-500/10 to-purple-500/10' : 'bg-white/5'} backdrop-blur-md rounded-3xl p-8 border ${exp.featured ? 'border-cyan-400/30' : 'border-white/10'} hover:scale-[1.02] transition-all duration-500`}
                >
                  {exp.featured && (
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      ⭐ Featured
                    </div>
                  )}
                  
                  <div className="flex flex-wrap justify-between items-start mb-6">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <div className="flex flex-wrap items-center space-x-4 text-white/70">
                        <span className="text-cyan-400 font-semibold">{exp.company}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                        <span>•</span>
                        <span className="bg-purple-500/20 px-3 py-1 rounded-full text-sm">{exp.type}</span>
                      </div>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                      <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2 rounded-full text-cyan-300 font-semibold">
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  <p className="text-white/80 text-lg mb-6 leading-relaxed">{exp.description}</p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Key Achievements:</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start space-x-3 bg-white/5 p-4 rounded-lg">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-white/80">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span 
                          key={i} 
                          className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-200 px-3 py-1 rounded-full text-sm border border-cyan-400/30 hover:scale-105 transition-transform"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex items-center space-x-2 text-purple-400">
                      <TrendingUp size={16} />
                      <span className="font-semibold">Impact:</span>
                      <span className="text-white/80">{exp.impact}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Featured Projects
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-4"></div>
              <p className="text-white/60 text-lg">Showcasing innovation through code</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={index}
                  className={`group relative ${project.featured ? 'md:col-span-2' : ''} bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105`}
                >
                  {project.featured && (
                    <div className="absolute -top-3 -left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-1 rounded-full text-sm font-bold">
                      🌟 Flagship Project
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <ExternalLink 
                        className="text-white/60 group-hover:text-cyan-400 transition-colors cursor-pointer" 
                        size={20} 
                      />
                    </div>
                    <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                      {project.category}
                    </span>
                  </div>

                  <p className="text-white/80 mb-6 leading-relaxed">{project.description}</p>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span 
                          key={i} 
                          className="bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded text-xs border border-cyan-400/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-green-400 font-semibold text-sm">
                      📈 {project.metrics}
                    </div>
                    <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                      {project.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-6 bg-white/5">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Technical Expertise
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-4"></div>
              <p className="text-white/60 text-lg">Mastering technologies that drive innovation</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {Object.entries(skillCategories).map(([category, data], index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-500"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="text-cyan-400">{data.icon}</div>
                    <h3 className="text-xl font-bold text-white">{category}</h3>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/70">Proficiency Level</span>
                      <span className="text-cyan-400 font-semibold">{data.level}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-purple-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${data.level}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-200 px-3 py-1 rounded-full text-sm border border-purple-400/30 hover:scale-105 transition-transform"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-md rounded-3xl p-8 border border-cyan-400/30">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">Language Proficiency</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-500/20 rounded-2xl p-6 text-center border border-green-400/30">
                  <h4 className="text-xl font-bold text-white mb-2">Indonesian</h4>
                  <p className="text-green-300 text-lg mb-3">Native Speaker</p>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
                <div className="bg-blue-500/20 rounded-2xl p-6 text-center border border-blue-400/30">
                  <h4 className="text-xl font-bold text-white mb-2">English</h4>
                  <p className="text-blue-300 text-lg mb-3">Professional Working</p>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full w-4/5"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Academic Excellence
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-4"></div>
              <p className="text-white/60 text-lg">Building strong foundations for innovation</p>
            </div>

            <div className="space-y-8">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-purple-400/50 transition-all duration-500">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                      <GraduationCap className="text-white" size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">Bachelor of Computer Science</h3>
                      <p className="text-purple-300 text-lg font-semibold">Sanata Dharma University</p>
                      <p className="text-white/60">Yogyakarta, Indonesia</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2 rounded-full text-cyan-300 font-semibold mb-2">
                      Aug 2021 - Jul 2025
                    </div>
                    <div className="bg-green-500/20 px-4 py-2 rounded-full text-green-300 font-bold">
                      GPA: 3.4/4.0
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-2xl p-6 border border-purple-400/30 mb-6">
                  <h4 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Award className="text-yellow-400 mr-2" size={20} />
                    Final Thesis Project
                  </h4>
                  <div className="border-l-4 border-cyan-400 pl-6">
                    <p className="text-white/90 text-lg italic leading-relaxed">
                      "Tourist Destination Recommendation System in Magelang Regency Based on Graph with Random Walk with Restart Algorithm"
                    </p>
                    <p className="text-cyan-300 mt-3">
                      📊 Achieved 100% Hit Rate in recommendation accuracy
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <Code className="text-cyan-400 mx-auto mb-2" size={24} />
                    <p className="text-white/80 font-semibold">Advanced Programming</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <Database className="text-purple-400 mx-auto mb-2" size={24} />
                    <p className="text-white/80 font-semibold">Data Structures</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <TrendingUp className="text-green-400 mx-auto mb-2" size={24} />
                    <p className="text-white/80 font-semibold">Machine Learning</p>
                  </div>
                </div>
              </div>

              {/* Additional Experiences */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-md rounded-2xl p-6 border border-cyan-400/30">
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <Users className="text-cyan-400 mr-2" size={20} />
                    Leadership Experience
                  </h4>
                  <div className="space-y-3 text-white/80">
                    <div>
                      <p className="font-semibold text-cyan-300">Media Communication Division</p>
                      <p className="text-sm text-white/60">Student Executive Board (Dec 2021 - Dec 2022)</p>
                    </div>
                    <ul className="space-y-1 text-sm">
                      <li>• Managed social media content strategy</li>
                      <li>• Led documentation for 6 faculty programs</li>
                      <li>• Coordinated multimedia production team</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-md rounded-2xl p-6 border border-green-400/30">
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <BookOpen className="text-green-400 mr-2" size={20} />
                    Community Impact
                  </h4>
                  <div className="space-y-3 text-white/80">
                    <div>
                      <p className="font-semibold text-green-300">Village Development Project</p>
                      <p className="text-sm text-white/60">Bungmanis Village (Jun - Jul 2024)</p>
                    </div>
                    <ul className="space-y-1 text-sm">
                      <li>• Built information portal for rural community</li>
                      <li>• Enhanced digital accessibility</li>
                      <li>• Supported local economic development</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-20 px-6 bg-white/5">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Recognition & Achievements
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-4"></div>
              <p className="text-white/60 text-lg">Celebrating milestones and professional growth</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-yellow-400/50 transition-all duration-500 hover:scale-105 group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                        <Award className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                          {achievement.title}
                        </h3>
                        <p className="text-yellow-300 font-semibold">{achievement.organization}</p>
                      </div>
                    </div>
                    <div className="bg-yellow-500/20 px-3 py-1 rounded-full text-yellow-300 text-sm font-semibold">
                      {achievement.date}
                    </div>
                  </div>

                  <p className="text-white/80 mb-6 leading-relaxed">{achievement.description}</p>

                  <div className="border-t border-white/10 pt-4">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold">
                      {achievement.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="mt-16 text-center">
              <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-md rounded-3xl p-12 border border-cyan-400/30">
                <h3 className="text-3xl font-bold text-white mb-4">Ready to Collaborate?</h3>
                <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                  I'm excited to bring my skills and passion to your next project. Let's create something amazing together!
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <a 
                    href="mailto:rilmansonny@gmail.com"
                    className="bg-gradient-to-r from-cyan-500 to-purple-500 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-2xl flex items-center space-x-2"
                  >
                    <Mail size={20} />
                    <span>Get In Touch</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/albertus-sony-setiawan-rilman-35a44235a/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 flex items-center space-x-2"
                  >
                    <Linkedin size={20} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-black/80 backdrop-blur-md border-t border-white/10 py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center space-x-6 mb-6">
            <a href="mailto:rilmansonny@gmail.com" className="text-white/60 hover:text-cyan-400 transition-colors">
              <Mail size={24} />
            </a>
            <a href="tel:+6281236565860" className="text-white/60 hover:text-green-400 transition-colors">
              <Phone size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/in/albertus-sony-setiawan-rilman-35a44235a/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-blue-400 transition-colors"
            >
              <Linkedin size={24} />
            </a>
          </div>
          <p className="text-white/60">
            © 2024 Albertus Sony Setiawan Rilman. Crafted with passion and innovation.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
          40%, 43% { transform: translateY(-10px); }
          70% { transform: translateY(-5px); }
          90% { transform: translateY(-2px); }
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
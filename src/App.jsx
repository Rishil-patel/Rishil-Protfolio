import { useState, useEffect } from 'react'
import image1 from "./assets/images/image3.png"
import ProjectFinAi from "./assets/images/Project-Fin-Ai.png"
import { caseStudiesData } from "./data/caseStudiesData"
import CaseStudyPage from "./components/CaseStudyPage"


function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState(null);

  const activeCaseStudy = caseStudiesData.find((cs) => cs.id === selectedCaseStudyId) || caseStudiesData[0];

  useEffect(() => {
    const handleScroll = () => {
      // Set scrolled state for navbar backgrounds
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check active section
      const sections = ["home", "about", "skills", "services", "projects", "contact"];
      let current = "home";
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          // If scroll position is past the section start minus nav offset
          if (window.scrollY >= el.offsetTop - 120) {
            current = sectionId;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for scroll reveal animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1, // Trigger when 10% of the element is visible
    };

    const handleIntersection = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target); // Reveal only once
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const elementsToReveal = document.querySelectorAll(".reveal-on-scroll");
    elementsToReveal.forEach((el) => observer.observe(el));

    return () => {
      elementsToReveal.forEach((el) => observer.unobserve(el));
    };
  }, [selectedCaseStudyId]);

  const toggleMenu = (show) => {
    setIsMenuOpen(show);
    if (show) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    if (targetId === "case studies") {
      setSelectedCaseStudyId("fin-ai");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (selectedCaseStudyId !== null) {
      setSelectedCaseStudyId(null);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 50);
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };


  return (
    <div className="min-h-screen text-on-surface">
      {/* TopNavBar */}

      {/* Desktop Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'shadow-sm bg-surface/85 backdrop-blur-xl border-b border-white/5' : 'bg-surface/80 backdrop-blur-xl border-b border-white/5'} hidden md:block`}>
        <div className="flex justify-between items-center max-w-[1200px] mx-auto px-6 h-16">
          <div
            onClick={(e) => handleLinkClick(e, "home")}
            className="flex items-center gap-2 font-headline-sm text-headline-sm font-bold tracking-tight cursor-pointer"
          >
            <span className="material-symbols-outlined text-primary text-[22px]">terminal</span>
            <span className="font-code-label text-headline-sm">
              <span className="text-on-surface-variant">&lt;</span>
              <span className="neo-gradient-text">Rishil</span>
              <span className="text-on-surface-variant"> /&gt;</span>
            </span>
          </div>
          <div className="flex gap-8">
            {["home", "about", "services", "projects", "case studies", "contact"].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={(e) => handleLinkClick(e, sec)}
                className={`font-code-label text-code-label transition-colors pb-1 ${(selectedCaseStudyId !== null && sec === "case studies") || (selectedCaseStudyId === null && activeSection === sec)
                  ? "text-primary font-bold border-b-2 border-primary"
                  : "text-on-surface-variant font-medium hover:text-primary"
                  }`}
              >
                {sec === "case studies" ? "Case Studies" : sec.charAt(0).toUpperCase() + sec.slice(1)}
              </a>
            ))}
          </div>
          <a
            href="/Rishil_Patel_Resume.pdf"
            download="Rishil_Patel_Resume.pdf"
            className="flex items-center gap-2 bg-primary text-on-primary-container px-6 py-2 rounded-lg font-code-label text-code-label font-bold transition-all duration-200 hover:bg-primary/90 hover:shadow-[0_0_18px_rgba(142,213,255,0.35)] active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            Resume
          </a>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'shadow-xl bg-surface/95 border-b border-white/5' : 'bg-surface/80 backdrop-blur-xl border-b border-white/5'} md:hidden`}>
        <div className="flex justify-between items-center px-6 h-16 max-w-[1200px] mx-auto">
          <div
            onClick={(e) => handleLinkClick(e, "home")}
            className="flex items-center gap-2 font-headline-sm text-headline-sm font-bold tracking-tight cursor-pointer"
          >
            <span className="material-symbols-outlined text-primary text-[22px]">terminal</span>
            <span className="font-code-label text-headline-sm">
              <span className="text-on-surface-variant">&lt;</span>
              <span className="neo-gradient-text">Rishil</span>
              <span className="text-on-surface-variant"> /&gt;</span>
            </span>
          </div>
          <button onClick={() => toggleMenu(true)} className="p-2 text-primary active:scale-90 transition-transform" id="mobile-menu-trigger">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay — outside nav to escape stacking context */}
      <div
        className={`md:hidden fixed inset-0 z-[999] backdrop-blur-lg flex-col items-center justify-center gap-8 transition-all duration-300 ${isMenuOpen ? 'flex opacity-100' : 'hidden opacity-0 pointer-events-none'}`}
        id="mobile-menu"
      >
        <button onClick={() => toggleMenu(false)} className="absolute top-6 right-6 p-2 text-primary" id="close-menu">
          <span className="material-symbols-outlined">close</span>
        </button>
        {["home", "about", "services", "projects", "case studies", "contact"].map((sec) => (
          <a
            key={sec}
            onClick={(e) => {
              toggleMenu(false);
              handleLinkClick(e, sec);
            }}
            className={`font-headline-sm text-headline-sm font-bold ${(selectedCaseStudyId !== null && sec === "case studies") || (selectedCaseStudyId === null && activeSection === sec)
              ? "text-primary"
              : "text-on-surface-variant font-medium"
              }`}
            href={`#${sec}`}
          >
            {sec === "case studies" ? "Case Studies" : sec.charAt(0).toUpperCase() + sec.slice(1)}
          </a>
        ))}
        <a
          href="/Rishil_Patel_Resume.pdf"
          download="Rishil_Patel_Resume.pdf"
          onClick={() => toggleMenu(false)}
          className="mt-4 px-8 py-3 bg-gradient-to-r from-primary-container to-secondary rounded-full font-bold text-on-primary shadow-lg shadow-primary/20 flex items-center gap-2 transition-all duration-200 hover:shadow-[0_0_24px_rgba(142,213,255,0.4)] active:scale-95"
        >
          <span className="material-symbols-outlined text-[20px]">download</span>
          Resume
        </a>
      </div>

      {selectedCaseStudyId !== null ? (
        <CaseStudyPage
          caseStudy={activeCaseStudy}
          allCaseStudies={caseStudiesData}
          onSelectCaseStudy={(id) => {
            setSelectedCaseStudyId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onBackToHome={() => {
            setSelectedCaseStudyId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <>
          {/* Hero Section */}
          <section id="home">
            {/* Desktop Hero */}
            <div className="hidden md:flex min-h-screen items-center pt-16 overflow-hidden relative">
              <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10 w-full">
                <div className="md:col-span-8 space-y-6 reveal-on-scroll">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-code-label text-caption uppercase tracking-widest">
                    <span className="material-symbols-outlined text-[14px]">terminal</span>
                    Full-Stack MERN Developer
                  </div>
                  <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface leading-tight">
                    Hi, I'm <span className="neo-gradient-text">Rishil</span>
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                    I engineer high-performance, scalable web ecosystems where technical precision meets creative intuition. Specializing in the MERN stack to deliver robust digital experiences.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <a onClick={(e) => handleLinkClick(e, "projects")} className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-on-primary font-bold rounded-lg text-center hover:shadow-[0_0_20px_rgba(142,213,255,0.4)] transition-all cursor-pointer" href="#projects">
                      View Projects
                    </a>
                    <a onClick={(e) => handleLinkClick(e, "contact")} className="px-8 py-4 border border-outline-variant text-on-surface-variant font-bold rounded-lg text-center hover:border-primary hover:text-primary transition-all cursor-pointer" href="#contact">
                      Contact Me
                    </a>
                  </div>
                </div>
                <div className="hidden md:block md:col-span-4 reveal-on-scroll">
                  <div className="glass-card p-6 rounded-xl border-primary/20 relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all"></div>
                    <pre className="font-code-label text-code-label text-primary/80 overflow-hidden leading-relaxed">
                      <span className="text-secondary">const</span> <span className="text-on-surface">developer</span> = &#123;{"\n"}
                      {"  "}name: <span className="text-tertiary">"Rishil</span>,{"\n"}
                      {"  "}stack: [<span className="text-tertiary">"M"</span>, <span className="text-tertiary">"E"</span>, <span className="text-tertiary">"R"</span>, <span className="text-tertiary">"N"</span>],{"\n"}
                      {"  "}vision: <span className="text-tertiary">"Scalability"</span>,{"\n"}
                      {"  "}status: <span className="text-tertiary">"Web-Dev"</span>{"\n"}
                      &#125;;{"\n"}{"\n"}
                      <span className="text-secondary">while</span> (innovating) &#123;{"\n"}
                      {"  "}developer.build();{"\n"}
                      &#125;
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Hero */}
            <div className="md:hidden flex min-h-[795px] flex-col justify-center items-center px-6 pt-24 pb-12 hero-gradient overflow-hidden relative">
              <div className="relative z-10 text-center space-y-6 w-full reveal-on-scroll">
                <div className="inline-block px-3 py-1 glass-card rounded-full border border-primary/30">
                  <span className="font-code-label text-code-label text-primary">Available for Collaboration</span>
                </div>
                <h1 className="font-display-lg-mobile text-display-lg-mobile tracking-tight">
                  Crafting <span className="text-primary italic">Precision</span> into the MERN Stack.
                </h1>
                <p className="text-on-surface-variant max-w-sm mx-auto font-body-md text-body-md">
                  Bridging architectural logic with high-fidelity creative execution for professional web experiences.
                </p>
                <div className="flex flex-col gap-4 pt-6 w-full">
                  <button onClick={(e) => handleLinkClick(e, "projects")} className="w-full py-4 bg-gradient-to-r from-primary-container to-secondary rounded-xl font-bold text-on-primary active:scale-95 transition-transform">
                    View Portfolio
                  </button>
                  <button onClick={(e) => handleLinkClick(e, "contact")} className="w-full py-4 border border-outline-variant rounded-xl font-medium text-on-surface active:bg-white/5 transition-colors">
                    Get in Touch
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="bg-surface-container-lowest">
            {/* Desktop About */}
            <div className="hidden md:block py-[120px]">
              <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  <div className="relative reveal-on-scroll">
                    <div className="aspect-square rounded-2xl overflow-hidden glass-card p-2 border-primary/10">
                      <div className="w-full h-full rounded-xl bg-cover bg-center" style={{ backgroundImage: `url(${image1})` }} data-alt="Portrait"></div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-xl hidden sm:block">
                      <div className="font-display-lg text-headline-md text-primary font-bold">9+</div>
                      <div className="font-caption text-caption text-on-surface-variant uppercase tracking-tighter">Months Experience</div>
                      <div className="font-caption text-caption text-on-surface-variant uppercase tracking-tighter">As A Trainee</div>
                    </div>
                  </div>
                  <div className="space-y-8 reveal-on-scroll">
                    <div className="space-y-4">
                      <h2 className="font-headline-md text-headline-md text-on-surface">Front-End Developer & MERN Enthusiast</h2>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Front-End Developer with <strong>9 months</strong> of hands-on experience as a Trainee Web Developer at <strong>Digipie Technologies</strong>, building responsive, user-facing web applications with HTML, CSS, JavaScript, and React.js. Skilled in developing reusable components, integrating <strong>REST APIs</strong>, and using <strong>Git/GitHub</strong> for version control. Currently expanding into full-stack development with <strong>Node.js and MongoDB</strong>, working toward the MERN stack. Passionate about clean code, intuitive UI, and turning ideas into fast, functional web experiences.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass-card p-4 rounded-lg border-primary/5">
                        <div className="font-code-label text-code-label text-primary flex items-center gap-2 mb-1">
                          <span className="material-symbols-outlined text-[18px]">database</span> MongoDB
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full">
                          <div className="h-full bg-primary rounded-full" style={{ width: "90%" }}></div>
                        </div>
                      </div>
                      <div className="glass-card p-4 rounded-lg border-primary/5">
                        <div className="font-code-label text-code-label text-primary flex items-center gap-2 mb-1">
                          <span className="material-symbols-outlined text-[18px]">api</span> Express.js
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full">
                          <div className="h-full bg-primary rounded-full" style={{ width: "85%" }}></div>
                        </div>
                      </div>
                      <div className="glass-card p-4 rounded-lg border-primary/5">
                        <div className="font-code-label text-code-label text-primary flex items-center gap-2 mb-1">
                          <span className="material-symbols-outlined text-[18px]">rebase_edit</span> React.js
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full">
                          <div className="h-full bg-primary rounded-full" style={{ width: "95%" }}></div>
                        </div>
                      </div>
                      <div className="glass-card p-4 rounded-lg border-primary/5">
                        <div className="font-code-label text-code-label text-primary flex items-center gap-2 mb-1">
                          <span className="material-symbols-outlined text-[18px]">code</span> Node.js
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full">
                          <div className="h-full bg-primary rounded-full" style={{ width: "88%" }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile About */}
            <div className="md:hidden py-20 px-6 space-y-12">
              <div className="space-y-4 reveal-on-scroll">
                <span className="font-code-label text-code-label text-primary-container uppercase tracking-widest">01. Identity</span>
                <h2 className="font-headline-md text-headline-md">Front-End Developer.</h2>
              </div>
              <div className="glass-card rounded-2xl p-8 edge-glow space-y-6 reveal-on-scroll">
                <div className="w-24 h-24 rounded-2xl overflow-hidden glass-card p-1">
                  <div className="w-full h-full rounded-xl bg-cover bg-center" style={{ backgroundImage: `url(${image1})` }} data-alt="Portrait Small"></div>
                </div>
                <div className="space-y-4">
                  <p className="text-on-surface-variant leading-relaxed">
                    Front-End Developer with <strong>9 months</strong> of hands-on experience as a Trainee Web Developer at <strong>Digipie Technologies</strong>, building responsive, user-facing web applications with HTML, CSS, JavaScript, and React.js.
                  </p>
                  <p className="text-on-surface-variant leading-relaxed">
                    Skilled in developing reusable components, integrating <strong>REST APIs</strong>, and using <strong>Git/GitHub</strong> for version control. Currently expanding into full-stack development with <strong>Node.js and MongoDB</strong>, working toward the MERN stack.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-4">
                  <span className="px-3 py-1 glass-card border border-primary/20 rounded-lg font-code-label text-code-label text-primary">React.js</span>
                  <span className="px-3 py-1 glass-card border border-primary/20 rounded-lg font-code-label text-code-label text-primary">Node.js</span>
                  <span className="px-3 py-1 glass-card border border-primary/20 rounded-lg font-code-label text-code-label text-primary">MongoDB</span>
                  <span className="px-3 py-1 glass-card border border-primary/20 rounded-lg font-code-label text-code-label text-primary">TypeScript</span>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="relative overflow-hidden bg-surface">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(142,213,255,0.05)_0%,transparent_50%)] pointer-events-none"></div>

            {/* Desktop Skills */}
            <div className="hidden md:block py-[120px]">
              <div className="max-w-[1200px] mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="flex justify-center mb-20 reveal-on-scroll">
                  <div className="glass-card px-12 py-4 rounded-lg border-primary/30 shadow-[0_0_20px_rgba(142,213,255,0.1)]">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface tracking-[0.2em] uppercase">My Skills</h2>
                  </div>
                </div>
                {/* Tree Structure */}
                <div className="relative">
                  {/* Central Vertical Line */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant/30 -translate-x-1/2 hidden md:block"></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 relative">
                    {/* Left Branch */}
                    <div className="space-y-8 relative reveal-on-scroll">
                      <div className="absolute top-0 right-0 w-1/2 h-px bg-outline-variant/30 hidden md:block -translate-y-12"></div>
                      <div className="flex flex-wrap justify-center md:justify-end gap-3">
                        {["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "React MUI", "Tailwind CSS", "Responsive Web Design"].map((skill) => (
                          <span key={skill} className="px-4 py-2 rounded-lg border border-outline-variant/20 bg-surface-container-low text-on-surface-variant font-code-label text-caption uppercase">{skill}</span>
                        ))}
                      </div>
                    </div>
                    {/* Right Branch */}
                    <div className="space-y-8 relative reveal-on-scroll">
                      <div className="absolute top-0 left-0 w-1/2 h-px bg-outline-variant/30 hidden md:block -translate-y-12"></div>
                      <div className="flex flex-wrap justify-center md:justify-start gap-3">
                        {["Node.js (Learning)", "MongoDB (Learning)", "REST-APIs", "Git & GitHub", "Debugging & Problem-Solving"].map((skill) => (
                          <span key={skill} className="px-4 py-2 rounded-lg border border-outline-variant/20 bg-surface-container-low text-on-surface-variant font-code-label text-caption uppercase">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Bottom Grid (Unconnected) */}
                <div className="mt-24 pt-12 border-t border-outline-variant/10 reveal-on-scroll">
                  <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                    {["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "React MUI", "Tailwind CSS", "Node.js (Learning)", "MongoDB (Learning)", "RESTful APIs", "Git & GitHub", "Responsive Web Design", "Debugging & Problem-Solving"].map((skill) => (
                      <span key={skill} className="px-4 py-2 rounded-lg border border-outline-variant/20 bg-surface-container-low text-on-surface-variant font-code-label text-caption uppercase">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Skills */}
            <div className="md:hidden py-20 px-6 space-y-12">
              <div className="space-y-4 text-center reveal-on-scroll">
                <span className="font-code-label text-code-label text-primary-container uppercase tracking-widest text-center block">01.5 Expertise</span>
                <div className="inline-block px-6 py-2 glass-card rounded-lg border border-primary/30 shadow-[0_0_15px_rgba(142,213,255,0.2)]">
                  <h2 className="font-headline-sm text-headline-sm tracking-widest uppercase">My Skills</h2>
                </div>
              </div>
              <div className="relative max-w-sm mx-auto">
                {/* Vertical Center Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent -translate-x-1/2"></div>
                <div className="space-y-12 relative reveal-on-scroll">
                  {/* Frontend Group */}
                  <div className="relative flex flex-col items-center">
                    <div className="mb-4 px-3 py-1 bg-surface-container-high rounded border border-white/10 font-code-label text-xs text-on-surface-variant uppercase">Frontend</div>
                    <div className="flex flex-wrap justify-center gap-2 px-4">
                      {["HTML5", "CSS3", "JAVASCRIPT (ES6+)", "REACT.JS", "REACT MUI", "TAILWIND CSS", "RESPONSIVE WEB DESIGN"].map((skill) => (
                        <span key={skill} className="px-3 py-1 glass-card border border-primary/20 rounded-lg font-code-label text-xs text-primary">{skill}</span>
                      ))}
                    </div>
                  </div>
                  {/* Backend Group */}
                  <div className="relative flex flex-col items-center">
                    <div className="mb-4 px-3 py-1 bg-surface-container-high rounded border border-white/10 font-code-label text-xs text-on-surface-variant uppercase">Backend</div>
                    <div className="flex flex-wrap justify-center gap-2 px-4">
                      {["NODE.JS (LEARNING)", "MONGODB (LEARNING)", "RESTFUL APIs"].map((skill) => (
                        <span key={skill} className="px-3 py-1 glass-card border border-secondary/20 rounded-lg font-code-label text-xs text-secondary">{skill}</span>
                      ))}
                    </div>
                  </div>
                  {/* Tools & Design Group */}
                  <div className="relative flex flex-col items-center">
                    <div className="mb-4 px-3 py-1 bg-surface-container-high rounded border border-white/10 font-code-label text-xs text-on-surface-variant uppercase">Tools &amp; Design</div>
                    <div className="flex flex-wrap justify-center gap-2 px-4">
                      {["GIT & GITHUB", "DEBUGGING & PROBLEM-SOLVING"].map((skill) => (
                        <span key={skill} className="px-3 py-1 glass-card border border-primary/10 rounded-lg font-code-label text-xs text-on-surface-variant">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services">
            {/* Desktop Services */}
            <div className="hidden md:block py-[120px]">
              <div className="max-w-[1200px] mx-auto px-6">
                <div className="text-center mb-16 space-y-4 reveal-on-scroll">
                  <h2 className="font-headline-md text-headline-md text-on-surface">Specialized Services</h2>
                  <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Frontend */}
                  <div className="glass-card p-8 rounded-2xl flex flex-col items-center text-center group reveal-on-scroll">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[32px]">desktop_windows</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Frontend Development</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                      Crafting intuitive, responsive, and high-performance user interfaces using React and Tailwind CSS.
                    </p>
                    <ul className="text-left w-full space-y-2 font-code-label text-code-label text-on-surface-variant">
                      <li className="flex items-center gap-2"><span className="text-primary">•</span> Single Page Applications</li>
                      <li className="flex items-center gap-2"><span className="text-primary">•</span> Modern State Management</li>
                      <li className="flex items-center gap-2"><span className="text-primary">•</span> Motion &amp; Interactivity</li>
                    </ul>
                  </div>
                  {/* Backend */}
                  <div className="glass-card p-8 rounded-2xl flex flex-col items-center text-center group reveal-on-scroll">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[32px]">storage</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Backend Architecture</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                      Building secure, scalable API infrastructures and managing complex data with Node.js and MongoDB.
                    </p>
                    <ul className="text-left w-full space-y-2 font-code-label text-code-label text-on-surface-variant">
                      <li className="flex items-center gap-2"><span className="text-secondary">•</span> REST-API'S </li>
                      <li className="flex items-center gap-2"><span className="text-secondary">•</span> Database Schema Design</li>
                      {/* <li className="flex items-center gap-2"><span className="text-secondary">•</span> Serverless Microservices</li> */}
                    </ul>
                  </div>
                  {/* Fullstack */}
                  <div className="glass-card p-8 rounded-2xl flex flex-col items-center text-center group border-primary/20 bg-primary/5 reveal-on-scroll">
                    <div className="w-16 h-16 rounded-2xl bg-tertiary-container/20 flex items-center justify-center text-tertiary mb-6 group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[32px]">hub</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Full-stack Solutions  <span className='text-sm text-on-surface-variant' >(Learning Phase)</span> </h3>

                    <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                      End-to-end product development, from conceptual wireframing to cloud-native deployment.
                    </p>
                    <ul className="text-left w-full space-y-2 font-code-label text-code-label text-on-surface-variant">
                      <li className="flex items-center gap-2"><span className="text-tertiary">•</span> Enterprise SaaS Platforms</li>
                      <li className="flex items-center gap-2"><span className="text-tertiary">•</span> Cloud Infrastructure (AWS)</li>
                      <li className="flex items-center gap-2"><span className="text-tertiary">•</span> Performance Optimization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Services */}
            <div className="md:hidden py-20 px-6 space-y-12">
              <div className="space-y-4 text-center reveal-on-scroll">
                <span className="font-code-label text-code-label text-primary-container uppercase tracking-widest text-center block">02. Capabilities</span>
                <h2 className="font-headline-md text-headline-md">Core Services.</h2>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {/* Service 1 */}
                <div className="glass-card rounded-3xl p-8 flex flex-col justify-between h-64 edge-glow reveal-on-scroll">
                  <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>layers</span>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm mb-2">Frontend Mastery</h3>
                    <p className="text-on-surface-variant font-caption text-caption">Responsive, high-fidelity interfaces using React &amp; Framer Motion.</p>
                  </div>
                </div>
                {/* Service 2 */}
                <div className="glass-card rounded-3xl p-8 flex flex-col justify-between h-64 border-secondary/20 reveal-on-scroll">
                  <span className="material-symbols-outlined text-secondary text-4xl">database</span>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm mb-2">Backend Logic</h3>
                    <p className="text-on-surface-variant font-caption text-caption">Scalable API architecture and secure database modeling.</p>
                  </div>
                </div>
                {/* Service 3 */}
                <div className="glass-card rounded-3xl p-8 flex flex-col justify-between h-64 border-primary/10 reveal-on-scroll">
                  <span className="material-symbols-outlined text-primary-container text-4xl">terminal</span>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm mb-2">Cloud Strategy</h3>
                    <p className="text-on-surface-variant font-caption text-caption">Deployment pipelines and infrastructure management.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="bg-surface-container-low">
            {/* Desktop Projects */}
            <div className="hidden md:block py-[120px]">
              <div className="max-w-[1200px] mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 reveal-on-scroll">
                  <div className="space-y-4">
                    <h2 className="font-headline-md text-headline-md text-on-surface">Featured Projects</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                      A curated selection of logic-driven applications designed for scale and performance.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-all">
                      <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-all">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1  md:grid-cols-1 gap-grid-gutter">
                  {/* Project 1 */}
                  <div className="group relative glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                    <div className="aspect-video relative overflow-hidden">
                      <div className="absolute inset-0 bg-surface/50 group-hover:bg-surface/10 transition-colors z-10"></div>
                      <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url(${ProjectFinAi})` }} data-alt="DevFlow Screen"></div>
                      <div className="absolute top-4 left-4 z-20 flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md font-code-label text-[10px] text-primary border border-primary/20">REACT</span>
                        <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md font-code-label text-[10px] text-primary border border-primary/20">NODE.JS</span>
                      </div>
                    </div>
                    <div className="p-8 space-y-4">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Fin-AI: Investment Analysis Platform</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        A full-stack financial analytics dashboard offering real-time visibility into revenue, expenses, and net profit. Includes interactive trend charts,
                        comparison graphs, and category-level breakdowns to support smarter budget decisions.
                      </p>
                      <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                        <button
                          onClick={() => {
                            setSelectedCaseStudyId("fin-ai");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="font-code-label text-code-label text-primary flex items-center gap-2 hover:gap-3 transition-all cursor-pointer bg-transparent border-0 p-0 font-bold"
                        >
                          VIEW CASE STUDY <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                        </button>
                        <div className="flex gap-3">
                          <a href="https://fin-ai-adviser.vercel.app" target="_blank" rel="noopener noreferrer" className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer"><span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">open_in_new</span></a>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Project 2 */}
                  {/* <div className="group relative glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                    <div className="aspect-video relative overflow-hidden">
                      <div className="absolute inset-0 bg-surface/50 group-hover:bg-surface/10 transition-colors z-10"></div>
                      <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuACXcVCAcF2uiumDv-mVAl6k5OF7OzLQnbKLhnDt5FCEBJ95s5febTrltsI0EYhUFhrrwCsmvuxfGwWscUOMMlfpa9spwWTi76II4dlq-dSBXEwB5pTtpMfnY4ALGQ-DICMrxAnFMw5J98pRgKIR_X2kg5eOv6utvBcD28eIxOtMqxQSXlri-fM8beS04yYUTSIyYtFr3wjN2zK2NpM3PzjR4ZMHoUjATGo9tg7vP9uIfBM4Uke_HHL')" }} data-alt="Pulse Screen"></div>
                      <div className="absolute top-4 left-4 z-20 flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md font-code-label text-[10px] text-secondary border border-secondary/20">MONGODB</span>
                        <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md font-code-label text-[10px] text-secondary border border-secondary/20">SOCKET.IO</span>
                      </div>
                    </div>
                    <div className="p-8 space-y-4">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Pulse: Real-time Analytics</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        A data-intensive monitoring dashboard capable of processing 10k+ events per second with sub-millisecond latency.
                      </p>
                      <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                        <button
                          onClick={() => {
                            setSelectedCaseStudyId("pulse-analytics");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="font-code-label text-code-label text-secondary flex items-center gap-2 hover:gap-3 transition-all cursor-pointer bg-transparent border-0 p-0 font-bold"
                        >
                          VIEW CASE STUDY <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                        </button>
                        <div className="flex gap-3">
                          <span className="material-symbols-outlined text-on-surface-variant hover:text-secondary cursor-pointer">bathtub</span>
                          <span className="material-symbols-outlined text-on-surface-variant hover:text-secondary cursor-pointer">open_in_new</span>
                        </div>
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>

            {/* Mobile Projects */}
            <div className="md:hidden py-20 px-6 space-y-12">
              <div className="flex justify-between items-end reveal-on-scroll">
                <div className="space-y-4">
                  <span className="font-code-label text-code-label text-primary-container uppercase tracking-widest">03. Showcase</span>
                  <h2 className="font-headline-md text-headline-md">Selected Work.</h2>
                </div>
                <button className="text-primary font-code-label text-code-label flex items-center gap-1">
                  View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
              <div className="space-y-10 reveal-on-scroll">
                {/* Project 1 */}
                <div className="group space-y-4">
                  <div className="relative aspect-video rounded-2xl overflow-hidden glass-card">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${ProjectFinAi})` }} data-alt="Fin-AI Screen"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h3 className="font-headline-sm text-headline-sm">Fin-AI Platform</h3>
                      <span className="font-code-label text-code-label text-on-surface-variant">2024</span>
                    </div>
                    <p className="text-on-surface-variant font-body-md text-body-md">Real-time financial analytics dashboard built with React and Node.js.</p>
                    <button
                      onClick={() => {
                        setSelectedCaseStudyId("fin-ai");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="font-code-label text-code-label text-primary flex items-center gap-2 pt-2 hover:gap-3 transition-all font-bold cursor-pointer"
                    >
                      VIEW CASE STUDY <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="relative overflow-hidden">
            {/* Desktop Contact */}
            <div className="hidden md:block py-[120px]">
              <div className="max-w-[900px] mx-auto px-6 text-center">
                <div className="space-y-8 reveal-on-scroll">
                  <div className="space-y-4">
                    <h2 className="font-display-lg text-5xl lg:text-7xl whitespace-nowrap text-on-surface">Let's Build <span className="neo-gradient-text">Together</span></h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                      Have a complex project or a visionary idea? I'm currently open to new collaborations and engineering challenges.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-lg bg-surface-container-high border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">mail</span>
                      </div>
                      <div>
                        <div className="font-caption text-caption text-on-surface-variant uppercase">Email Me</div>
                        <div className="font-body-md text-body-md text-on-surface">rishilpatel2864@gmail.com</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-lg bg-surface-container-high border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">location_on</span>
                      </div>
                      <div>
                        <div className="font-caption text-caption text-on-surface-variant uppercase">Location</div>
                        <div className="font-body-md text-body-md text-on-surface">Gujarat, India </div>
                      </div>
                    </div>
                    <a href="mailto:rishilpatel2864@gmail.com" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-lg bg-surface-container-high border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">contact_mail</span>
                      </div>
                      <div>
                        <div className="font-caption text-caption text-on-surface-variant uppercase">Contact</div>
                        <div className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">+91 9016117968</div>
                      </div>
                    </a>
                  </div>
                  {/* <div className="flex gap-4 pt-4">
                    <a className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg hover:border-primary hover:text-primary transition-all" href="#">
                      <span className="material-symbols-outlined">public</span>
                    </a>
                    <a className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg hover:border-primary hover:text-primary transition-all" href="#">
                      <span className="material-symbols-outlined">code</span>
                    </a>
                    <a className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg hover:border-primary hover:text-primary transition-all" href="#">
                      <span className="material-symbols-outlined">alternate_email</span>
                    </a>
                  </div> */}
                </div>
              </div>
            </div>

            {/* Mobile Contact */}
            <div className="md:hidden py-20 px-6 text-center space-y-10">
              <div className="space-y-4 reveal-on-scroll">
                <span className="font-code-label text-code-label text-primary-container uppercase tracking-widest">04. Connection</span>
                <h2 className="font-headline-md text-headline-md">Initiate Project.</h2>
                <p className="text-on-surface-variant font-body-md text-body-md max-w-sm mx-auto">
                  Have a project or idea in mind? Let&apos;s connect and build something meaningful together.
                </p>
              </div>
              <div className="space-y-6 reveal-on-scroll">
                <div className="space-y-5">
                  <a href="mailto:rishilpatel2864@gmail.com" className="flex items-center justify-center gap-3 text-on-surface-variant hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <span className="font-body-md text-sm">rishilpatel2864@gmail.com</span>
                  </a>
                  <div className="flex items-center justify-center gap-3 text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary">location_on</span>
                    <span className="font-body-md text-sm">Gujarat, India</span>
                  </div>
                  <a href="tel:+919016117968" className="flex items-center justify-center gap-3 text-on-surface-variant hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-primary">contact_mail</span>
                    <span className="font-body-md text-sm">+91 9016117968</span>
                  </a>
                </div>
              </div>
              <div className="pt-2 flex flex-col gap-6 text-center reveal-on-scroll">
                <p className="font-code-label text-code-label text-on-surface-variant">Alternative Channels</p>
                <div className="flex justify-center gap-8">
                  <a className="text-primary hover:opacity-80" href="#"><span className="material-symbols-outlined text-3xl">public</span></a>
                  <a className="text-primary hover:opacity-80" href="#"><span className="material-symbols-outlined text-3xl">terminal</span></a>
                  <a className="text-primary hover:opacity-80" href="#"><span className="material-symbols-outlined text-3xl">alternate_email</span></a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="w-full bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-white/5 py-12 px-6">
        {/* Desktop Footer */}
        <div className="hidden md:flex justify-between items-center max-w-[1200px] mx-auto gap-8">
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2 font-headline-sm text-headline-sm font-bold">
              <span className="material-symbols-outlined text-primary text-[20px]">terminal</span>
              <span className="font-code-label text-headline-sm">
                <span className="text-on-surface-variant">&lt;</span>
                <span className="neo-gradient-text">Rishil</span>
                <span className="text-on-surface-variant"> /&gt;</span>
              </span>
            </div>
            <div className="font-body-md text-body-md text-on-surface-variant">© 2024 Rishil. Built with MERN Stack.</div>
          </div>
          <div className="flex items-center gap-6">
            {/* GitHub */}
            <a href="https://github.com/Rishil-patel" target='_blank' className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="font-code-label text-code-label">GitHub</span>
            </a>
            {/* LinkedIn */}
            <a href="www.linkedin.com/in/rishil-patel-280604r" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span className="font-code-label text-code-label">LinkedIn</span>
            </a>
            {/* Instagram */}
            <a href="https://www.instagram.com/_.rishil?utm_source=qr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors group">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
              </svg>
              <span className="font-code-label text-code-label">Instagram</span>
            </a>
          </div>
        </div>

        {/* Mobile Footer */}
        <div className="md:hidden text-center space-y-6 max-w-[1200px] mx-auto">
          <div className="flex items-center justify-center gap-2 font-headline-sm text-headline-sm font-bold">
            <span className="material-symbols-outlined text-primary text-[20px]">terminal</span>
            <span className="font-code-label text-headline-sm">
              <span className="text-on-surface-variant">&lt;</span>
              <span className="neo-gradient-text">Rishil</span>
              <span className="text-on-surface-variant"> /&gt;</span>
            </span>
          </div>
          <div className="flex justify-center gap-8">
            {/* GitHub */}
            <a href="https://github.com/Rishil-patel" className="flex flex-col items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="font-code-label text-[10px] uppercase tracking-widest">GitHub</span>
            </a>
            {/* LinkedIn */}
            <a href="www.linkedin.com/in/rishil-patel-280604r" className="flex flex-col items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span className="font-code-label text-[10px] uppercase tracking-widest">LinkedIn</span>
            </a>
            {/* Instagram */}
            <a href="https://www.instagram.com/_.rishil?utm_source=qr" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
              </svg>
              <span className="font-code-label text-[10px] uppercase tracking-widest">Instagram</span>
            </a>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant/60">
            © 2024 Rishil. Built with MERN Stack.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

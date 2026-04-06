import React, { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  Rocket,
  GraduationCap,
  Lightbulb,
  Network,
  Beaker,
  Calendar,
  ChevronLeft,
  ChevronRight,
  //Instagram,
  //Linkedin,
  //Twitter,
  ArrowRight,
  Target,
  MapPin,
  Mail,
} from "lucide-react";

function useScrollReveal() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return { ref, isVisible };
}

export default function MaranduSite() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("marandu-theme");
    if (savedTheme === "light") setIsDarkMode(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem("marandu-theme", newTheme ? "dark" : "light");
  };

  const navLinks = [
    { name: "Sobre", href: "#sobre" },
    { name: "Serviços", href: "#servicos" },
    { name: "Galeria", href: "#galeria" },
    { name: "Equipe", href: "#equipe" },
    { name: "Contato", href: "#contato" },
  ];

  const services = [
    { icon: <Rocket className="w-8 h-8" />, title: "Incubação de Startups", description: "Apoio estratégico e estrutural para tirar sua ideia do papel e escalar." },
    { icon: <GraduationCap className="w-8 h-8" />, title: "Capacitação Empreendedora", description: "Cursos, workshops e mentorias para formar líderes da nova economia." },
    { icon: <Lightbulb className="w-8 h-8" />, title: "Consultoria em Inovação", description: "Soluções personalizadas para empresas que buscam inovar seus processos." },
    { icon: <Network className="w-8 h-8" />, title: "Conexão com Mercado", description: "Ponte entre academia, startups, investidores e grandes corporações." },
    { icon: <Beaker className="w-8 h-8" />, title: "Laboratórios Criativos", description: "Espaços maker e infraestrutura de ponta para prototipação e testes." },
    { icon: <Calendar className="w-8 h-8" />, title: "Eventos e Hackathons", description: "Maratonas de programação e encontros para fomentar a cultura tech." },
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
    "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
    "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80",
  ];

  const team = [
    { name: "Prof. Dr. João Silva", role: "Diretor Executivo", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
    { name: "Dra. Maria Santos", role: "Coordenadora de Inovação", image: "https://images.unsplash.com/photo-1494790108755-2616b612b830?w=200&q=80" },
    { name: "Prof. Carlos Lima", role: "Coordenador de Startups", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80" },
    { name: "Dra. Ana Oliveira", role: "Coordenadora Acadêmica", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80" },
  ];

  const Reveal = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
    const { ref, isVisible } = useScrollReveal();
    return (
      <div
        ref={ref}
        className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"} ${className}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    );
  };

  const StudentCarousel = ({ title, startIndex }: { title: string; startIndex: number }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const scroll = (direction: "left" | "right") => {
      if (scrollRef.current) {
        const { scrollLeft, clientWidth } = scrollRef.current;
        scrollRef.current.scrollTo({ left: direction === "left" ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2, behavior: "smooth" });
      }
    };
    return (
      <div className="mb-12 relative group">
        <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
          <span className="w-8 h-1 bg-[#F5B000] inline-block"></span>
          <span className={isDarkMode ? "text-white" : "text-[#0B0F1A]"}>{title}</span>
        </h4>
        <div className="relative">
          <button onClick={() => scroll("left")} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#0B0F1A]/80 text-[#F5B000] p-2 rounded-r-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronLeft />
          </button>
          <div ref={scrollRef} className="flex gap-4 overflow-x-auto snap-x snap-mandatory py-4 px-2" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex-none snap-start group/avatar relative cursor-pointer">
                <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 ${isDarkMode ? "border-[#333]" : "border-gray-200"} group-hover/avatar:border-[#F5B000] transition-colors duration-300`}>
                  <img src={`https://i.pravatar.cc/100?img=${startIndex + i}`} alt={`Estudante ${i + 1}`} className="w-full h-full object-cover filter grayscale group-hover/avatar:grayscale-0 transition-all duration-300" />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover/avatar:opacity-100 transition-opacity bg-[#E53935] text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Ver Perfil
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => scroll("right")} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#0B0F1A]/80 text-[#F5B000] p-2 rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronRight />
          </button>
        </div>
      </div>
    );
  };

  const bg = isDarkMode ? "bg-[#0B0F1A]" : "bg-gray-50";
  const text = isDarkMode ? "text-gray-300" : "text-gray-600";
  const heading = isDarkMode ? "text-white" : "text-[#0B0F1A]";

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${bg} ${text}`}>

      {/* ── Navbar ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? isDarkMode ? "bg-[#0B0F1A]/95 backdrop-blur-md shadow-lg py-3" : "bg-white/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-6"
        }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 z-50">
            <img
              src="/marandu-logo.png"
              alt="Marandu Logo"
              className={`h-10 transition-all duration-300 ${!isDarkMode && isScrolled ? "brightness-0" : ""}`}
            />
          </a>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className={`text-sm font-semibold hover:text-[#F5B000] transition-colors ${!isScrolled || isDarkMode ? "text-gray-200" : "text-gray-800"}`}>
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4 border-l border-gray-600/30 pl-4">
              <button onClick={toggleTheme} className={`p-2 rounded-full transition-colors ${!isScrolled || isDarkMode ? "text-gray-300 hover:text-white hover:bg-white/10" : "text-gray-600 hover:text-[#0B0F1A] hover:bg-gray-100"}`} aria-label="Alternar modo claro/escuro">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <a href="#contato" className="bg-[#F5B000] hover:bg-[#F5B000]/90 text-[#0B0F1A] font-bold py-2 px-5 rounded-sm transition-all transform hover:-translate-y-0.5">
                Fale Conosco
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4 z-50">
            <button onClick={toggleTheme} className={`p-2 ${!isScrolled || isDarkMode || mobileMenuOpen ? "text-white" : "text-[#0B0F1A]"}`}>
              {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={!isScrolled || isDarkMode || mobileMenuOpen ? "text-white" : "text-[#0B0F1A]"}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <div className={`fixed inset-0 bg-[#0B0F1A] z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white hover:text-[#F5B000] transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contato" onClick={() => setMobileMenuOpen(false)} className="bg-[#F5B000] text-[#0B0F1A] font-bold py-3 px-8 rounded-sm text-xl mt-4">
            Fale Conosco
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80" alt="Coworking" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-[#0B0F1A]/90 via-[#0B0F1A]/80 to-[#0B0F1A]/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#0B0F1A] opacity-90"></div>
        </div>

        <div className="container relative z-10 px-6 max-w-5xl mx-auto text-center md:text-left">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 border border-[#F5B000]/50 text-[#F5B000] rounded-full text-xs font-bold tracking-widest uppercase mb-6 bg-[#F5B000]/10 backdrop-blur-sm">
              Agência de Inovação UEMA
            </span>
            <h1 className="text-5xl md:text-5xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
              Inovação que <br className="hidden md:block" />
              Transforma{" "}
              <span className="text-[#F5B000] relative inline-block">
                Ideias
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#F5B000]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent" />
                </svg>
              </span>{" "}
              em <span className="text-[#E53935]">Impacto</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 font-medium max-w-2xl leading-relaxed">
              Somos a agência de inovação e empreendedorismo da UEMA, conectando conhecimento acadêmico ao ecossistema de inovação do Maranhão.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#servicos" className="bg-[#F5B000] hover:bg-white text-[#0B0F1A] font-bold py-4 px-8 rounded-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(245,176,0,0.5)] flex items-center justify-center gap-2 group">
                Conheça Nossos Projetos
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#sobre" className="border-2 border-white/20 hover:border-white text-white font-bold py-4 px-8 rounded-sm transition-all duration-300 hover:bg-white/5 flex items-center justify-center">
                Saiba Mais
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs uppercase tracking-widest font-bold">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* ── Institutional ── */}
      <section id="sobre" className={`py-24 ${bg} overflow-hidden relative`}>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#F5B000]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#E53935]/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <h2 className={`text-4xl md:text-5xl font-black mb-8 leading-tight ${heading}`}>
                Infraestrutura e <span className="text-[#F5B000]">Desenvolvimento</span>
              </h2>
              <div className={`space-y-6 text-lg ${text}`}>
                <p>
                  A <strong className={heading}>Marandu</strong> nasceu com um propósito claro: ser a ponte entre o rigor da pesquisa acadêmica e a agilidade do mercado.
                </p>
                <p>
                  Nossa missão é fomentar a cultura empreendedora no Estado do Maranhão, transformando pesquisas da UEMA em negócios escaláveis, produtos inovadores e impacto social real.
                </p>
                <div className="pt-6 border-t border-gray-700/50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#E53935]/10 rounded-lg flex items-center justify-center shrink-0">
                      <Target className="w-6 h-6 text-[#E53935]" />
                    </div>
                    <div>
                      <h4 className={`font-bold text-xl mb-2 ${heading}`}>Visão de Futuro</h4>
                      <p className="text-base">Ser referência nacional em transferência de tecnologia e incubação de base tecnológica universitária até 2026.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200} className="relative">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-[#F5B000] to-[#E53935] rounded-3xl transform rotate-6 opacity-80 mix-blend-screen"></div>
                <div className={`absolute inset-0 ${isDarkMode ? "bg-[#111827]" : "bg-gray-100"} rounded-3xl transform -rotate-3 border border-gray-700/30 overflow-hidden flex items-center justify-center shadow-2xl`}>
                  <div className="relative w-full h-full p-8 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="w-3 h-3 rounded-full bg-[#E53935]"></div>
                      <div className="flex gap-2">
                        <div className="w-8 h-1 bg-gray-500/30 rounded-full"></div>
                        <div className="w-4 h-1 bg-gray-500/30 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex-1 flex items-center justify-center py-4">
                      <img
                        src="/uema-logo-vertical.png"
                        alt="UEMA — Universidade Estadual do Maranhão"
                        className="w-28 sm:w-36 md:w-44 lg:w-48 max-h-full h-auto object-contain drop-shadow-lg"
                      />
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="text-xs font-mono text-gray-500">EST. 2016</div>
                      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                        <circle cx="20" cy="20" r="19.5" stroke="currentColor" strokeOpacity="0.2" />
                        <circle cx="20" cy="20" r="10" fill="#F5B000" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={400} className="mt-24">
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y ${isDarkMode ? "border-gray-800" : "border-gray-200"}`}>
              {[
                { number: "500+", label: "Alunos Capacitados" },
                { number: "50+", label: "Startups Incubadas" },
                { number: "8", label: "Anos de Inovação" },
                { number: "30+", label: "Parcerias Ativas" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-[#F5B000] mb-2">{stat.number}</div>
                  <div className={`text-sm md:text-base font-medium uppercase tracking-wider ${text}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="servicos" className={`py-24 ${isDarkMode ? "bg-[#111827]" : "bg-gray-100"}`}>
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-5xl font-black mb-4 ${heading}`}>
                Nossos <span className="text-[#F5B000]">Serviços</span>
              </h2>
              <p className={`text-lg max-w-2xl mx-auto ${text}`}>
                Oferecemos um ecossistema completo para desenvolver talentos, modelar negócios e escalar soluções tecnológicas.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Reveal key={index} delay={index * 100}>
                <div className={`group p-8 rounded-2xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(245,176,0,0.15)] ${isDarkMode ? "bg-[#0B0F1A] border border-gray-800 hover:border-[#F5B000]/50" : "bg-white border border-gray-200 hover:border-[#F5B000]/50 shadow-sm"
                  }`}>
                  <div className={`w-16 h-16 rounded-xl mb-6 flex items-center justify-center transition-colors duration-300 ${isDarkMode ? "bg-[#111827] text-[#F5B000] group-hover:bg-[#F5B000] group-hover:text-[#0B0F1A]" : "bg-gray-50 text-[#F5B000] group-hover:bg-[#F5B000] group-hover:text-white"
                    }`}>
                    {service.icon}
                  </div>
                  <h3 className={`text-xl font-bold mb-3 ${heading}`}>{service.title}</h3>
                  <p className={text}>{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="galeria" className={`py-24 overflow-hidden ${bg}`}>
        <div className="container mx-auto px-6 mb-12">
          <Reveal>
            <h2 className={`text-4xl md:text-5xl font-black ${heading}`}>
              Nossa <span className="text-[#E53935]">Galeria</span>
            </h2>
          </Reveal>
        </div>
        <div className="w-full relative px-6 md:px-12">
          <div className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            {galleryImages.map((src, index) => (
              <Reveal key={index} delay={index * 100} className="flex-none w-72 md:w-[400px] snap-center">
                <div className="relative group rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer">
                  <img src={src} alt={`Galeria ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-transparent to-transparent opacity-60"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#E53935]/80 to-[#F5B000]/80 opacity-0 group-hover:opacity-40 transition-opacity duration-500 mix-blend-multiply"></div>
                  <div className="absolute bottom-6 left-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                      <ArrowRight className="text-[#0B0F1A] w-5 h-5 -rotate-45" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Impact ── */}
      <section className="py-24 bg-[#0B0F1A] relative border-y border-gray-800">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                Presença Marandu, <br />
                <span className="text-[#F5B000]">Contribuindo e Representando</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                Nossa atuação vai além dos muros da universidade. Estamos presentes nos principais polos de inovação, eventos nacionais e internacionais, levando as soluções nascidas no Maranhão para o mundo.
              </p>
              <div className="space-y-4">
                {[
                  "Representação na Anprotec e fóruns nacionais de inovação",
                  "Participação ativa no Ecossistema de Inovação do Maranhão",
                  "Programas de intercâmbio tecnológico interinstitucional",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-[#111827] p-4 rounded-xl border border-gray-800">
                    <div className="w-2 h-2 rounded-full bg-[#E53935] shrink-0"></div>
                    <span className="text-gray-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#F5B000] to-[#E53935] rounded-2xl opacity-20 blur-xl"></div>
                <div className="relative rounded-2xl overflow-hidden border border-gray-700 aspect-video">
                  <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80" alt="Eventos Marandu" className="w-full h-full object-cover" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-[#0B0F1A]/90 backdrop-blur-md border-l-4 border-[#F5B000] p-4 rounded-r-lg">
                      <span className="text-[#F5B000] text-xs font-bold uppercase tracking-wider mb-1 block">Destaque</span>
                      <h4 className="text-white font-bold text-lg">Hackathon UEMA 2024</h4>
                      <p className="text-gray-400 text-sm">Mais de 200 alunos construindo soluções para smart cities.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section id="equipe" className={`py-24 ${isDarkMode ? "bg-[#111827]" : "bg-gray-50"}`}>
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-5xl font-black mb-4 ${heading}`}>
                Nossos <span className="text-[#F5B000]">Coordenadores</span>
              </h2>
              <p className={`text-lg max-w-2xl mx-auto ${text}`}>Conheça a equipe que lidera a transformação e impulsiona a inovação na UEMA.</p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Reveal key={index} delay={index * 100}>
                <div className="group text-center">
                  <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#F5B000] transition-all duration-300 shadow-xl">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#E53935]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end items-center pb-4">
                      <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E53935] hover:bg-[#F5B000] hover:text-[#0B0F1A] transition-colors">
                        {/* <Linkedin size={14} /> */}
                      </a>
                    </div>
                  </div>
                  <h3 className={`text-xl font-bold mb-1 ${heading}`}>{member.name}</h3>
                  <p className="text-[#E53935] font-medium">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Students ── */}
      <section className={`py-24 ${bg} overflow-hidden`}>
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="mb-16 md:flex justify-between items-end">
              <div>
                <h2 className={`text-4xl md:text-5xl font-black mb-4 ${heading}`}>
                  Alunos em <span className="text-[#E53935]">Ação</span>
                </h2>
                <p className={`text-lg max-w-2xl ${text}`}>A força da Marandu são as pessoas. Conheça os talentos que estão construindo o futuro.</p>
              </div>
              <a href="#" className="hidden md:inline-flex items-center gap-2 text-[#F5B000] font-bold hover:text-[#E53935] transition-colors">
                Ver todos os talentos <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={100}><StudentCarousel title="Desenvolvimento Front-end" startIndex={1} /></Reveal>
          <Reveal delay={200}><StudentCarousel title="Engenharia Back-end & Dados" startIndex={11} /></Reveal>
          <Reveal delay={300}><StudentCarousel title="Negócios & Inovação" startIndex={21} /></Reveal>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer id="contato" className="bg-[#0B0F1A] pt-20 pb-10 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="flex flex-col gap-12">
              <div>
                <img src="/marandu-logo.png" alt="Marandu Logo" className="h-12 mb-4" />
              </div>
              <div>
                <img
                  src="/uema-logo.png"
                  alt="UEMA — Universidade Estadual do Maranhão"
                  className="h-14 mb-6 opacity-70 hover:opacity-100 transition-opacity duration-300 brightness-0 invert"
                />
              </div>
              <div className="flex gap-4">
                {[
                  // { Icon: Instagram, label: "Instagram" },
                  // { Icon: Linkedin, label: "LinkedIn" },
                  // { Icon: Twitter, label: "Twitter" },
                ].map(({ Icon, label }) => (
                  <a key={label} href="#" aria-label={label} className="w-10 h-10 rounded-full bg-[#111827] flex items-center justify-center text-gray-400 hover:bg-[#F5B000] hover:text-[#0B0F1A] transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6 border-b border-gray-800 pb-2">Projetos</h4>
              <ul className="space-y-3">
                {["Incubadora Universitária", "Hackathons UEMA", "Bolsas de Inovação", "Empresas Juniores", "Observatório"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-[#F5B000] transition-colors flex items-center gap-2">
                      <ChevronRight size={14} className="text-[#E53935]" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6 border-b border-gray-800 pb-2">Iniciativas</h4>
              <ul className="space-y-3">
                {["Eventos", "Notícias", "Editais Abertos", "Mural de Vagas", "Transparência"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-[#F5B000] transition-colors flex items-center gap-2">
                      <ChevronRight size={14} className="text-[#E53935]" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6 border-b border-gray-800 pb-2">Contato</h4>
              <ul className="space-y-4 text-gray-400 mb-8">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 text-[#F5B000] shrink-0" />
                  <p>Campus Universitário Paulo VI,<br />São Luís - MA, 65055-310</p>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-[#F5B000] shrink-0" />
                  <a href="mailto:marandu@uema.br" className="hover:text-white transition-colors">marandu@uema.br</a>
                </li>
              </ul>
              <div className="p-4 bg-[#111827] rounded-xl border border-gray-800">
                <p className="text-sm text-gray-300 font-medium mb-3">Assine nossa Newsletter</p>
                <div className="flex">
                  <input type="email" placeholder="Seu e-mail" className="bg-[#0B0F1A] border border-gray-700 text-white px-3 py-2 rounded-l-md w-full focus:outline-none focus:border-[#F5B000] text-sm" />
                  <button className="bg-[#E53935] hover:bg-[#F5B000] text-white hover:text-[#0B0F1A] px-3 py-2 rounded-r-md transition-colors">
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center md:flex justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Marandu — Agência UEMA de Inovação e Empreendedorismo. Todos os direitos reservados.
            </p>
            <div className="flex gap-4 justify-center text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import {useState, useEffect} from 'react';
import {
    Menu,
    X,
    Github,
    Linkedin,
    Mail,
    ExternalLink,
    Code,
    Palette,
    Zap,
    Database,
    Globe,
    Smartphone
} from 'lucide-react';

const PortfolioWebsite = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        {id: 'home', label: 'Home'},
        {id: 'about', label: 'About Me'},
        {id: 'projects', label: 'Projects'},
        {id: 'skills', label: 'Skills'},
        {id: 'contact', label: 'Contact'}
    ];

    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-stack e-commerce solution with payment integration, admin dashboard, and real-time inventory management.',
            tech: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            title: 'AI Chat Application',
            description: 'Real-time chat application with AI-powered responses, message history, and user authentication.',
            tech: ['React', 'Node.js', 'WebSocket', 'OpenAI API'],
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            title: 'Project Management Tool',
            description: 'Collaborative project management platform with kanban boards, team collaboration, and analytics.',
            tech: ['Vue.js', 'Firebase', 'Tailwind', 'Chart.js'],
            gradient: 'from-orange-500 to-red-500'
        },
        {
            title: 'Health & Fitness Tracker',
            description: 'Mobile-first fitness tracking app with workout plans, nutrition tracking, and progress analytics.',
            tech: ['React Native', 'MongoDB', 'Express', 'Redux'],
            gradient: 'from-green-500 to-teal-500'
        }
    ];

    const skills = [
        {
            name: 'Frontend Development',
            icon: Code,
            items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
            color: 'text-blue-500'
        },
        {
            name: 'Backend Development',
            icon: Database,
            items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL'],
            color: 'text-green-500'
        },
        {
            name: 'UI/UX Design',
            icon: Palette,
            items: ['Figma', 'Adobe XD', 'Responsive Design', 'Design Systems'],
            color: 'text-purple-500'
        },
        {
            name: 'Mobile Development',
            icon: Smartphone,
            items: ['React Native', 'Flutter', 'iOS', 'Android'],
            color: 'text-pink-500'
        },
        {
            name: 'DevOps & Tools',
            icon: Zap,
            items: ['Docker', 'AWS', 'CI/CD', 'Git', 'Linux'],
            color: 'text-yellow-500'
        },
        {
            name: 'Web Technologies',
            icon: Globe,
            items: ['REST APIs', 'WebSockets', 'PWA', 'SEO'],
            color: 'text-cyan-500'
        }
    ];

    const scrollToSection = (sectionId: string) => {
        setActiveSection(sectionId);
        setMobileMenuOpen(false);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({behavior: 'smooth'});
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
            {/* Navigation */}
            <nav
                className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div
                            className="text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Portfolio
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            {navItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className={`transition-colors duration-200 hover:text-blue-400 ${activeSection === item.id ? 'text-blue-400' : 'text-gray-300'}`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-gray-800 border-t border-gray-700">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="block w-full text-left px-4 py-3 hover:bg-gray-700 transition-colors"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                )}
            </nav>

            {/* Home Section */}
            <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="mb-8 animate-fade-in">
                        <div
                            className="w-32 h-32 mx-auto mb-6 rounded-full bg-linear-to-r from-blue-500 to-purple-600 p-1">
                            <div
                                className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-5xl">
                                👨‍💻
                            </div>
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        Hi, Ola Olaide
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8">
                        Full Stack Developer & Creative Problem Solver
                    </p>
                    <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
                        I build exceptional digital experiences that combine beautiful design with powerful
                        functionality.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => scrollToSection('projects')}
                            className="px-8 py-3 bg-linear-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                        >
                            View My Work
                        </button>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="px-8 py-3 border-2 border-blue-500 rounded-full font-semibold hover:bg-blue-500/10 transition-all duration-200"
                        >
                            Get In Touch
                        </button>
                    </div>
                </div>
            </section>

            {/* About Me Section */}
            <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">About Me</h2>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div
                            className="bg-linear-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
                            <h3 className="text-2xl font-semibold mb-4 text-blue-400">My Journey</h3>
                            <p className="text-gray-300 mb-4">
                                With over 5 years of experience in web development, I've had the privilege of working on
                                diverse projects ranging from startups to enterprise applications.
                            </p>
                            <p className="text-gray-300">
                                I'm passionate about creating intuitive, accessible, and performant applications that
                                solve real-world problems.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div
                                className="bg-linear-to-r from-blue-500/20 to-transparent rounded-lg p-4 border-l-4 border-blue-500">
                                <h4 className="font-semibold mb-2">🎯 What I Do</h4>
                                <p className="text-gray-300 text-sm">Full-stack development with a focus on modern web
                                    technologies and best practices.</p>
                            </div>
                            <div
                                className="bg-linear-to-r from-purple-500/20 to-transparent rounded-lg p-4 border-l-4 border-purple-500">
                                <h4 className="font-semibold mb-2">💡 My Approach</h4>
                                <p className="text-gray-300 text-sm">User-centered design meets clean, maintainable code
                                    for scalable solutions.</p>
                            </div>
                            <div
                                className="bg-linear-to-r from-pink-500/20 to-transparent rounded-lg p-4 border-l-4 border-pink-500">
                                <h4 className="font-semibold mb-2">🚀 My Goal</h4>
                                <p className="text-gray-300 text-sm">Building products that make a positive impact on
                                    people's lives.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
                <div className="max-w-6xl mx-auto w-full">
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Featured Projects</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="group relative bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105"
                            >
                                <div
                                    className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                                <div className="p-6 relative z-10">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-2xl font-bold">{project.title}</h3>
                                        <ExternalLink
                                            className="text-gray-400 group-hover:text-blue-400 transition-colors"
                                            size={20}/>
                                    </div>
                                    <p className="text-gray-400 mb-4">{project.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech, i) => (
                                            <span key={i}
                                                  className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-300">
                        {tech}
                      </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
                <div className="max-w-6xl mx-auto w-full">
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Skills & Expertise</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skills.map((skill, index) => {
                            const Icon = skill.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105"
                                >
                                    <div className="flex items-center mb-4">
                                        <Icon className={`${skill.color} mr-3`} size={24}/>
                                        <h3 className="text-xl font-semibold">{skill.name}</h3>
                                    </div>
                                    <div className="space-y-2">
                                        {skill.items.map((item, i) => (
                                            <div key={i} className="flex items-center">
                                                <div
                                                    className={`w-2 h-2 rounded-full ${skill.color.replace('text-', 'bg-')} mr-2`}></div>
                                                <span className="text-gray-300 text-sm">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
                <div className="max-w-4xl mx-auto w-full">
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Let's Connect</h2>
                    <div
                        className="bg-linear-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm border border-gray-700">
                        <p className="text-center text-xl text-gray-300 mb-8">
                            I'm always interested in hearing about new projects and opportunities.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                            <a
                                href="mailto:olaolaide@outlook.com"
                                className="flex flex-col items-center p-6 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-all duration-200 hover:transform hover:scale-105"
                            >
                                <Mail className="text-blue-400 mb-3" size={32}/>
                                <span className="font-semibold">Email</span>
                                <span className="text-sm text-gray-400">olaolaide@outlook.com</span>
                            </a>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center p-6 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-all duration-200 hover:transform hover:scale-105"
                            >
                                <Github className="text-purple-400 mb-3" size={32}/>
                                <span className="font-semibold">GitHub</span>
                                <span className="text-sm text-gray-400">@olaolaide</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/ola-olaide-8677b5310/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center p-6 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-all duration-200 hover:transform hover:scale-105"
                            >
                                <Linkedin className="text-cyan-400 mb-3" size={32}/>
                                <span className="font-semibold">LinkedIn</span>
                                <span className="text-sm text-gray-400">/in/olaolaide</span>
                            </a>
                        </div>
                        <div className="text-center">
                            <a
                                href="mailto:olaolaide@outlook.com"
                                className="inline-block px-8 py-4 bg-linear-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                            >
                                Send Me a Message
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 border-t border-gray-800 py-8">
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <p className="text-gray-400">
                        © {new Date().getUTCFullYear()} Ola Olaide
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default PortfolioWebsite;
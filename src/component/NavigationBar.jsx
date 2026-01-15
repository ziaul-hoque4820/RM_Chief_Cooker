import { useState, useEffect } from 'react';
import Logo from '../assets/chif-logo.jpg';

const NavigationBar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setIsMobileMenuOpen(false);
        }
    };

    const navItems = [
        { name: 'Home', id: 'home' },
        { name: 'About', id: 'about' },
        { name: 'Dishes', id: 'dishes' },
        { name: 'Services', id: 'services' },
        { name: 'Testimonials', id: 'testimonials' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <nav
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur shadow-lg' : 'bg-white'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 sm:h-18 md:h-20 items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center">
                        <img
                            src={Logo}
                            alt="Chef logo"
                            className="h-8 sm:h-9 md:h-10 w-auto object-contain"
                        />
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-8">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="text-sm lg:text-base font-medium text-gray-800 hover:text-amber-600 transition-colors"
                            >
                                {item.name}
                            </button>
                        ))}
                        <button
                            onClick={() => scrollToSection('booking')}
                            className="ml-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-5 lg:px-6 py-2.5 rounded-full text-sm lg:text-base font-medium shadow-md hover:shadow-amber-200 hover:scale-105 transition"
                        >
                            Book Now
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        aria-label="Toggle menu"
                        className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-gray-800 hover:bg-gray-100 transition"
                        onClick={() => setIsMobileMenuOpen((v) => !v)}
                    >
                        <span className="sr-only">Open main menu</span>
                        <div className="space-y-1.5">
                            <span className={`block h-0.5 w-6 bg-current transition ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`block h-0.5 w-6 bg-current transition ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                            <span className={`block h-0.5 w-6 bg-current transition ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="bg-white border-t">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-2">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="block w-full rounded-lg px-3 py-2.5 text-left text-base font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition"
                            >
                                {item.name}
                            </button>
                        ))}
                        <button
                            onClick={() => scrollToSection('booking')}
                            className="mt-3 w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-full font-medium shadow-md hover:shadow-amber-200 transition"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default NavigationBar;

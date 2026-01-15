/* eslint-disable react-hooks/rules-of-hooks */
import { useState, useEffect } from 'react';
import chefImage from '../assets/happy-young-cook-uniform-holding-salad.jpg';
import useCountUp from '../hooks/useCountUp';

const HeroSection = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    const stats = [
        { label: 'Years Experience', value: 9, suffix: '+' },
        { label: 'Events Catered', value: 500, suffix: '+' },
        { label: 'Client Satisfaction', value: 98, suffix: '%' },
    ];

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-[100svh] flex items-center overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 -z-10">
                <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700"
                    style={{
                        backgroundImage:
                            'url("https://images.pexels.com/photos/2064359/pexels-photo-2064359.jpeg")',
                        transform: isLoaded ? 'scale(1)' : 'scale(1.08)',
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text */}
                    <div
                        className={`text-amber-50 transition-all duration-700 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold leading-tight">
                            Mubarak
                            <span className="block text-amber-500">Rayhan</span>
                        </h1>

                        <div className="flex items-center gap-4 mt-4">
                            <span className="h-0.5 w-12 bg-amber-500" />
                            <p className="text-base sm:text-lg lg:text-2xl font-light text-amber-100">
                                Personal Chef & Culinary Artist
                            </p>
                        </div>

                        <p className="mt-6 max-w-xl text-base sm:text-lg lg:text-2xl leading-relaxed">
                            Crafting unforgettable flavors with passion
                        </p>

                        {/* CTA */}
                        <div className="mt-10 flex flex-col sm:flex-row gap-4">
                            <button className="bg-amber-500 hover:bg-amber-600 text-white px-7 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                                View Menu
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>

                            <button className="border-2 border-amber-500 text-amber-100 hover:bg-amber-500/10 px-7 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition transform hover:scale-105 flex items-center justify-center gap-2">
                                Hire Me for Event
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="mt-12 flex flex-wrap gap-6 sm:gap-10">
                            {stats.map((stat) => {
                                const animatedValue = useCountUp(stat.value, 2000);

                                return (
                                    <div key={stat.label} className="text-center">
                                        <div className="text-xl sm:text-2xl font-bold text-amber-400">
                                            {animatedValue}
                                            {stat.suffix}
                                        </div>
                                        <div className="text-xs sm:text-sm font-light">
                                            {stat.label}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Image */}
                    <div
                        className={`flex justify-center lg:justify-end transition-all duration-700 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <div className="relative">
                            <div className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-violet-500/40 shadow-2xl">
                                <img
                                    src={chefImage}
                                    alt="Chef Alexandre Dubois"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="absolute -top-2 -right-2 w-16 h-16 sm:w-24 sm:h-24 bg-amber-500/90 rounded-full animate-pulse" />
                            <div className="absolute -bottom-4 -left-4 w-24 h-24 sm:w-32 sm:h-32 bg-red-700/90 rounded-full animate-pulse" />

                            <div className="absolute -bottom-3 -right-3 bg-amber-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full shadow-lg rotate-6">
                                <span className="text-xs sm:text-sm font-semibold">⭐ 5.0 Rated</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
                <button
                    onClick={() =>
                        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="flex flex-col items-center text-amber-100 hover:text-amber-400 transition"
                >
                    <span className="text-xs tracking-widest mb-1">EXPLORE</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </button>
            </div>
        </section>
    );
};

export default HeroSection;

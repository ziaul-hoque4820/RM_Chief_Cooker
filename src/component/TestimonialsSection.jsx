import { useState, useEffect } from 'react';

const TestimonialsSection = () => {
    const [current, setCurrent] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const testimonials = [
        {
            id: 1,
            name: "Sarah Johnson",
            role: "Wedding Client",
            photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=761&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            quote:
                "Chef Alexandre made our wedding day absolutely magical. The five-course meal was the talk of the evening, and his attention to dietary restrictions was impeccable.",
            rating: 5
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Corporate Event",
            photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            quote:
                "We've hired many chefs for our corporate events, but Chef Alexandre stands out. His fusion menu impressed our international clients beyond expectations.",
            rating: 5
        },
        {
            id: 3,
            name: "Emma Rodriguez",
            role: "Private Dinner Party",
            photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            quote:
                "The private dining experience was worth every penny. From the ambiance to the exquisite flavors, it was a night our friends are still talking about months later.",
            rating: 5
        },
        {
            id: 4,
            name: "David Thompson",
            role: "Anniversary Celebration",
            photo: "https://images.unsplash.com/photo-1525875975471-999f65706a10?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            quote:
                "For our 25th anniversary, Chef Alexandre created a personalized menu that told our love story through food. It was the most romantic and delicious experience.",
            rating: 5
        },
        {
            id: 5,
            name: "Lisa & Robert Kim",
            role: "Engagement Party",
            photo: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            quote:
                "The engagement party was flawless! Chef worked with our budget and delivered a menu that felt luxurious yet approachable. Every dish was a masterpiece.",
            rating: 5
        }
    ];

    const next = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrent((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const t = setTimeout(() => setIsAnimating(false), 400);
        return () => clearTimeout(t);
    }, [current]);

    return (
        <section id="testimonials" className="py-16 sm:py-20 bg-gray-50/60">
            <div className="container mx-auto px-4 sm:px-6 lg:px-12">

                {/* Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-800 mb-4">
                        What Clients <span className="text-amber-600">Say</span>
                    </h2>
                    <div className="w-16 sm:w-20 h-1 bg-amber-500 mx-auto mb-6" />
                    <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto">
                        Hear from those who have experienced the culinary artistry firsthand
                    </p>
                </div>

                {/* Carousel */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative bg-white rounded-3xl shadow-lg p-6 sm:p-10">

                        {/* Arrows */}
                        <button
                            onClick={prev}
                            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2
              w-9 h-9 sm:w-12 sm:h-12 bg-white rounded-full shadow
              flex items-center justify-center hover:text-amber-600 transition"
                        >
                            ‹
                        </button>

                        <button
                            onClick={next}
                            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2
              w-9 h-9 sm:w-12 sm:h-12 bg-white rounded-full shadow
              flex items-center justify-center hover:text-amber-600 transition"
                        >
                            ›
                        </button>

                        {/* Content */}
                        <div className="text-center">
                            <div className="flex justify-center mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-amber-500">★</span>
                                ))}
                            </div>

                            <blockquote
                                className={`text-base sm:text-xl lg:text-2xl text-gray-700 leading-relaxed mb-6
                transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}
                            >
                                “{testimonials[current].quote}”
                            </blockquote>

                            <div
                                className={`flex items-center justify-center gap-4
                transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}
                            >
                                <img
                                    src={testimonials[current].photo}
                                    alt={testimonials[current].name}
                                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-4 border-amber-100"
                                />
                                <div className="text-left">
                                    <h4 className="font-serif font-semibold text-gray-800">
                                        {testimonials[current].name}
                                    </h4>
                                    <p className="text-sm text-amber-600">
                                        {testimonials[current].role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center gap-3 mt-6">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className={`h-3 rounded-full transition-all
                ${i === current ? 'bg-amber-500 w-8' : 'bg-gray-300 w-3'}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Trust */}
                <div className="text-center mt-12 sm:mt-16 opacity-60">
                    <p className="text-xs uppercase tracking-wider mb-4">Trusted By</p>
                    <div className="flex flex-wrap justify-center gap-6 text-gray-400 font-serif">
                        <span>Michelin Guide</span>
                        <span>•</span>
                        <span>James Beard Foundation</span>
                        <span>•</span>
                        <span>World's 50 Best</span>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default TestimonialsSection;

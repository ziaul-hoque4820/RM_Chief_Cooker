import { useState, useEffect } from 'react';

const ServicesSection = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => entry.isIntersecting && setIsVisible(true),
            { threshold: 0.2 }
        );

        const section = document.getElementById('services');
        if (section) observer.observe(section);

        return () => observer.disconnect();
    }, []);

    const services = [
        {
            id: 1,
            title: "Private Dining",
            description:
                "Exclusive multi-course meals crafted specifically for your private events, intimate gatherings, and special occasions in the comfort of your home.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22V12h6v10" />
                </svg>
            ),
            features: ["Custom Menu Design", "In-Home Preparation", "Wine Pairing", "Full Service"]
        },
        {
            id: 2,
            title: "Event Catering",
            description:
                "Professional catering services for weddings, corporate events, and large gatherings with impeccable presentation and service.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            features: ["Large Scale Events", "Staff Management", "Equipment Setup", "Timely Delivery"]
        },
        {
            id: 3,
            title: "Menu Consultation",
            description:
                "Personalized menu planning and culinary guidance to elevate your dining experiences and culinary skills.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
            features: ["Recipe Development", "Dietary Planning", "Seasonal Menus", "Cost Optimization"]
        },
        {
            id: 4,
            title: "Food Styling",
            description:
                "Professional food styling for photography, media productions, and marketing to showcase your culinary creations in their best light.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            features: ["Photography Ready", "Prop Selection", "Lighting Guidance", "Brand Alignment"]
        }
    ];

    return (
        <section id="services" className="py-16 sm:py-20 bg-gray-50/80">
            <div className="container mx-auto px-4 sm:px-6 lg:px-12">

                {/* Header */}
                <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-800 mb-4 sm:mb-6">
                        What I <span className="text-amber-600">Offer</span>
                    </h2>
                    <div className="w-16 sm:w-20 h-1 bg-amber-500 mx-auto mb-6 sm:mb-8" />
                    <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Tailored culinary experiences designed to transform your special moments
                        into unforgettable gastronomic journeys.
                    </p>
                </div>

                {/* Services */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            style={{ transitionDelay: `${index * 150}ms` }}
                            className={`group bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-8
              transition-all duration-500 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-50
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                        >
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-50 rounded-2xl flex items-center justify-center
                text-amber-600 mb-5 sm:mb-6 group-hover:bg-amber-500 group-hover:text-white
                transition-all duration-300 transform group-hover:scale-110">
                                {service.icon}
                            </div>

                            <h3 className="text-xl sm:text-2xl font-serif font-semibold text-gray-800 mb-3 sm:mb-4
                group-hover:text-amber-600 transition-colors duration-300">
                                {service.title}
                            </h3>

                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                                {service.description}
                            </p>

                            <ul className="space-y-2 mb-8">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-sm text-gray-500">
                                        <svg className="w-4 h-4 text-amber-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className="w-full sm:w-auto border-2 border-amber-500 text-amber-600
                hover:bg-amber-500 hover:text-white px-6 py-3 rounded-xl font-semibold
                transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                                Check Availability
                            </button>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className={`text-center mt-14 sm:mt-16 transition-all duration-1000 delay-700
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 max-w-xl sm:max-w-2xl mx-auto">
                        <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-4">
                            Ready to Create Something Special?
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            Let's discuss your culinary vision and create an unforgettable experience together.
                        </p>
                        <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold
              transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-200">
                            Schedule a Consultation
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ServicesSection;

import { useState, useEffect } from 'react';
import RayhanIamage from '../assets/ShaperA.jpg'
import RayhanIamage2 from '../assets/rayhan-2.png'

const AboutSection = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => entry.isIntersecting && setIsVisible(true),
            { threshold: 0.25 }
        );

        const section = document.getElementById('about');
        if (section) observer.observe(section);

        return () => observer.disconnect();
    }, []);

    const skills = [
        { name: 'Italian Cuisine', desc: 'Traditional & modern techniques', icon: '⏱️' },
        { name: 'Artistic Plating', desc: 'Visual storytelling through food', icon: '🎨' },
        { name: 'Dessert Artistry', desc: 'Sweet creations & pastry mastery', icon: '🍰' },
        { name: 'Continental Fusion', desc: 'Global flavors, local ingredients', icon: '🌍' },
    ];

    const timeline = [
        {
            year: '2025',
            title: 'Bros Burger & Steak',
            place: 'Bangkok, Thailand',
            desc: 'Secured a prestigious culinary recognition for excellence in gourmet burger and steak offerings at an internationally acclaimed restaurant in Bangkok.'
        },
        {
            year: '2023',
            title: 'Gauchos Steakhouse',
            place: 'Peekskill, New York, USA',
            desc: 'Led the kitchen at a renowned Brazilian churrasco-style steakhouse, delivering exceptional meat-centric cuisine and high-end service standards.' // US রেস্তোরাঁর অভিজ্ঞতা হিসেবে ধরেছি
        },
        {
            year: '2021',
            title: 'Texas Restaurant',
            place: 'Dhaka, Bangladesh',
            desc: 'Advanced culinary expertise through hands-on experience in a prominent fine dining restaurant in Dhaka, refining techniques in Western and fusion cuisine.'
        },
        {
            year: '2017',
            title: 'Grand Sultan Tea Resort & Golf',
            place: 'Srimangal, Sylhet',
            desc: 'Honed hospitality and gastronomy skills at one of Sylhet’s premier luxury resorts, known for world-class service and hospitality experiences.'
        },
        {
            year: '2015',
            title: 'Dynamic Football Academy',
            place: 'Dhaka, Bangladesh',
            desc: 'Developed discipline, leadership, and teamwork early in life while training within a structured sports academy environment.'
        },
    ];


    return (
        <section id="about" className="py-16 sm:py-20 lg:py-28 bg-cream/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Image */}
                    <div className={`relative transition duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                        <div className="relative overflow-hidden shadow-2xl">
                            <img
                                src={RayhanIamage}
                                className="w-full h-[280px] sm:h-[420px] lg:h-[560px] object-cover rounded-2xl"
                            />
                            <img
                                src={RayhanIamage2}
                                className="w-full h-[280px] sm:h-[420px] lg:h-[560px] object-cover mt-10 rounded-2xl"
                            />
                        </div>

                        <div className="absolute bottom-4 right-4 bg-white/90 px-4 py-3 rounded-xl shadow-lg">
                            <div className="text-center">
                                <div className="text-xl font-bold text-amber-600">11+</div>
                                <p className="text-xs text-gray-600">Years Experience</p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className={`transition duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6">
                            About <span className="text-amber-600">Chief Mubarak Rayhan</span>
                        </h2>
                        <div className="w-40 h-[2px] bg-amber-500 mb-8" />

                        <div className="mb-12">
                            <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                With over <span className="text-amber-600 font-semibold">11 years of culinary excellence</span> across
                                <span className="text-amber-600 font-semibold"> three continents</span>, my journey began in the
                                <span className="text-amber-600 font-semibold"> traditional kitchens of Tuscany</span> and evolved through
                                the <span className="text-amber-600 font-semibold">Michelin-starred restaurants of Paris and New York</span>.
                                I successfully completed my professional training from the
                                <span className="text-amber-600 font-semibold"> National Hotel & Tourism Training Institute (NHTTI)</span>
                                in <span className="text-amber-600 font-semibold">2016</span>, laying a strong foundation in classical and modern culinary techniques.
                            </p>

                            <p className="text-lg text-gray-700 leading-relaxed mb-8">
                                I believe that <span className="text-amber-600 font-semibold">exceptional cuisine</span> is a harmonious blend of
                                <span className="text-amber-600 font-semibold"> technique, creativity, and storytelling</span>.
                                Each dish I create reflects the <span className="text-amber-600 font-semibold">authenticity of its ingredients</span>
                                and the <span className="text-amber-600 font-semibold">passion behind its preparation</span>.
                            </p>
                        </div>


                        {/* Skills */}
                        <div className="mb-12">
                            <h3 className="text-xl sm:text-2xl font-semibold mb-6">Culinary Expertise</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {skills.map((s) => (
                                    <div key={s.name} className="flex gap-4 items-start p-4 rounded-xl bg-white shadow-sm">
                                        <div className="text-2xl">{s.icon}</div>
                                        <div>
                                            <h4 className="font-semibold text-gray-800">{s.name}</h4>
                                            <p className="text-sm text-gray-600">{s.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Timeline */}
                        <div>
                            <h3 className="text-xl sm:text-2xl font-semibold mb-6">Career Journey</h3>
                            <div className="space-y-6">
                                {timeline.map((t) => (
                                    <div key={t.year} className="flex gap-3 group cursor-pointer">
                                        <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center text-sm font-semibold group-hover:scale-110 transition-transform duration-300 px-2">
                                            {t.year}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-300">{t.title}</h4>
                                            <p className="text-sm text-amber-600">{t.place}</p>
                                            <p className="text-sm text-gray-600">{t.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;

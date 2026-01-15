import { useState, useEffect } from 'react';

const SignatureDishes = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedDish, setSelectedDish] = useState(null);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const dishes = [
        { id: 1, name: 'Truffle Risotto', description: 'Arborio rice with black truffle, parmesan, and white wine reduction', category: 'Continental', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371' },
        { id: 2, name: 'Chocolate Soufflé', description: 'Dark chocolate soufflé with vanilla bean ice cream', category: 'Dessert', image: 'https://media.istockphoto.com/id/1089330300/photo/chocolate-souffles-with-raspberry-dessert.jpg?s=612x612&w=is&k=20&c=9Vq2RFsngOmVpwXPnRzDXOpLXuuxbiUIq9AM0llctz8=' },
        { id: 3, name: 'Seared Scallops', description: 'Pan-seared scallops with cauliflower purée and microgreens', category: 'Continental', image: 'https://media.istockphoto.com/id/1281521648/photo/seared-portuguese-garlic-scallops.jpg?s=612x612&w=is&k=20&c=xeVHvdyOL2yL7hOgDe25ZF8gKyXQE1CQ5XDF3OW8gzY=' },
        { id: 4, name: 'Beef Wellington', description: 'Prime beef tenderloin wrapped in puff pastry with mushroom duxelles', category: 'Special', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e' },
        { id: 5, name: 'Berry Pavlova', description: 'Crisp meringue with whipped cream and seasonal berries', category: 'Dessert', image: 'https://as1.ftcdn.net/v2/jpg/02/75/77/70/1000_F_275777008_0SUNB8OyBdyT4WfYD7wazZaoHE6FmeWd.jpg' },
        { id: 6, name: 'Lobster Thermidor', description: 'Lobster gratin with brandy, mushrooms, and cheese sauce', category: 'Special', image: 'https://media.istockphoto.com/id/1500122620/photo/canadian-maine-lobster-thermidor-dish-with-broccoli-and-baby-potato-black-background.jpg?s=612x612&w=is&k=20&c=5ajNQTlK2KpwkeVzYYW2-qvmintyDJpagu6P5SUlQ4Y=' },
        { id: 7, name: 'Herb-Crusted Lamb', description: 'Rack of lamb with herb crust and red wine jus', category: 'Continental', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d' },
        { id: 8, name: 'Salad', description: 'Rack of lamb with herb crust and red wine jus', category: 'Continental', image: 'https://media.istockphoto.com/id/500121583/photo/bowl-of-salad-on-white.jpg?s=612x612&w=is&k=20&c=qp8raPhdqdV6P_bkrQ2t6OsK8GnWQaQY-4K22q5LGug=' },
    ];

    const categories = ['All', 'Continental', 'Dessert', 'Special'];

    const filteredDishes = activeFilter === 'All' ? dishes : dishes.filter(d => d.category === activeFilter);

    const openLightbox = (dish) => {
        setSelectedDish(dish);
        setIsLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setIsLightboxOpen(false);
        setSelectedDish(null);
        document.body.style.overflow = 'unset';
    };

    useEffect(() => {
        const esc = (e) => e.key === 'Escape' && closeLightbox();
        window.addEventListener('keydown', esc);
        return () => window.removeEventListener('keydown', esc);
    }, []);

    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-6xl font-serif font-bold text-gray-800">
                        Signature <span className="text-amber-600">Dishes</span>
                    </h2>
                    <div className="w-16 sm:w-20 h-1 bg-amber-500 mx-auto my-6" />
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                        A curated selection of my most celebrated creations.
                    </p>
                </div>

                {/* Filters */}
                <div className="flex justify-center mb-10 overflow-x-auto">
                    <div className="flex gap-2 bg-gray-100 p-2 rounded-full">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base transition-all duration-300 ${activeFilter === cat ? 'bg-amber-500 text-white shadow' : 'text-gray-600 hover:bg-white'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
                    {filteredDishes.map(dish => (
                        <div
                            key={dish.id}
                            onClick={() => openLightbox(dish)}
                            className="break-inside-avoid cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
                        >
                            <div className="relative">
                                <img src={dish.image} alt={dish.name} className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-500">
                                    <div className="absolute bottom-0 p-4 sm:p-6">
                                        <h3 className="text-xl sm:text-2xl text-white font-serif font-bold">{dish.name}</h3>
                                        <p className="text-sm text-amber-100 mt-1 opacity-0 group-hover:opacity-100 transition delay-200">{dish.description}</p>
                                        <span className="inline-block mt-3 px-3 py-1 bg-amber-500 text-white text-xs rounded-full">
                                            {dish.category}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {isLightboxOpen && selectedDish && (
                <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden relative">
                        <button onClick={closeLightbox} className="absolute top-4 right-4 bg-white rounded-full w-9 h-9 shadow">✕</button>
                        <div className="grid lg:grid-cols-2">
                            <img src={selectedDish.image} alt={selectedDish.name} className="w-full h-64 sm:h-80 lg:h-full object-cover" />
                            <div className="p-6 sm:p-8 flex flex-col justify-center">
                                <h3 className="text-2xl sm:text-4xl font-serif font-bold mb-4">{selectedDish.name}</h3>
                                <p className="text-gray-600 mb-6">{selectedDish.description}</p>
                                <button className="bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-full transition">Inquire About This Dish</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default SignatureDishes;

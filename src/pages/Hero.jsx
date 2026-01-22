import React, { useState, useEffect } from 'react';

const Hero = () => {
    // Simple state for animation triggering on load
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);

    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#fdfbfb]">
            {/* --- Background Texture (Grid) --- */}
            <div className="absolute inset-0 pointer-events-none z-0 opacity-40"
                style={{
                    backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            {/* --- Decorative Gradient Blobs (Light Green/Red accents) --- */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            {/* --- Main Content Container --- */}
            <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center text-center">

                {/* Badge / Small Accent */}
                <div className={`transition-all duration-1000 ease-out transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-sm font-semibold tracking-wide mb-4 border border-green-200">
                        Your Partner in Construction
                    </span>
                </div>

                {/* Heading */}
                <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black text-neutral-900 tracking-tight leading-[1.1] mb-6 max-w-4xl transition-all duration-1000 delay-100 ease-out transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    Build the Future <br />
                    <span className="relative inline-block">
                        With The Best
                        {/* Underline highlight */}
                        <span className="absolute bottom-2 left-0 w-full h-3 bg-red-200 -z-10 opacity-60 rounded-lg"></span>
                    </span>
                    {" "}Tools
                </h1>

                {/* Subheading */}
                <p className={`text-lg text-neutral-500 max-w-2xl mb-10 transition-all duration-1000 delay-200 ease-out transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    From heavy-duty construction materials to premium plastics and precision tools.
                    Discover quality supplies tailored for your next big project.
                </p>

                {/* Search / Email Input Component */}
                <div className={`w-full max-w-md bg-white p-2 rounded-full shadow-xl border border-neutral-100 flex items-center transition-all duration-1000 delay-300 ease-out transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:shadow-2xl hover:scale-[1.01]`}>
                    <input
                        type="text"
                        placeholder="What are you looking for?"
                        className="flex-grow bg-transparent px-6 py-3 text-neutral-700 placeholder-neutral-400 focus:outline-none rounded-full"
                    />
                    <button className="bg-neutral-900 hover:bg-red-500 text-white font-medium px-8 py-3 rounded-full transition-colors duration-300 flex items-center gap-2 group">
                        <span>Explore</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* --- Floating Images Section (Desktop Only for Layout Match) --- */}
            {/* Left Side Group */}
            <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-1/4 h-full pointer-events-none">
                {/* Tall Pill Image */}
                <div className={`absolute left-4 top-1/4 w-48 h-80 rounded-[40px] overflow-hidden shadow-2xl border-4 border-white transform transition-all duration-1000 delay-500 ease-out ${loaded ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
                    <img
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600&auto=format&fit=crop"
                        alt="Construction Site"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                </div>
                {/* Small Circle Image */}
                <div className={`absolute left-36 bottom-1/4 w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-white transform transition-all duration-1000 delay-700 ease-out ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                    <img
                        src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=400&auto=format&fit=crop"
                        alt="Power Tools"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                </div>
            </div>

            {/* Right Side Group */}
            <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/4 h-full pointer-events-none">
                {/* Tall Pill Image */}
                <div className={`absolute right-4 top-1/4 w-48 h-80 rounded-[40px] overflow-hidden shadow-2xl border-4 border-white transform transition-all duration-1000 delay-500 ease-out ${loaded ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
                    <img
                        src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop"
                        alt="Building Materials"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                </div>
                {/* Small Circle Image */}
                <div className={`absolute right-36 bottom-1/4 w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-white transform transition-all duration-1000 delay-700 ease-out ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                    <img
                        src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c7c?q=80&w=400&auto=format&fit=crop"
                        alt="Blueprint Planning"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                </div>
            </div>

            {/* Mobile Background Image Fallback (Low Opacity) */}
            <div className="lg:hidden absolute inset-0 z-0 opacity-5">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000" className="w-full h-full object-cover" alt="Background pattern" />
            </div>

        </section>
    );
};

export default Hero;
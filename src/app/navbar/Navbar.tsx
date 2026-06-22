export default function Navbar() {
    return (
        <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[min(1200px,calc(100%-2rem))] h-[70px] z-50 bg-white/10 backdrop-blur-md rounded-full px-8 flex items-center justify-between">
            
            {/* Left Side */}
            <a href="/">
              <h1 className="text-[#E9A23B] font-bold text-xl">
                Nico Jay
            </h1>
                </a>

            {/* Right Side */}
            <div className="flex gap-10">
                <a href="/about" className="text-[#E9A23B] text-xl font-">
                    About
                </a>

                <a href="/contact" className="text-[#E9A23B]  text-xl">
                    Contact
                </a>

                <a href="/projects" className="text-[#E9A23B]  text-xl">
                    Projects
                </a>
            </div>

        </nav>
    );
}
import { useState, useEffect } from "react";
import { Camera, Menu, ArrowDown, Instagram, Mail, Phone } from "lucide-react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [logoRotation, setLogoRotation] = useState(0);
  const [shutterClicked, setShutterClicked] = useState(false);

  // Playful logo rotation on mount
  useEffect(() => {
    const interval = setInterval(() => {
      setLogoRotation((prev) => prev + 1);
    }, 50);

    setTimeout(() => clearInterval(interval), 2000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { name: "Portraits", id: 0, emoji: "📸" },
    { name: "Events", id: 1, emoji: "🎉" },
    { name: "Nature", id: 2, emoji: "🌿" },
    { name: "Street", id: 3, emoji: "🏙️" },
  ];

  const portfolioImages = [
    {
      src: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: 0,
      title: "Urban Portrait",
      details: "Canon 5D | 85mm | f/1.8",
    },
    {
      src: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: 1,
      title: "Wedding Joy",
      details: "Sony A7III | 24-70mm | f/2.8",
    },
    {
      src: "https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: 2,
      title: "Golden Hour",
      details: "Nikon D850 | 70-200mm | f/4",
    },
    {
      src: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: 3,
      title: "City Life",
      details: "Fuji X-T4 | 35mm | f/1.4",
    },
    {
      src: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: 0,
      title: "Studio Session",
      details: "Canon R5 | 50mm | f/1.2",
    },
    {
      src: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: 2,
      title: "Mountain Vista",
      details: "Sony A7R | 16-35mm | f/8",
    },
  ];

  const handleShutterClick = () => {
    setShutterClicked(true);
    setTimeout(() => setShutterClicked(false), 300);
  };

  const filteredImages = portfolioImages.filter(
    (img) => img.category === activeCategory,
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] relative overflow-hidden">
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Inter:wght@400;500&display=swap"
        rel="stylesheet"
      />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation Bar */}
      <nav className="relative z-50 flex items-center justify-between h-20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24">
        {/* Logo with playful camera animation */}
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div
            className="relative"
            style={{ transform: `rotate(${logoRotation}deg)` }}
          >
            <Camera
              size={28}
              className="text-[#2D2D2D] group-hover:text-[#FF6B35] transition-colors duration-300"
            />
            {/* Lens flare effect */}
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#FF6B35] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
          </div>
          <div className="font-poppins">
            <div className="text-[#2D2D2D] font-bold text-xl tracking-tight">
              Shot By Epps
            </div>
            <div className="text-[#666] text-xs font-inter tracking-wide">
              📷 capturing smiles since 2020
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <a
            href="#portfolio"
            className="text-[#2D2D2D] hover:text-[#FF6B35] font-inter text-sm font-medium tracking-wide transition-colors duration-200 relative group"
          >
            portfolio
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6B35] group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="#about"
            className="text-[#2D2D2D] hover:text-[#FF6B35] font-inter text-sm font-medium tracking-wide transition-colors duration-200 relative group"
          >
            about
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6B35] group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="#contact"
            className="text-[#2D2D2D] hover:text-[#FF6B35] font-inter text-sm font-medium tracking-wide transition-colors duration-200 relative group"
          >
            contact
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6B35] group-hover:w-full transition-all duration-300" />
          </a>
        </div>

        {/* Shutter Button */}
        <button
          onClick={handleShutterClick}
          className={`hidden md:block w-12 h-12 rounded-full border-4 border-[#2D2D2D] bg-white flex items-center justify-center hover:border-[#FF6B35] hover:bg-[#FF6B35] transition-all duration-200 relative overflow-hidden ${shutterClicked ? "animate-pulse" : ""}`}
        >
          <div
            className={`w-6 h-6 rounded-full bg-[#2D2D2D] transition-all duration-200 ${shutterClicked ? "scale-0" : "scale-100"}`}
          />
          {shutterClicked && (
            <div className="absolute inset-0 bg-white animate-ping rounded-full" />
          )}
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#2D2D2D] p-2 hover:text-[#FF6B35] hover:bg-[#FF6B35]/10 rounded-lg transition-all duration-200"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-[#E5E5E5] p-6 z-40">
          <div className="flex flex-col space-y-4">
            <a
              href="#portfolio"
              className="text-[#2D2D2D] hover:text-[#FF6B35] font-inter text-sm font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              📸 portfolio
            </a>
            <a
              href="#about"
              className="text-[#2D2D2D] hover:text-[#FF6B35] font-inter text-sm font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              😊 about
            </a>
            <a
              href="#contact"
              className="text-[#2D2D2D] hover:text-[#FF6B35] font-inter text-sm font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              📞 contact
            </a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center lg:items-center min-h-[calc(100vh-5rem)] px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 py-12">
        {/* Left Content */}
        <div className="w-full lg:w-[55%] flex flex-col justify-center space-y-8 lg:pr-12 order-2 lg:order-1 text-center lg:text-left">
          <div className="space-y-6 relative">
            {/* Decorative camera aperture */}
            <div className="w-16 h-16 lg:w-20 lg:h-20 mx-auto lg:mx-0 relative">
              <div className="absolute inset-0 border-4 border-[#FF6B35] rounded-full animate-spin-slow" />
              <div className="absolute inset-2 border-2 border-[#2D2D2D] rounded-full" />
              <div className="absolute inset-4 bg-[#FF6B35] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">f/1.8</span>
              </div>
            </div>

            <div>
              <h1 className="text-[#2D2D2D] font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight font-poppins mb-4">
                Hey, I'm Epps! 👋
              </h1>
              <p className="text-[#666] font-inter text-lg sm:text-xl lg:text-2xl mb-6">
                I capture moments that make you go "wow!"
              </p>
              <p className="text-[#888] font-inter text-base max-w-lg mx-auto lg:mx-0">
                Professional photographer with a passion for finding the perfect
                shot. Whether it's your wedding day, a corporate event, or just
                because you're feeling photogenic - I've got you covered! 📸✨
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="inline-flex items-center justify-center px-8 py-4 bg-[#FF6B35] text-white font-semibold text-sm font-inter rounded-full hover:bg-[#E55A2B] hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl">
              📷 View My Work
            </button>
            <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#2D2D2D] text-[#2D2D2D] font-semibold text-sm font-inter rounded-full hover:bg-[#2D2D2D] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200">
              ☕ Let's Chat
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-[45%] h-[50vh] sm:h-[60vh] lg:h-[70vh] relative order-1 lg:order-2 mb-8 lg:mb-0">
          <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
            <img
              src="https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&dpr=2"
              alt="Shot By Epps - Professional Photographer"
              className="w-full h-full object-cover"
            />
            {/* Playful overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#FF6B35]/20 via-transparent to-transparent" />
            {/* Fun floating elements */}
            <div className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center animate-bounce">
              <span className="text-sm">📸</span>
            </div>
            <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 rounded-full">
              <span className="text-xs font-inter font-medium text-[#2D2D2D]">
                That's me! 😄
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <section
        id="portfolio"
        className="py-20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24"
      >
        <div className="text-center mb-16">
          <h2 className="text-[#2D2D2D] font-bold text-3xl sm:text-4xl lg:text-5xl font-poppins mb-4">
            My Favorite Shots 📸
          </h2>
          <p className="text-[#666] font-inter text-lg max-w-2xl mx-auto">
            Each photo tells a story. Here are some of my favorites that never
            fail to make me smile!
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-inter font-medium text-sm transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-[#FF6B35] text-white shadow-lg scale-105"
                  : "bg-white text-[#2D2D2D] border-2 border-[#E5E5E5] hover:border-[#FF6B35] hover:text-[#FF6B35]"
              }`}
            >
              {category.emoji} {category.name}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-poppins font-semibold text-lg mb-1">
                    {image.title}
                  </h3>
                  <p className="font-inter text-sm opacity-90">
                    {image.details}
                  </p>
                </div>
              </div>
              {/* Film strip effect */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF6B35] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 bg-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[#2D2D2D] font-bold text-3xl sm:text-4xl lg:text-5xl font-poppins mb-8">
            The Story Behind the Lens 📖
          </h2>
          <div className="bg-[#FAFAFA] rounded-3xl p-8 lg:p-12 relative">
            {/* Decorative camera silhouette */}
            <div className="absolute top-4 right-4 w-16 h-16 opacity-10">
              <Camera size={64} className="text-[#FF6B35]" />
            </div>
            <p className="text-[#666] font-inter text-lg leading-relaxed mb-6">
              Hey there! I'm Epps, and I've been obsessed with photography since
              I accidentally took a perfect sunset shot with my phone in 2020.
              What started as a happy accident turned into a full-blown passion!
              🌅
            </p>
            <p className="text-[#666] font-inter text-lg leading-relaxed mb-6">
              I believe every moment deserves to be captured beautifully.
              Whether you're laughing until your cheeks hurt, saying "I do" to
              your best friend, or just having one of those days where you feel
              absolutely radiant - I'm here to freeze those feelings in time. ✨
            </p>
            <p className="text-[#666] font-inter text-lg leading-relaxed">
              When I'm not behind the camera, you'll find me trying new coffee
              shops ☕, or probably editing photos
              until 2 AM (don't tell my mom). Let's create some magic together!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[#2D2D2D] font-bold text-3xl sm:text-4xl lg:text-5xl font-poppins mb-4">
              Let's Create Something Amazing! 🚀
            </h2>
            <p className="text-[#666] font-inter text-lg">
              Ready to capture some incredible moments? I'd love to hear from
              you!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-[#2D2D2D] font-poppins font-semibold text-xl mb-6">
                Send me a message 💌
              </h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-[#2D2D2D] font-inter font-medium text-sm mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-xl focus:border-[#FF6B35] focus:outline-none transition-colors duration-200"
                    placeholder="What should I call you?"
                  />
                </div>
                <div>
                  <label className="block text-[#2D2D2D] font-inter font-medium text-sm mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-xl focus:border-[#FF6B35] focus:outline-none transition-colors duration-200"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[#2D2D2D] font-inter font-medium text-sm mb-2">
                    What's the occasion?
                  </label>
                  <select className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-xl focus:border-[#FF6B35] focus:outline-none transition-colors duration-200">
                    <option>Wedding 💒</option>
                    <option>Portrait Session 📸</option>
                    <option>Event Photography 🎉</option>
                    <option>Corporate Headshots 👔</option>
                    <option>Just Because! ✨</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#2D2D2D] font-inter font-medium text-sm mb-2">
                    Tell me more!
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-[#E5E5E5] rounded-xl focus:border-[#FF6B35] focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Share your vision, ideas, or just say hi! 😊"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#FF6B35] text-white font-semibold py-4 rounded-xl hover:bg-[#E55A2B] hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
                >
                  Send Message 🚀
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-[#FF6B35] text-white rounded-3xl p-8">
                <h3 className="font-poppins font-semibold text-xl mb-4">
                  Quick Connect 📱
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:hello@shotbyepps.com"
                    className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
                  >
                    <Mail size={20} />
                    <span className="font-inter">shotbyepps@gmail.com</span>
                  </a>
                  <a
                    href="tel:+1234567890"
                    className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
                  >
                    <Phone size={20} />
                    <span className="font-inter">(254) 700-563-553</span>
                  </a>
                  <a
                    href="https://instagram.com/shotbyepps"
                    className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
                  >
                    <Instagram size={20} />
                    <span className="font-inter">@shotbyepps</span>
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <h3 className="text-[#2D2D2D] font-poppins font-semibold text-xl mb-4">
                  Fun Facts 🎯
                </h3>
                <ul className="space-y-3 text-[#666] font-inter">
                  <li>📍 Based in the heart of the city</li>
                  <li>⚡ Usually respond within 24 hours</li>
                  <li>☕ Powered by chapati and good vibes</li>
                  <li>🎨 Always up for creative challenges</li>
                  <li>🐕 Child-friendly shoots welcome!</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2D2D2D] text-white py-12 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Camera size={24} className="text-[#FF6B35]" />
            <span className="font-poppins font-bold text-xl">Shot By Epps</span>
          </div>
          <p className="font-inter text-sm opacity-80 mb-4">
            Capturing life's beautiful moments, one shot at a time 📸✨
          </p>
          <p className="font-inter text-xs opacity-60">
            © 2025 Shot By Epps. Made with lots of chapati.
          </p>
        </div>
      </footer>

      <style jsx global>{`
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
        
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}

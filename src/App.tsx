import { useEffect, useState } from "react";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Lock body scroll when the menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Condense header on scroll
  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 4);
    }
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scrolling for internal links
  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    const href = e.currentTarget.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    e.preventDefault();
    if (href === "#") return;
    const targetElement = document.querySelector(href);
    if (targetElement) {
      setIsMenuOpen(false);
      window.scrollTo({
        top: (targetElement as HTMLElement).offsetTop - 80,
        behavior: "smooth",
      });
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Thank you for your message. We will get back to you soon!");
    e.currentTarget.reset();
  }

  return (
    <>
      {/* Header */}
      <header
        className={`sticky top-0 z-50 bg-gradient-to-r from-brand-800 to-brand-700 text-white transition-all ${
          isScrolled ? "py-2 shadow-header" : "py-3"
        }`}
        role="banner"
      >
        <div className="max-w-screen-xl mx-auto px-5 flex items-center justify-between">
          <div
            className="flex items-center gap-3"
            aria-label="Praji Projects LLP"
          >
            <i
              className="fas fa-building-circle-check text-amber-500 text-2xl md:text-3xl"
              aria-hidden="true"
            ></i>
            <h1 className="text-xl md:text-2xl font-semibold">
              Praji Projects LLP
            </h1>
          </div>
          <button
            className="md:hidden inline-flex items-center justify-center border border-white/30 rounded-lg px-2.5 py-2 text-xl"
            type="button"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            <i className="fas fa-bars" aria-hidden="true"></i>
          </button>
          {/* Desktop nav */}
          <nav
            className="hidden md:block"
            role="navigation"
            aria-label="Primary"
          >
            <ul
              id="primary-navigation"
              className="hidden md:flex items-center gap-6"
            >
              <li>
                <a
                  className="relative font-medium hover:text-amber-500"
                  href="#home"
                  onClick={handleNavClick}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  className="relative font-medium hover:text-amber-500"
                  href="#about"
                  onClick={handleNavClick}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  className="relative font-medium hover:text-amber-500"
                  href="#details"
                  onClick={handleNavClick}
                >
                  Company Details
                </a>
              </li>
              <li>
                <a
                  className="relative font-medium hover:text-amber-500"
                  href="#partners"
                  onClick={handleNavClick}
                >
                  Partners
                </a>
              </li>
              <li>
                <a
                  className="relative font-medium hover:text-amber-500"
                  href="#contact"
                  onClick={handleNavClick}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Off-canvas drawer for mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-brand-800 text-white transform transition-transform duration-200 z-[1500] px-5 pt-20 pb-6 shadow-xl ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Drawer"
      >
        <nav role="navigation" aria-label="Mobile Primary">
          <ul className="space-y-3">
            <li>
              <a
                className="font-semibold block py-1 hover:text-amber-500"
                href="#home"
                onClick={handleNavClick}
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="font-semibold block py-1 hover:text-amber-500"
                href="#about"
                onClick={handleNavClick}
              >
                About
              </a>
            </li>
            <li>
              <a
                className="font-semibold block py-1 hover:text-amber-500"
                href="#details"
                onClick={handleNavClick}
              >
                Company Details
              </a>
            </li>
            <li>
              <a
                className="font-semibold block py-1 hover:text-amber-500"
                href="#partners"
                onClick={handleNavClick}
              >
                Partners
              </a>
            </li>
            <li>
              <a
                className="font-semibold block py-1 hover:text-amber-500"
                href="#contact"
                onClick={handleNavClick}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[1400]"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        ></div>
      )}

      {/* Hero Section */}
      <section
        className="text-white text-center py-24 md:py-28 bg-cover bg-center"
        id="home"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3)",
        }}
      >
        <div className="max-w-screen-md mx-auto px-5">
          <h2 className="text-3xl md:text-4xl font-semibold mb-5">
            Praji Projects LLP
          </h2>
          <p className="text-lg md:text-xl font-light mb-7">
            Professional Business Services & Project Management
          </p>
          <a
            href="#contact"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold rounded-lg px-6 py-3 shadow"
            onClick={handleNavClick}
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Company Details Section */}
      <section id="details" className="py-16">
        <div className="max-w-screen-xl mx-auto px-5">
          <h2 className="text-3xl text-brand-800 font-semibold text-center mb-8">
            Company Details
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <div className="bg-slate-50 rounded-lg p-5 border-l-4 border-brand-700">
                <h3 className="text-brand-800 font-semibold mb-3">
                  Basic Information
                </h3>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    LLPIN:
                  </strong>{" "}
                  AAQ-5082
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Status:
                  </strong>{" "}
                  Active
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Incorporation:
                  </strong>{" "}
                  11 September 2019
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Type:
                  </strong>{" "}
                  Limited Liability Partnership
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-5 border-l-4 border-brand-700">
                <h3 className="text-brand-800 font-semibold mb-3">
                  Registered Office
                </h3>
                <div className="mb-2 text-pretty">
                  <strong className="inline-block w-28 text-slate-600">
                    Address:
                  </strong>{" "}
                  C 204, Devaditya Arcade, Opp Silver Square Complex Opp Bagban
                  Party Plot, Thaltej Shilaj R Oad Ahmedabad, Gujarat, 380054
                  India
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    City:
                  </strong>{" "}
                  Ahmedabad
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    State:
                  </strong>{" "}
                  Gujarat
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    PIN:
                  </strong>{" "}
                  380054
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-5 border-l-4 border-brand-700">
                <h3 className="text-brand-800 font-semibold mb-3">
                  Business Activities
                </h3>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Industry:
                  </strong>{" "}
                  Business Services
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Activity:
                  </strong>{" "}
                  Other Business Activities
                </div>
                <div className="mb-2 text-pretty">
                  <strong className="inline-block w-28 text-slate-600">
                    Description:
                  </strong>{" "}
                  Construction of residential and non-residential buildings
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-5 border-l-4 border-brand-700">
                <h3 className="text-brand-800 font-semibold mb-3">
                  Contact Information
                </h3>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Email:
                  </strong>{" "}
                  info@prajiprojects.com
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Phone:
                  </strong>{" "}
                  +91 79 1234 5678
                </div>
                <div className="mb-2">
                  <strong className="inline-block w-28 text-slate-600">
                    Website:
                  </strong>{" "}
                  www.prajiprojects.com
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16">
        <div className="max-w-screen-xl mx-auto px-5">
          <h2 className="text-3xl text-brand-800 font-semibold text-center mb-8">
            About Praji Projects LLP
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <p className="mb-4 leading-8">
                Praji Projects LLP is a professionally managed Limited Liability
                Partnership based in Ahmedabad, Gujarat. Since our incorporation
                in 2018, we have established ourselves as a reliable partner for
                various business projects and services.
              </p>
              <p className="mb-4 leading-8">
                Our company specializes in construction of residential and
                non-residential buildings, offering end-to-end project
                management solutions to our clients. We pride ourselves on our
                commitment to quality, timely delivery, and client satisfaction.
              </p>
              <p className="mb-2 leading-8">
                With a strong foundation of professional expertise and a
                client-centric approach, Praji Projects LLP has built a
                reputation for excellence in the business services sector.
              </p>
            </div>
            <div className="flex-1 rounded-lg overflow-hidden shadow">
              <img
                className="w-auto h-auto block"
                src="https://aquamarine-binding-clam-262.mypinata.cloud/ipfs/bafybeiakkb56qggnr7br4f2mwuoconfp2iwki3fgfxe3kbmxadtv7toqla"
                alt="Corporate Office"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-16 bg-slate-50">
        <div className="max-w-screen-xl mx-auto px-5">
          <h2 className="text-3xl text-brand-800 font-semibold text-center mb-8">
            Our Partners
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 text-center">
              <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-4 border-brand-700">
                <img
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                  alt="Maheshkumar Zala"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-xl text-brand-800 font-semibold">
                Maheshkumar Zala
              </h3>
              <p className="text-slate-600">Designated Partner</p>
              <p className="text-slate-600 mt-2">
                Experienced business professional with expertise in project
                management and strategic planning.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 text-center">
              <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-4 border-brand-700">
                <img
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                  alt="Prafulkumar Naik"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-xl text-brand-800 font-semibold">
                Prafulkumar Naik
              </h3>
              <p className="text-slate-600">Designated Partner</p>
              <p className="text-slate-600 mt-2">
                Seasoned professional with extensive experience in construction
                and business development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-screen-xl mx-auto px-5">
          <h2 className="text-3xl text-brand-800 font-semibold text-center mb-8">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <div className="bg-brand-700 text-white text-2xl text-center p-6">
                <i className="fas fa-hard-hat"></i>
              </div>
              <div className="p-6">
                <h3 className="text-lg text-brand-800 font-semibold mb-2">
                  Construction Projects
                </h3>
                <p className="text-slate-600">
                  Professional management of residential and commercial
                  construction projects from conception to completion.
                </p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <div className="bg-brand-700 text-white text-2xl text-center p-6">
                <i className="fas fa-city"></i>
              </div>
              <div className="p-6">
                <h3 className="text-lg text-brand-800 font-semibold mb-2">
                  Project Management
                </h3>
                <p className="text-slate-600">
                  Comprehensive project planning, coordination, and execution
                  services for various business needs.
                </p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <div className="bg-brand-700 text-white text-2xl text-center p-6">
                <i className="fas fa-business-time"></i>
              </div>
              <div className="p-6">
                <h3 className="text-lg text-brand-800 font-semibold mb-2">
                  Business Consulting
                </h3>
                <p className="text-slate-600">
                  Expert advice and solutions for business development, process
                  optimization, and strategic planning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="max-w-screen-xl mx-auto px-5">
          <h2 className="text-3xl text-brand-800 font-semibold text-center mb-8">
            Contact Us
          </h2>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h3 className="text-xl text-brand-800 font-semibold mb-4">
                Get In Touch
              </h3>
              <div className="mb-6 text-slate-700 space-y-3">
                <p className="flex items-start gap-3">
                  <i className="fas fa-map-marker-alt text-brand-700 w-5 leading-6"></i>{" "}
                  C 204, Devaditya Arcade, Opp Silver Square Complex Opp Bagban
                  Party Plot, Thaltej Shilaj R Oad Ahmedabad, Gujarat, 380054
                  India
                </p>
                <p className="flex items-center gap-3">
                  <i className="fas fa-phone text-brand-700 w-5"></i> +91 79
                  1234 5678
                </p>
                <p className="flex items-center gap-3">
                  <i className="fas fa-envelope text-brand-700 w-5"></i>{" "}
                  info@prajiprojects.com
                </p>
                <p className="flex items-center gap-3">
                  <i className="fas fa-clock text-brand-700 w-5"></i> Monday to
                  Saturday: 9:00 AM to 6:00 PM
                </p>
              </div>
              <div className="flex items-center gap-4 text-lg">
                <a className="text-slate-700 hover:text-amber-600" href="#">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a className="text-slate-700 hover:text-amber-600" href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a className="text-slate-700 hover:text-amber-600" href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a className="text-slate-700 hover:text-amber-600" href="#">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
            <div className="flex-1">
              <form
                id="contactForm"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
                    type="text"
                    id="name"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
                    type="email"
                    id="email"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Phone Number
                  </label>
                  <input
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
                    type="tel"
                    id="phone"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 h-40"
                    id="message"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold rounded-lg px-5 py-2.5"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-800 text-white py-8 text-center">
        <div className="max-w-screen-xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:justify-between gap-6 mb-6">
            <div>
              <h3 className="text-amber-500 font-semibold mb-2">
                Praji Projects LLP
              </h3>
              <p className="text-slate-200">
                Professional business services and project management solutions.
              </p>
            </div>
            <div>
              <h3 className="text-amber-500 font-semibold mb-2">Quick Links</h3>
              <div className="space-y-1">
                <p>
                  <a
                    className="hover:text-amber-500"
                    href="#home"
                    onClick={handleNavClick}
                  >
                    Home
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-amber-500"
                    href="#about"
                    onClick={handleNavClick}
                  >
                    About Us
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-amber-500"
                    href="#details"
                    onClick={handleNavClick}
                  >
                    Company Details
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-amber-500"
                    href="#contact"
                    onClick={handleNavClick}
                  >
                    Contact
                  </a>
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-amber-500 font-semibold mb-2">Legal</h3>
              <p>LLPIN: AAQ-5082</p>
              <p>Registered in Gujarat, India</p>
              <p>Incorporated: 11-09-2019</p>
            </div>
          </div>
          <div className="pt-4 border-t border-white/20 text-slate-200">
            <p>
              {" "}
              <span>
                {new Date().getFullYear()}
              </span>{" "}
              Praji Projects LLP. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;

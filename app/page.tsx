"use client";

import Image from "next/image";
import { MapPin, Phone, Star, Sparkles, Droplets } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image 
              src="/images/logo.jpg" 
              alt="Salon Diamond Logo" 
              width={40} 
              height={40} 
              className="rounded-full object-cover"
            />
            <span className="font-serif text-xl font-semibold tracking-wide text-charcoal hidden sm:block">
              Salon Diamond
            </span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#home" className="text-sm font-medium text-charcoal hover:text-gold transition-colors">Home</a>
            <a href="#services" className="text-sm font-medium text-charcoal hover:text-gold transition-colors">Services</a>
            <a href="#gallery" className="text-sm font-medium text-charcoal hover:text-gold transition-colors">Gallery</a>
            <a href="#reviews" className="text-sm font-medium text-charcoal hover:text-gold transition-colors">Reviews</a>
            <a href="#contact" className="text-sm font-medium text-charcoal hover:text-gold transition-colors">Contact</a>
          </nav>
          <a href="tel:0763056756" className="bg-gold hover:bg-gold-dark text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm">
            Book Appointment
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[80vh] min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/banner.jpg" 
            alt="Beautiful nail art and facial treatment" 
            fill 
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full fade-in-up">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-charcoal leading-tight mb-6">
              Elevate Your <br />
              <span className="text-gold">Beauty</span> in Kandy.
            </h1>
            <p className="text-lg md:text-xl text-muted mb-10 max-w-lg font-sans">
              Experience premium nail artistry and rejuvenating facials at Salon Diamond.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#services" className="bg-gold hover:bg-gold-dark text-white px-8 py-3.5 rounded-full font-medium transition-colors shadow-md">
                View Services
              </a>
              <a href="tel:0763056756" className="border-2 border-gold text-gold hover:bg-gold hover:text-white px-8 py-3.5 rounded-full font-medium transition-colors">
                Call 076 305 6756
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="bg-offwhite border-y border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-3 fade-in-up delay-100">
          <div className="flex text-gold">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="text-charcoal font-medium">4.8 / 5 Rating</span>
          <span className="text-muted hidden sm:inline">- based on 164+ Happy Clients</span>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Our Premium Services</h2>
            <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            {/* Service 1 */}
            <div className="bg-offwhite p-10 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100 group fade-in-up delay-100">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">Exquisite Nail Arts</h3>
              <p className="text-muted leading-relaxed">
                From classic manicures to intricate modern nail designs, acrylics, and gel extensions. Our expert technicians use premium products to ensure long-lasting, stunning results.
              </p>
            </div>
            
            {/* Service 2 */}
            <div className="bg-offwhite p-10 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100 group fade-in-up delay-200">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">Rejuvenating Facials</h3>
              <p className="text-muted leading-relaxed">
                Deep cleansing and glowing facial treatments tailored to your unique skin type. Experience ultimate relaxation and emerge with a radiant, youthful complexion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Our Work</h2>
            <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6"></div>
            <p className="text-muted max-w-2xl mx-auto">A glimpse into the stunning transformations crafted by our talented team.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 fade-in-up delay-100">
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num} className="relative aspect-[4/5] rounded-xl overflow-hidden group">
                <Image 
                  src={`/images/gal${num}.jpg`} 
                  alt={`Gallery image ${num}`} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Client Love</h2>
            <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6"></div>
            <p className="text-muted max-w-2xl mx-auto">Don't just take our word for it. Here is what our beautiful clients have to say.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-up delay-100">
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num} className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <Image 
                  src={`/images/rev${num}.png`} 
                  alt={`Review ${num}`} 
                  fill 
                  className="object-contain bg-offwhite p-4"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section id="contact" className="py-24 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="fade-in-up">
              <h2 className="text-4xl font-serif font-bold mb-6">Visit Our Studio</h2>
              <p className="text-gray-300 mb-10 text-lg">
                Step into a world of luxury and relaxation. We're conveniently located in the heart of Kandy.
              </p>
              
              <div className="space-y-6 mb-10">
                <a href="tel:0763056756" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-gold transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Call Us Now</p>
                    <p className="text-xl font-medium tracking-wide">076 305 6756</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-xl font-medium">Kandy, Sri Lanka</p>
                  </div>
                </div>
              </div>
              
              <a 
                href="https://maps.app.goo.gl/91sGoZcQ9zqqPtXW6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-3.5 rounded-full font-medium transition-colors shadow-md"
              >
                Get Directions
              </a>
            </div>
            
            <div className="h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl fade-in-up delay-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.58585973752!2d80.56303254583196!3d7.294628549301131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae366266498acd3%3A0x411a3818a1e03cce!2sKandy%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Salon Diamond Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image 
              src="/images/logo.jpg" 
              alt="Salon Diamond Logo" 
              width={32} 
              height={32} 
              className="rounded-full object-cover"
            />
            <span className="font-serif text-lg font-semibold tracking-wide">
              Salon Diamond
            </span>
          </div>
          
          <div className="text-gray-400 text-sm">
            Copyright © {new Date().getFullYear()} Salon Diamond & Nails Studio. All rights reserved.
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Facebook">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 mt-8">
          Designed with ♥
        </div>
      </footer>
    </div>
  );
}

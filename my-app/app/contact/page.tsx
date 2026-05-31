"use client";

import React from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/footer/Footer";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Our team will contact you within 24 to 48 hours.");
  };

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="flex-1 flex items-center justify-center pt-32 pb-24 px-6 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-primary/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4" />

        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 relative z-10">
          
          {/* Left Column: Contact Info */}
          <div className="flex flex-col justify-center">
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Get In Touch</span>
            <h1 className="text-5xl md:text-6xl font-serif font-black text-primary leading-tight mb-6">
              Let&apos;s connect &amp; collaborate.
            </h1>
            <p className="text-primary/70 mb-12 text-lg font-sans leading-relaxed">
              Have a question about our luxury products, partnerships, or your order? We&apos;d love to hear from you. Fill out the form and our team will get back to you promptly.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-primary text-xl">Email</h3>
                  <p className="text-primary/70 mt-1"> joisgroupofcompanys@yahoo.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-primary text-xl">Phone</h3>
                  <p className="text-primary/70 mt-1">+1 (800) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-accent/10 relative">
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-bold uppercase tracking-widest text-primary/80 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-background border border-accent/20 rounded-xl px-5 py-4 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-primary/30"
                  placeholder="Your full name"
                  required 
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold uppercase tracking-widest text-primary/80 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-background border border-accent/20 rounded-xl px-5 py-4 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-primary/30"
                  placeholder="your@email.com"
                  required 
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold uppercase tracking-widest text-primary/80 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full bg-background border border-accent/20 rounded-xl px-5 py-4 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-primary/30"
                  placeholder="(123) 456-7890"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-bold uppercase tracking-widest text-primary/80 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-background border border-accent/20 rounded-xl px-5 py-4 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-primary/30 resize-none"
                  placeholder="How can we help you?"
                  required 
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full gold-gradient text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest shadow-xl shadow-accent/20 hover:-translate-y-1 transition-transform"
              >
                Send Message
              </button>
            </form>
          </div>
          
        </div>
      </div>
      <Footer />
    </main>
  );
}

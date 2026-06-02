import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#121212]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="uppercase tracking-[4px] text-[#D4AF37] font-medium">
            Contact Us
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Let's Build Something
            <span className="block text-[#D4AF37]">Amazing Together</span>
          </h2>

          <p className="mt-6 text-lg text-gray-400">
            Whether you need software development, AI solutions, cloud services,
            or professional training, our team is ready to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16">
          {/* Contact Information */}
          <div>
            <div className="space-y-6">
              <div className="flex items-start gap-5 p-6 bg-[#1A1A1A] border border-[#D4AF37]/10 rounded-2xl">
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                  <MapPin size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Office Address
                  </h3>

                  <p className="mt-2 text-gray-400">
                    SBS Technologies
                    <br />
                    Erode, Tamil Nadu - 638004
                    <br />
                    India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 p-6 bg-[#1A1A1A] border border-[#D4AF37]/10 rounded-2xl">
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                  <Mail size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Email Address
                  </h3>

                  <p className="mt-2 text-gray-400">hr@sbstechnologies.in</p>
                </div>
              </div>

              <div className="flex items-start gap-5 p-6 bg-[#1A1A1A] border border-[#D4AF37]/10 rounded-2xl">
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                  <Phone size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Phone Number
                  </h3>

                  <p className="mt-2 text-gray-400">+91 81440 65688</p>
                </div>
              </div>

              <div className="flex items-start gap-5 p-6 bg-[#1A1A1A] border border-[#D4AF37]/10 rounded-2xl">
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                  <Clock size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Business Hours
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Monday - Saturday
                    <br />
                    09:00 AM - 06:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#1A1A1A] border border-[#D4AF37]/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white">Send Us a Message</h3>

            <form className="mt-8 space-y-5">
              <div>
                <label className="block mb-2 text-gray-300">Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-[#252525] border border-[#D4AF37]/10 rounded-xl text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-300">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-[#252525] border border-[#D4AF37]/10 rounded-xl text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-300">Subject</label>

                <input
                  type="text"
                  placeholder="Project or Inquiry"
                  className="w-full px-4 py-3 bg-[#252525] border border-[#D4AF37]/10 rounded-xl text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-300">Message</label>

                <textarea
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 bg-[#252525] border border-[#D4AF37]/10 rounded-xl text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-black font-semibold py-4 rounded-xl hover:bg-[#e6c24a] transition"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

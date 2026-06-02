import {
  Globe,
  Smartphone,
  Brain,
  Cloud,
  Palette,
  Database,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Globe size={36} />,
      title: "Web Development",
      description:
        "Custom websites, web applications, eCommerce platforms, ERP, CRM and enterprise solutions using modern technologies.",
    },
    {
      icon: <Smartphone size={36} />,
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications for Android and iOS with exceptional user experiences.",
    },
    {
      icon: <Brain size={36} />,
      title: "AI Solutions",
      description:
        "Generative AI, Chatbots, AI Agents, Automation, Machine Learning and intelligent business solutions.",
    },
    {
      icon: <Cloud size={36} />,
      title: "Cloud Services",
      description:
        "AWS, Azure and Google Cloud deployment, migration, monitoring and infrastructure management.",
    },
    {
      icon: <Palette size={36} />,
      title: "UI / UX Design",
      description:
        "Modern user interfaces and engaging digital experiences focused on usability and accessibility.",
    },
    {
      icon: <Database size={36} />,
      title: "Technology Training",
      description:
        "Industry-oriented training programs, internships, workshops and placement-focused learning paths.",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-[#121212] to-[#181818]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#D4AF37] uppercase tracking-[4px] font-medium">
            Our Services
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Comprehensive Technology
            <span className="block text-[#D4AF37]">Solutions & Training</span>
          </h2>

          <p className="mt-6 text-lg text-gray-400">
            We provide end-to-end technology services that help businesses
            innovate, scale and succeed in the digital era.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-[#1A1A1A] border border-[#D4AF37]/10 rounded-3xl p-8 hover:border-[#D4AF37]/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-white">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-400 leading-relaxed">
                {service.description}
              </p>

              <button className="mt-6 text-[#D4AF37] font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn More →
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20">
          <div className="bg-[#1A1A1A] border border-[#D4AF37]/20 rounded-3xl p-10 lg:p-14 text-center">
            <h3 className="text-3xl font-bold text-white">
              Ready To Transform Your Business?
            </h3>

            <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
              Partner with SBS Technologies to build innovative software
              solutions, accelerate digital transformation, and empower your
              workforce with industry-ready skills.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-[#D4AF37] text-black font-semibold rounded-xl hover:bg-[#e6c24a] transition">
                Get Started
              </button>

              <button className="px-8 py-4 border border-[#D4AF37] text-[#D4AF37] rounded-xl hover:bg-[#D4AF37] hover:text-black transition">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

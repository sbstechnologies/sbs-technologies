import {
  ShoppingCart,
  GraduationCap,
  PlayCircle,
  Building2,
  Brain,
  Smartphone,
} from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      icon: <ShoppingCart size={32} />,
      title: "eCommerce Platform",
      category: "Web Development",
      description:
        "Modern online shopping platform with payment gateway integration, inventory management, and customer analytics.",
    },
    {
      icon: <GraduationCap size={32} />,
      title: "Learning Management System",
      category: "Education",
      description:
        "Complete online learning platform with courses, assessments, certificates, and student management.",
    },
    {
      icon: <PlayCircle size={32} />,
      title: "OTT Streaming Platform",
      category: "Media & Entertainment",
      description:
        "Subscription-based video streaming solution with content management and secure media delivery.",
    },
    {
      icon: <Building2 size={32} />,
      title: "ERP & CRM Solution",
      category: "Enterprise Software",
      description:
        "Business management platform covering sales, HR, finance, operations, and customer relationships.",
    },
    {
      icon: <Brain size={32} />,
      title: "AI Business Assistant",
      category: "Artificial Intelligence",
      description:
        "AI-powered chatbot and automation platform for customer support, lead generation, and workflow automation.",
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile App Ecosystem",
      category: "Mobile Development",
      description:
        "Cross-platform mobile applications with real-time notifications, analytics, and cloud integration.",
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-24 bg-gradient-to-b from-[#121212] to-[#181818]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="uppercase tracking-[4px] text-[#D4AF37] font-medium">
            Our Portfolio
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Innovative Solutions
            <span className="block text-[#D4AF37]">
              Delivered With Excellence
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-400">
            Explore some of the technology solutions and digital transformation
            projects developed by SBS Technologies.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-[#1A1A1A] border border-[#D4AF37]/10 rounded-3xl overflow-hidden hover:border-[#D4AF37]/50 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Project Banner */}
              <div className="h-48 bg-gradient-to-br from-[#D4AF37]/20 to-[#222222] flex items-center justify-center">
                <div className="w-20 h-20 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                  {project.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <span className="inline-flex px-4 py-2 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-sm">
                  {project.category}
                </span>

                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                <button className="mt-6 text-[#D4AF37] font-medium flex items-center gap-2 group-hover:gap-4 transition-all">
                  View Project →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mt-20">
          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-4xl font-bold text-[#D4AF37]">100+</h3>
            <p className="mt-2 text-gray-400">Projects Delivered</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-4xl font-bold text-[#D4AF37]">50+</h3>
            <p className="mt-2 text-gray-400">Happy Clients</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-4xl font-bold text-[#D4AF37]">25+</h3>
            <p className="mt-2 text-gray-400">Technologies</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-4xl font-bold text-[#D4AF37]">99%</h3>
            <p className="mt-2 text-gray-400">Client Satisfaction</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 bg-[#1A1A1A] border border-[#D4AF37]/20 rounded-3xl p-12 text-center">
          <h3 className="text-3xl lg:text-4xl font-bold text-white">
            Have a Project in Mind?
          </h3>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Let SBS Technologies transform your ideas into innovative digital
            solutions that drive growth and business success.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-[#D4AF37] text-black font-semibold rounded-xl hover:bg-[#e6c24a] transition">
              Start Your Project
            </button>

            <button className="px-8 py-4 border border-[#D4AF37] text-[#D4AF37] rounded-xl hover:bg-[#D4AF37] hover:text-black transition">
              View All Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

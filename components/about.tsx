import { Award, Briefcase, GraduationCap, ShieldCheck } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Briefcase size={28} />,
      title: "Industry Experience",
      description:
        "Delivering innovative software solutions across multiple industries.",
    },
    {
      icon: <GraduationCap size={28} />,
      title: "Professional Training",
      description:
        "Career-oriented training programs with real-world projects and mentorship.",
    },
    {
      icon: <Award size={28} />,
      title: "Quality Delivery",
      description:
        "Focused on scalable, secure, and high-performance applications.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Trusted Partner",
      description:
        "Committed to long-term client success through technology innovation.",
    },
  ];

  return (
    <section id="about" className="bg-[#121212] py-24 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-[#D4AF37] uppercase tracking-[4px] font-medium">
              About SBS Technologies
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold leading-tight">
              Empowering Businesses Through
              <span className="text-[#D4AF37] block">
                Technology & Innovation
              </span>
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              SBS Technologies is a software development and technology training
              company dedicated to helping businesses and individuals achieve
              digital success. We specialize in web development, mobile
              applications, artificial intelligence, cloud solutions, and
              career-focused training programs.
            </p>

            <p className="mt-4 text-gray-400 text-lg leading-relaxed">
              Our mission is to bridge the gap between innovation and execution
              by delivering modern technology solutions while developing the
              next generation of skilled professionals.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="border border-[#D4AF37]/20 rounded-xl p-5 bg-[#1A1A1A]">
                <h3 className="text-3xl font-bold text-[#D4AF37]">100+</h3>
                <p className="text-gray-400 mt-2">Projects Delivered</p>
              </div>

              <div className="border border-[#D4AF37]/20 rounded-xl p-5 bg-[#1A1A1A]">
                <h3 className="text-3xl font-bold text-[#D4AF37]">500+</h3>
                <p className="text-gray-400 mt-2">Students Trained</p>
              </div>

              <div className="border border-[#D4AF37]/20 rounded-xl p-5 bg-[#1A1A1A]">
                <h3 className="text-3xl font-bold text-[#D4AF37]">25+</h3>
                <p className="text-gray-400 mt-2">Technologies Covered</p>
              </div>

              <div className="border border-[#D4AF37]/20 rounded-xl p-5 bg-[#1A1A1A]">
                <h3 className="text-3xl font-bold text-[#D4AF37]">99%</h3>
                <p className="text-gray-400 mt-2">Client Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="grid gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-[#1A1A1A] border border-[#D4AF37]/20 rounded-2xl p-6 hover:border-[#D4AF37]/60 transition-all duration-300"
              >
                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                    {feature.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>

                    <p className="mt-2 text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

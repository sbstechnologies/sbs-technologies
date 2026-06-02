import {
  Code2,
  Database,
  Brain,
  Smartphone,
  Cloud,
  Briefcase,
} from "lucide-react";

export default function Training() {
  const programs = [
    {
      icon: <Code2 size={32} />,
      title: "MERN Stack Development",
      duration: "3 - 6 Months",
      skills: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB"],
    },
    {
      icon: <Database size={32} />,
      title: "Full Stack Development",
      duration: "3 - 6 Months",
      skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    },
    {
      icon: <Brain size={32} />,
      title: "AI & Python Development",
      duration: "3 Months",
      skills: [
        "Python",
        "Machine Learning",
        "Generative AI",
        "OpenAI",
        "LangChain",
      ],
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile App Development",
      duration: "3 Months",
      skills: ["Flutter", "React Native", "Android", "iOS", "Firebase"],
    },
    {
      icon: <Cloud size={32} />,
      title: "Cloud & DevOps",
      duration: "2 - 4 Months",
      skills: ["AWS", "Azure", "Docker", "CI/CD", "Linux"],
    },
    {
      icon: <Briefcase size={32} />,
      title: "Internship Program",
      duration: "3 - 6 Months",
      skills: [
        "Live Projects",
        "Mentorship",
        "Code Reviews",
        "Portfolio",
        "Placement Support",
      ],
    },
  ];

  return (
    <section id="training" className="py-24 bg-[#121212]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="uppercase tracking-[4px] text-[#D4AF37] font-medium">
            Training Programs
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Career-Oriented
            <span className="block text-[#D4AF37]">Technology Training</span>
          </h2>

          <p className="mt-6 text-lg text-gray-400">
            Gain industry-relevant skills through practical training,
            internships, real-world projects, mentorship, and placement support.
          </p>
        </div>

        {/* Training Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {programs.map((program) => (
            <div
              key={program.title}
              className="bg-[#1A1A1A] border border-[#D4AF37]/15 rounded-3xl p-8 hover:border-[#D4AF37]/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                {program.icon}
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-white">
                {program.title}
              </h3>

              <div className="mt-3 inline-flex items-center px-4 py-2 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-sm">
                {program.duration}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {program.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg bg-[#252525] text-gray-300 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <button className="mt-8 w-full py-3 rounded-xl bg-[#D4AF37] text-black font-semibold hover:bg-[#e7c44f] transition">
                Enroll Now
              </button>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-6 mt-20">
          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-3xl font-bold text-[#D4AF37]">500+</h3>
            <p className="mt-2 text-gray-400">Students Trained</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-3xl font-bold text-[#D4AF37]">25+</h3>
            <p className="mt-2 text-gray-400">Technologies</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-3xl font-bold text-[#D4AF37]">100+</h3>
            <p className="mt-2 text-gray-400">Live Projects</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl border border-[#D4AF37]/10 p-6 text-center">
            <h3 className="text-3xl font-bold text-[#D4AF37]">100%</h3>
            <p className="mt-2 text-gray-400">Practical Learning</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center bg-gradient-to-r from-[#1A1A1A] to-[#222222] border border-[#D4AF37]/20 rounded-3xl p-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-white">
            Start Your Technology Career Today
          </h3>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Learn from industry experts, build real-world projects, gain
            internship experience, and become job-ready with SBS Technologies.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-[#D4AF37] text-black rounded-xl font-semibold hover:bg-[#e6c24a] transition">
              Apply Now
            </button>

            <button className="px-8 py-4 border border-[#D4AF37] text-[#D4AF37] rounded-xl hover:bg-[#D4AF37] hover:text-black transition">
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

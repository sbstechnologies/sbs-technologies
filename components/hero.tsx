import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#121212] text-white flex items-center">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12">
        <div>
          <span className="text-[#D4AF37] uppercase tracking-widest">
            Innovate • Build • Scale
          </span>

          <h1 className="text-6xl font-bold mt-4">
            Transforming Ideas Into
            <span className="block text-[#D4AF37]">Digital Excellence</span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg">
            Software Development, AI Solutions, Cloud Services and
            Career-Oriented Training.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-lg">
              Get Started
            </button>

            <button className="border border-[#D4AF37] px-8 py-4 rounded-lg">
              Learn More
            </button>
          </div>
        </div>

        <div>
          <Image
            src="/images/hero.png"
            alt="SBS Technologies"
            width={900}
            height={700}
            priority
            className="rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
}

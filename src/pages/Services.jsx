
import {
  Code2,
  Smartphone,
  Globe,
  Palette,
  Database,
  ShieldCheck,
  ArrowUpRight
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Code2 size={26} />,
      title: "Web Development",
      description:
        "Modern, responsive, and high-performance websites built with React and modern technologies.",
    },
    {
      icon: <Smartphone size={26} />,
      title: "Mobile Responsive Design",
      description:
        "Fully responsive layouts that work perfectly across mobile, tablet, and desktop devices.",
    },
    {
      icon: <Palette size={26} />,
      title: "UI/UX Design",
      description:
        "Beautiful and user-friendly interfaces focused on usability and engagement.",
    },
    {
      icon: <Database size={26} />,
      title: "Backend Integration",
      description:
        "Connecting frontend applications with APIs, databases, and third-party services.",
    },
    {
      icon: <Globe size={26} />,
      title: "Landing Pages",
      description:
        "High-converting landing pages designed to attract and convert visitors.",
    },
    {
      icon: <ShieldCheck size={26} />,
      title: "Website Optimization",
      description:
        "Performance improvements, SEO optimization, and enhanced website security.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-white via-slate-50/50 to-white text-slate-900 px-6 py-24 relative overflow-hidden">
      {/* Decorative Light Background Glows */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-fuchsia-100/30 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-violet-100/30 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-violet-900">
            My <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Services</span>
          </h1>

          <p className="text-slate-600 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
            I provide professional web development services focused on
            performance, design, and user experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-[32px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(109,40,217,0.06)] hover:border-violet-200 hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle top border active glow line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

              {/* Floating Link Arrow Icon (Top Right Corner) */}
              <div className="absolute top-6 right-6 text-slate-300 group-hover:text-violet-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                <ArrowUpRight size={20} />
              </div>

              {/* Icon Container Wrapper */}
              <div className="w-14 h-14 rounded-2xl bg-violet-50 flex items-center justify-center text-violet-600 mb-6 group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-fuchsia-600 group-hover:text-white transition-all duration-300 shadow-sm">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight">
                {service.title}
              </h3>

              <p className="text-slate-500 leading-relaxed text-[15px]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Why Choose Me Section */}
        <div className="mt-36">
          <div className="bg-gradient-to-b from-white to-slate-50/80 border border-slate-200/60 shadow-[0_20px_50px_rgba(0,0,0,0.02)] rounded-[40px] p-12 md:p-16 relative overflow-hidden">
            {/* Inner background glow decorative shape */}
            <div className="absolute -right-24 -bottom-24 w-80 h-80 bg-violet-100/40 blur-[80px] rounded-full pointer-events-none"></div>

            <h2 className="text-4xl font-extrabold text-center tracking-tight mb-16 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Why Choose Me?
            </h2>

            <div className="grid md:grid-cols-3 gap-12 md:gap-8 text-center relative z-10">
              {[
                { value: "50+", label: "Successfully Completed Projects" },
                { value: "100%", label: "Client Satisfaction Rate" },
                { value: "24/7", label: "Support & Communication" }
              ].map((item, idx) => (
                <div key={idx} className="space-y-2 group">
                  <h3 className="text-5xl font-extrabold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block">
                    {item.value}
                  </h3>
                  <p className="text-slate-600 font-medium max-w-[200px] mx-auto text-base">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-36 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Ready to Start Your Project?
          </h2>

          <p className="text-slate-500 mb-10 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Let's create a modern, fast, and visually stunning website
            that helps your business grow.
          </p>

          <button className="px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-[0_10px_25px_rgba(109,40,217,0.2)] hover:shadow-[0_15px_30px_rgba(109,40,217,0.3)] hover:-translate-y-0.5 transition-all rounded-2xl font-bold tracking-wide">
            Get Started
          </button>
        </div>

      </div>
    </section>
  );
}
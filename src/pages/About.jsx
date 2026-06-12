import { Code, Briefcase, Award, Users, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white via-violet-50/30 to-white text-slate-900 px-6 py-24 relative overflow-hidden">
      {/* Decorative Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-200/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-fuchsia-200/20 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading Section */}
        <div className="text-center mb-24 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-violet-900">
            About <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Me</span>
          </h1>

          <p className="text-slate-600 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
            Passionate Frontend Developer focused on creating beautiful,
            responsive, and user-friendly web experiences using modern
            technologies.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image Container with Custom Glow and Floating Effect */}
          <div className="relative group justify-self-center lg:justify-self-start w-full max-w-lg">
            {/* Ambient Background Glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 blur-3xl opacity-25 rounded-3xl group-hover:opacity-40 transition-opacity duration-500"></div>
            
            {/* Decorative Card Frame */}
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-100 to-fuchsia-100 rounded-[40px] z-0 opacity-60 group-hover:scale-[1.02] transition-transform duration-500 hidden sm:block"></div>

            <img
              src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcR7qfJvIc00mjvk-4yXPs1HkhcGpDnMrpcNRBy9LnKusj-rGMg1TfdwVwAcQg3C"
              alt="Profile"
              className="relative z-10 rounded-[32px] w-full h-[500px] object-cover shadow-[0_20px_50px_rgba(109,40,217,0.15)] border-2 border-white/80 group-hover:-translate-y-2 transition-transform duration-500"
            />
          </div>

          {/* Content & Stats */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Building Digital Experiences
              </h2>

              <p className="text-slate-600 text-lg leading-relaxed">
                I am a dedicated web developer who enjoys transforming ideas into
                powerful digital products. My focus is on creating fast,
                responsive, and visually engaging websites that provide excellent
                user experiences.
              </p>

              <p className="text-slate-600 text-lg leading-relaxed">
                From landing pages to full-stack applications, I love solving
                complex problems and continuously learning new technologies to
                stay ahead in the ever-evolving tech world.
              </p>
            </div>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Projects Completed", value: "50+" },
                { label: "Years Experience", value: "2+" },
                { label: "Happy Clients", value: "20+" },
                { label: "Client Satisfaction", value: "100%" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/70 backdrop-blur-md border border-slate-200/60 p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_30px_rgba(109,40,217,0.08)] hover:border-violet-200/80 transition-all duration-300 group">
                  <h3 className="text-3xl font-extrabold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block">
                    {stat.value}
                  </h3>
                  <p className="text-slate-500 text-sm font-semibold mt-1 tracking-wide uppercase">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-36">
          <h2 className="text-4xl font-extrabold text-center tracking-tight mb-16 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            My Expertise
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Code, title: "Frontend", desc: "React, Tailwind CSS, JavaScript" },
              { icon: Briefcase, title: "UI/UX", desc: "Modern & Responsive Design" },
              { icon: Award, title: "Quality", desc: "Clean & Maintainable Code" },
              { icon: Users, title: "Collaboration", desc: "Teamwork & Communication" }
            ].map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <div key={idx} className="bg-white border border-slate-200/80 p-8 rounded-3xl text-center shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(109,40,217,0.06)] hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                  <div className="w-16 h-16 mx-auto mb-6 bg-violet-50 rounded-2xl flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-fuchsia-600 transition-colors duration-300">
                    <Icon className="text-violet-600 group-hover:text-white transition-colors duration-300" size={28} />
                  </div>
                  <h3 className="font-bold text-xl text-slate-800 mb-2">{skill.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{skill.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner Section */}
        <div className="mt-36 text-center">
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-[36px] p-12 md:p-16 shadow-[0_30px_60px_rgba(0,0,0,0.15)] relative overflow-hidden group">
            {/* Glow lines for CTA */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-violet-500/20 blur-[80px] rounded-full pointer-events-none group-hover:bg-violet-500/30 transition-colors duration-500"></div>
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-fuchsia-500/20 blur-[80px] rounded-full pointer-events-none group-hover:bg-fuchsia-500/30 transition-colors duration-500"></div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight relative z-10">
              Let's Build Something Premium
            </h2>

            <p className="text-indigo-200/80 mb-10 max-w-2xl mx-auto text-lg font-medium relative z-10">
              Have a premium project in mind? Let's turn your vision into an exceptional digital experience.
            </p>

            <a href="/contact">
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 hover:bg-violet-50 transition-colors rounded-2xl font-bold shadow-lg hover:shadow-xl relative z-10 group/btn">
              Contact Me
              <ArrowRight size={18} className="text-violet-600 group-hover/btn:translate-x-1 transition-transform" />
            </button>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
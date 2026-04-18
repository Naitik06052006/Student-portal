import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: "📝",
    title: "Never lose track of assignments",
    desc: "All your assignments in one place — see what's due, what's done, and what needs attention right now.",
  },
  {
    icon: "🔔",
    title: "Reminders that actually help",
    desc: "Teachers post important dates and events. Students get them instantly — no more 'I didn't know about it'.",
  },
  {
    icon: "📚",
    title: "Class notes, always available",
    desc: "Missed a class? No worries. Teachers upload notes and students can download them anytime, anywhere.",
  },
  {
    icon: "👥",
    title: "Easy student management",
    desc: "Teachers can add or remove students in seconds. No complicated setup, no paperwork.",
  },
  {
    icon: "🔒",
    title: "Your own private space",
    desc: "Students see their stuff, teachers see theirs. Clean, simple, and secure by design.",
  },
  {
    icon: "⚡",
    title: "Everything updates instantly",
    desc: "When a teacher posts something, students see it right away. No refreshing, no waiting.",
  },
];

const stats = [
  { value: "500+", label: "Students using it daily" },
  { value: "50+",  label: "Teachers on board" },
  { value: "1200+", label: "Assignments tracked" },
  { value: "98%",  label: "Would recommend it" },
];

const steps = [
  {
    step: "01",
    title: "Sign in to your account",
    desc: "Pick your role — student or teacher — and log in. You're in within seconds.",
  },
  {
    step: "02",
    title: "Teachers set everything up",
    desc: "Post assignments, add reminders, upload notes. Students see it all immediately.",
  },
  {
    step: "03",
    title: "Students stay on top",
    desc: "Check what's due, download notes, submit work — all without leaving the portal.",
  },
];

const testimonials = [
  {
    name: "Priya S.",
    role: "Class 10 Student",
    avatar: "P",
    color: "from-pink-400 to-rose-500",
    text: "I used to forget assignments all the time. Now I just open EduPortal and everything's right there. It's honestly changed how I study.",
  },
  {
    name: "Mr. Rajan",
    role: "Mathematics Teacher",
    avatar: "R",
    color: "from-blue-400 to-indigo-500",
    text: "Setting up assignments used to take forever. Now I post one in under a minute and all my students get it instantly. Love it.",
  },
  {
    name: "Arjun K.",
    role: "Class 11 Student",
    avatar: "A",
    color: "from-green-400 to-teal-500",
    text: "The notes download feature is a lifesaver. I missed a week of school and still didn't fall behind because everything was uploaded here.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-gray-800 overflow-x-hidden">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">E</div>
            <span className="font-bold text-xl text-gray-900">EduPortal</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/login")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-xl transition-colors"
            >
              Get Started — it's free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-white relative overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-blue-200 rounded-full opacity-30 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200 rounded-full opacity-20 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              🎓 Made for students & teachers
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              School, but{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                actually organised
              </span>
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              EduPortal brings assignments, reminders, and class notes together in one spot — so students stop missing things and teachers stop repeating themselves.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/login")}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl text-lg transition-all hover:scale-105 shadow-lg shadow-blue-200"
              >
                Jump in →
              </button>
              <button
                onClick={() => document.getElementById("features").scrollIntoView({ behavior: "smooth" })}
                className="border-2 border-gray-200 hover:border-blue-300 text-gray-700 font-semibold px-8 py-3.5 rounded-xl text-lg transition-all hover:bg-blue-50"
              >
                See how it works
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-4">No setup needed. Just log in and go.</p>
          </div>

          {/* Hero card preview */}
          <div className="animate-float hidden md:block">
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Your dashboard today</p>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-xl">📝</div>
                  <div>
                    <p className="font-semibold text-gray-800">Math Homework</p>
                    <p className="text-xs text-gray-400">Due in 3 days</p>
                  </div>
                  <span className="ml-auto bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded-full">⏳ Pending</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">✅</div>
                  <div>
                    <p className="font-semibold text-gray-800">Science Report</p>
                    <p className="text-xs text-gray-400">Submitted yesterday</p>
                  </div>
                  <span className="ml-auto bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">✅ Done</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-xl">🔔</div>
                  <div>
                    <p className="font-semibold text-gray-800">Parent Meeting</p>
                    <p className="text-xs text-gray-400">Tomorrow at 3pm</p>
                  </div>
                  <span className="ml-auto bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-full">Soon!</span>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-xl shadow-lg">
                Updates instantly ⚡
              </div>
              <div className="absolute -bottom-4 -left-4 bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-xl shadow-lg">
                98% love it 🎉
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 animate-gradient">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((s, i) => (
            <div key={i} className={`animate-fade-in-up delay-${i + 1}00`}>
              <p className="text-4xl font-extrabold">{s.value}</p>
              <p className="text-blue-100 mt-1 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">What you get</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Everything in one place, finally</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              No more digging through WhatsApp groups or asking classmates what was assigned. It's all here.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className={`bg-white rounded-2xl p-6 border border-gray-100 card-hover animate-fade-in-up delay-${(i % 5) + 1}00`}>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">How it works</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">You'll be up and running in 2 minutes</h2>
            <p className="text-gray-500 text-lg max-w-lg mx-auto">Seriously, there's nothing to install or configure. Just log in.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={i} className={`text-center animate-fade-in-up delay-${i + 1}00`}>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-2xl font-extrabold rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
                  {s.step}
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 animate-fade-in-up">
            <span className="inline-block bg-yellow-100 text-yellow-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">Real people, real results</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Students and teachers love it</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 card-hover animate-fade-in-up delay-${i + 1}00`}>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${t.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-2xl mx-auto animate-fade-in-up">
          <h2 className="text-4xl font-extrabold mb-4">Give it a try — you'll wonder how you managed without it</h2>
          <p className="text-blue-100 text-lg mb-8">
            Hundreds of students and teachers are already using EduPortal every day. Join them.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-white text-blue-600 font-bold px-10 py-4 rounded-xl text-lg hover:bg-blue-50 transition-all hover:scale-105 shadow-xl"
          >
            Take me to the portal →
          </button>
          <p className="text-blue-200 text-sm mt-4">Demo credentials are shown on the login page.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">E</div>
          <span className="text-white font-bold text-lg">EduPortal</span>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} EduPortal — built with care for students and teachers.</p>
      </footer>
    </div>
  );
}

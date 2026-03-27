import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center relative pt-16">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[40rem] h-[40rem] bg-indigo-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[40rem] h-[40rem] bg-purple-500 opacity-20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <main className="relative z-10 p-4 md:p-8 text-center w-full max-w-5xl mx-auto flex flex-col items-center">
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-6 drop-shadow-sm tracking-tight whitespace-normal break-words px-4 md:px-0">
          Welcome, Anurag
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
          We're thrilled to have you here. Let's build something extraordinary together.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/study-material">
            <button className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-purple-500/50 transform hover:-translate-y-1 duration-300">
              Get Started
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}

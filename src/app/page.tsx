"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow-sm bg-white">
        <h1 className="text-2xl font-bold text-blue-600">MyBusiness</h1>
        <nav className="hidden md:flex gap-6 text-gray-600 font-medium">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#" className="hover:text-blue-600 transition">Services</a>
          <a href="#" className="hover:text-blue-600 transition">About</a>
          <a href="#" className="hover:text-blue-600 transition">Contact</a>
        </nav>
        <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
          Get Quote
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl font-extrabold text-gray-800 leading-tight mb-6">
          Build Smarter, <span className="text-blue-600">Grow Faster</span>
        </h2>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl">
          We provide professional solutions to help your business stand out in the
          digital era. From web development to strategy, we’ve got you covered.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => alert('Get Started Clicked!')}
            className="px-8 py-4 rounded-xl font-semibold shadow-lg bg-blue-600 text-white hover:bg-blue-700 transition duration-300"
          >
            🚀 Get Started
          </button>
          <button
            onClick={() => alert('Our Services Clicked!')}
            className="px-8 py-4 rounded-xl font-semibold shadow-md bg-gray-100 text-gray-800 hover:bg-gray-200 transition duration-300"
          >
            📌 Our Services
          </button>
          <button
            onClick={() => alert('Contact Us Clicked!')}
            className="px-8 py-4 rounded-xl font-semibold shadow-md bg-green-500 text-white hover:bg-green-600 transition duration-300"
          >
            📞 Contact Us
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-6 text-center text-gray-500 text-sm border-t">
        © {new Date().getFullYear()} MyBusiness. All rights reserved.
      </footer>
    </main>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b">
        <h1 className="text-2xl font-bold text-indigo-600">
          NexaFlow
        </h1>

        <div className="hidden md:flex gap-8 text-gray-600">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </div>

        <a
          href="#pricing"
          className="bg-indigo-600 text-white px-5 py-3 rounded-lg"
        >
          Get Started
        </a>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="text-center px-6 py-28 bg-gradient-to-br from-indigo-50 to-white"
      >
        <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm">
          Welcome to NexaFlow
        </span>

        <h2 className="text-4xl md:text-6xl font-bold mt-8 leading-tight">
          Work Smarter.
          <br />
          Grow Faster.
        </h2>

        <p className="text-gray-600 mt-6 max-w-xl mx-auto">
          Manage your business, simplify your workflow,
          and achieve more with our intelligent platform.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <a
            href="#pricing"
            className="bg-indigo-600 text-white px-7 py-3 rounded-lg hover:bg-indigo-700"
          >
            Get Started
          </a>

          <a
            href="#features"
            className="border border-gray-300 px-7 py-3 rounded-lg hover:bg-gray-100"
          >
            Explore Features
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 py-20">
        <h2 className="text-3xl font-bold text-center">
          Powerful Features
        </h2>

        <p className="text-gray-500 text-center mt-3">
          Everything you need in one platform.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            {
              icon: "⚡",
              title: "Fast Performance",
              description: "Enjoy a smooth and efficient workflow."
            },
            {
              icon: "🔒",
              title: "Secure Platform",
              description: "Keep your business information protected."
            },
            {
              icon: "📊",
              title: "Smart Analytics",
              description: "Understand your progress with useful insights."
            }
          ].map((feature) => (
            <article
              key={feature.title}
              className="p-8 border rounded-2xl shadow-sm hover:shadow-lg transition"
            >
              <span className="text-4xl">{feature.icon}</span>
              <h3 className="text-xl font-bold mt-5">
                {feature.title}
              </h3>
              <p className="text-gray-500 mt-3">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-gray-50 px-8 py-20">
        <h2 className="text-3xl font-bold text-center">
          Simple Pricing
        </h2>

        <div className="max-w-md mx-auto bg-white border rounded-2xl p-8 mt-10 shadow-sm">
          <h3 className="text-xl font-bold">Starter Plan</h3>
          <p className="text-4xl font-bold mt-4">
            Free
          </p>
          <p className="text-gray-500 mt-3">
            Perfect for getting started.
          </p>

          <ul className="mt-6 space-y-3 text-gray-600">
            <li>✓ Basic features</li>
            <li>✓ Simple dashboard</li>
            <li>✓ Email support</li>
          </ul>

          <a
            href="mailto:hello@nexaflow.example"
            className="block text-center bg-indigo-600 text-white rounded-lg py-3 mt-8 hover:bg-indigo-700"
          >
            Choose Plan
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-8 border-t">
        <h2 className="font-bold text-indigo-600 text-xl">
          NexaFlow
        </h2>
        <p className="text-gray-500 mt-3">
          © 2026 NexaFlow. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
const services = [
  {
    icon: "🔧",
    name: "Plumbing",
    description: "Find trusted plumbers near you",
  },
  {
    icon: "📱",
    name: "Phone Repair",
    description: "Repair phones, screens and batteries",
  },
  {
    icon: "💻",
    name: "Computer Repair",
    description: "Get help with computers and IT",
  },
  {
    icon: "⚡",
    name: "Electrical",
    description: "Find electricians around you",
  },
  {
    icon: "🚗",
    name: "Mechanics",
    description: "Find mechanics and auto services",
  },
  {
    icon: "📡",
    name: "Networking",
    description: "Internet, Wi-Fi and network services",
  },
];

const nearbyServices = [
  {
    name: "John's Phone Repair",
    category: "Phone Repair",
    location: "Sinza",
    distance: "1.2 km",
    rating: "4.8",
    status: "Available",
  },
  {
    name: "Mussa Electronics",
    category: "Electronics",
    location: "Mwenge",
    distance: "2.4 km",
    rating: "4.7",
    status: "Available",
  },
  {
    name: "Juma Network Solutions",
    category: "Networking",
    location: "Ubungo",
    distance: "3.1 km",
    rating: "4.9",
    status: "Available",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
              K
            </div>

            <span className="text-2xl font-bold tracking-tight">KIPO</span>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600">
              Find Services
            </a>

            <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600">
              Become a Provider
            </a>

            <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600">
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:block">
              Log in
            </button>

            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
              Sign up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center md:py-28">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            🇹🇿 Built for Tanzania
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
            Find the right service.
            <span className="block text-blue-600">Right where you need it.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            KIPO helps you discover trusted local service providers near you.
            From phone repair to plumbing, find the help you need without
            wasting time searching everywhere.
          </p>

          {/* Search */}
          <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-xl">🔍</span>

              <input
                type="text"
                placeholder="What service do you need?"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <button className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700">
              Search
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500">
            <span>📍</span>
            <span>Dar es Salaam</span>
            <button className="font-semibold text-blue-600 hover:underline">
              Change location
            </button>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Explore
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Popular services
          </h2>

          <p className="mt-2 text-slate-600">
            Find skilled people who can help you get things done.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <button
              key={service.name}
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl transition group-hover:bg-blue-50">
                {service.icon}
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {service.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {service.description}
              </p>

              <div className="mt-5 text-sm font-semibold text-blue-600">
                Find providers →
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Nearby Services */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Near you
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Services nearby
              </h2>

              <p className="mt-2 text-slate-600">
                Providers available around Dar es Salaam.
              </p>
            </div>

            <button className="text-sm font-semibold text-blue-600 hover:underline">
              View all providers →
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {nearbyServices.map((provider) => (
              <div
                key={provider.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    🛠️
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    ● {provider.status}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold">
                  {provider.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {provider.category}
                </p>

                <div className="mt-5 space-y-2 text-sm text-slate-600">
                  <p>📍 {provider.location}</p>
                  <p>🚶 {provider.distance} away</p>
                  <p>⭐ {provider.rating} rating</p>
                </div>

                <button className="mt-6 w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600">
                  View provider
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIKA introduction */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="overflow-hidden rounded-3xl bg-blue-600 px-8 py-12 text-white md:px-14 md:py-16">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
              Coming with KIPO
            </div>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Find it with KIPO.
              <br />
              Know before you go with FIKA.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
              FIKA will help you know what's happening at a place before you
              travel there — availability, crowds, waiting time and real-time
              community updates.
            </p>

            <button className="mt-8 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50">
              Learn about FIKA
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-bold">KIPO 🇹🇿</div>
            <p className="mt-1 text-sm text-slate-500">
              Find local services, made easier.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 KIPO. Built in Tanzania.
          </p>
        </div>
      </footer>
    </main>
  );
}
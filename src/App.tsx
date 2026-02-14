import CharacterOverlay from "./components/CharacterOverlay";

const highlights = [
  {
    title: "Tinch, toza fokus",
    text: "Aisu OS ish muhiti ko'zga yengil, tartibli va chalg'ituvchi shovqinsiz yaratilgan.",
  },
  {
    title: "Yadro tezligi",
    text: "Optimallashtirilgan tizim oqimi ilovalar o'rtasida silliq almashadi.",
  },
  {
    title: "Xavfsiz xotira",
    text: "Mahalliy shifrlash va kontekstli nazorat bilan maxfiylik sizda qoladi.",
  },
];

const features = [
  "Pro Workflow mode",
  "Adaptive Energy",
  "Aisu Sync",
  "Studio Dock",
  "Live Spaces",
  "Instant Recovery",
];

const specs = [
  { label: "Boot", value: "7.8s" },
  { label: "Battery", value: "22h" },
  { label: "Updates", value: "Seamless" },
  { label: "Security", value: "Zero-trust" },
];

function App() {
  return (
    <div className="min-h-screen bg-aiso text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-accent opacity-30 blur-[120px]" />
        <div className="absolute left-8 top-48 h-72 w-72 rounded-full bg-mint opacity-20 blur-[120px]" />

        <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-logo shadow-glow" />
            <div>
              <p className="text-lg font-semibold tracking-wide">Aisu OS</p>
              <p className="text-xs text-white/60">Operation System</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a className="hover:text-white transition" href="#features">
              Imkoniyatlar
            </a>
            <a className="hover:text-white transition" href="#workflow">
              Ish jarayoni
            </a>
            <a className="hover:text-white transition" href="#specs">
              Texnik
            </a>
            <a className="hover:text-white transition" href="#download">
              Yuklab olish
            </a>
          </div>
          <button className="rounded-full border border-white/20 px-5 py-2 text-sm transition hover:border-white/50">
            Beta uchun ariza
          </button>
        </nav>

        <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-10 md:flex-row md:items-center md:pt-20">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
              Yangi versiya · Aisu OS 1.0
            </div>
            <h1 className="title-font mt-6 text-4xl font-semibold leading-tight md:text-6xl">
              Ishlashni sokinlashtiradigan, tezlikni uyg'otadigan OS.
            </h1>
            <p className="mt-6 text-lg text-white/70">
              Aisu OS — ijodkorlar, muhandislar va jamoalar uchun mo'ljallangan
              minimalistik operatsion tizim. Har bir sahifa, har bir oynada tinch
              diqqat va aniqlik.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-900 shadow-glow transition hover:brightness-110">
                Dasturini ko'rish
              </button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-white/60">
                3 daqiqalik demo
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-white/60">
              <div>
                <p className="text-lg font-semibold text-white">120K+</p>
                <p>Beta foydalanuvchi</p>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div>
                <p className="text-lg font-semibold text-white">34</p>
                <p>Hamkor studio</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="relative rounded-3xl border border-white/15 bg-white/5 p-6 shadow-2xl">
              <div className="absolute -top-6 left-6 rounded-full bg-white/10 px-4 py-2 text-xs text-white/70">
                Aisu Workspace
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-6">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Focus Line</span>
                  <span>Live 03:24</span>
                </div>
                <h2 className="title-font mt-4 text-2xl">
                  "Quiet Focus" rejimi yoqildi.
                </h2>
                <p className="mt-3 text-sm text-white/60">
                  Fon, bildirishnomalar va oynalar avtomatik ravishda sizning vazifangizga moslashadi.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {specs.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                        {item.label}
                      </p>
                      <p className="mt-2 text-xl font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 text-xs text-white/60">
                <span className="h-2 w-2 rounded-full bg-mint" />
                Live Sync barqaror
              </div>
            </div>
          </div>
        </section>
      </div>

      <section id="features" className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">
              Imkoniyatlar
            </p>
            <h2 className="title-font mt-3 text-3xl md:text-4xl">
              Har kuni ishlaydigan funksiyalar.
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/60">
            Aisu OS jamoaviy va yakka ishlash jarayonlarini birlashtiradi. Ish
            joyi, tezkor harakatlar va tizim resurslari bir markazda.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30"
            >
              <h3 className="title-font text-xl">{item.title}</h3>
              <p className="mt-3 text-sm text-white/60">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="workflow" className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                Ish jarayoni
              </p>
              <h2 className="title-font mt-3 text-3xl md:text-4xl">
                Minimal harakat, maksimal natija.
              </h2>
            </div>
            <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:border-white/60">
              Workflow katalogi
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {features.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-black/20 px-4 py-5 text-sm text-white/70"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="specs" className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">
              Texnik
            </p>
            <h2 className="title-font mt-3 text-3xl md:text-4xl">
              Har bir detal nazoratda.
            </h2>
            <p className="mt-4 text-sm text-white/60">
              Aisu OS qurilma resurslarini ko'radi, optimallashtiradi va sizga
              kerak bo'lgan joyga to'g'ri taqsimlaydi.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                System Pulse
              </p>
              <p className="mt-3 text-lg text-white">
                Toza interfeys, barqaror yangilanish, ixtiyoriy shifrlash.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                Smart Resource
              </p>
              <p className="mt-3 text-lg text-white">
                Xotira va grafik oqimi doimiy ravishda sozlanadi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="download" className="mx-auto w-full max-w-6xl px-6 pb-24 pt-10">
        <div className="relative overflow-hidden rounded-[40px] border border-white/15 bg-cta p-12">
          <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                Yuklab olish
              </p>
              <h2 className="title-font mt-3 text-3xl md:text-4xl">
                Aisu OS Beta tayyor.
              </h2>
              <p className="mt-3 text-sm text-white/70">
                Ro'yxatdan o'ting va qurilmangiz uchun erta kirishga ega bo'ling.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/80">
                64-bit uchun
              </button>
              <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:border-white/70">
                Hujjatlar
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10 text-sm text-white/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 md:flex-row">
          <p>© 2026 Aisu OS. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
        </div>
      </footer>

      <CharacterOverlay />
    </div>
  );
}

export default App;

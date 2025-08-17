import Link from "next/link";

const INSTAGRAM_ICON = "https://ugc.same-assets.com/MSEtt-niPCzsBk-VO14-RIB2fMOdHmnA.webp";

const CTA = () => (
  <div className="mt-10 flex items-center gap-4">
    <Link href="https://calendly.com/elite_scaled/15min" className="btn-primary">Book a call now</Link>
    <Link href="https://www.instagram.com/elite_scaled/" className="btn-ghost" aria-label="Instagram">
      <img src={INSTAGRAM_ICON} alt="Instagram" className="w-5 h-5 object-cover rounded-[3px]"/>
    </Link>
  </div>
);

function Header(){
  return (
    <header className="sticky top-0 left-0 right-0 z-50">
      <div className="header-surface">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-extrabold tracking-widest text-white text-lg" aria-label="Elite Scales Home">[ E S ]</Link>
          <Link href="https://calendly.com/elite_scaled/15min" className="btn-primary">Book a call now</Link>
        </div>
      </div>
    </header>
  );
}

// Social icons (editable)
function SocialIcon({ href, src, alt = "", size = 24 }: { href: string; src: string; alt?: string; size?: number }){
  return (
    <Link href={href} target="_blank" aria-label={alt || href} className="inline-flex items-center">
      <img src={src} alt={alt} style={{ width: size, height: size }} />
    </Link>
  );
}

function SiteFooter({ year = new Date().getFullYear(), instagram = INSTAGRAM_ICON }: { year?: number; instagram?: string }){
  return (
    <footer className="mt-auto border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
        <p className="text-xs text-white/60">© {year} Elite Scales. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <SocialIcon href="https://www.instagram.com/elite_scaled/" src={instagram} alt="Instagram" size={24} />
        </div>
      </div>
    </footer>
  );
}

type Service = {
  icon: string;
  title: string;
  desc: string;
  color?: string; // CSS color string
};

function ServiceCard({ icon, title, desc, color = "var(--brand-700)" }: Service){
  return (
    <div className="text-center">
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto"
        style={{ background: `linear-gradient(135deg, ${color}, var(--brand-800))` }}
      >
        <img src={icon} alt="" className="w-6 h-6"/>
      </div>
      <h4 className="mt-4 font-semibold text-lg">{title}</h4>
      <p className="mt-2 text-white/80">{desc}</p>
    </div>
  );
}

export default function Home(){
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 lg:pt-40">
          <div className="max-w-2xl">
            <div className="text-sm text-white/70 tracking-widest mb-4">[ E S ] AI-Powered Growth Agency</div>
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">Scale smarter with AI. More leads. Lower ad spend.</h1>
            <p className="mt-6 text-lg text-white/80 max-w-xl">We build profitable ad systems, AI chatbots, and multichannel funnels for small businesses across niches—restaurants, real estate, ecom, services.</p>
            <CTA />
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="mx-auto max-w-7xl px-6 mt-20">
        <h2 className="text-center text-white/80">Brands we've helped grow</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-8 mt-8 opacity-80">
          <img src="https://ext.same-assets.com/4111708457/2906916578.png" alt="brand" className="mx-auto max-h-16 opacity-70"/>
          <img src="https://ext.same-assets.com/4111708457/2358532088.png" alt="brand" className="mx-auto max-h-16 opacity-70"/>
          <img src="https://ext.same-assets.com/4111708457/1207237369.png" alt="brand" className="mx-auto max-h-16 opacity-70"/>
          <img src="https://ext.same-assets.com/4111708457/866284011.png" alt="brand" className="mx-auto max-h-16 opacity-70"/>
          <img src="https://ext.same-assets.com/4111708457/1472388706.png" alt="brand" className="mx-auto max-h-16 opacity-70"/>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 mt-28">
        <div className="text-center">
          <p className="text-sm font-semibold text-fuchsia-300">What we do</p>
          <h3 className="mt-2 text-3xl font-bold">All the levers to scale your business</h3>
          <p className="mt-6 text-white/80 max-w-3xl mx-auto">From strategy to analytics, we offer everything you need to boost engagement, drive conversions, and expand your brand's reach.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">
          {[
            {icon:"https://ext.same-assets.com/4111708457/106600639.svg", title:"TikTok Ads", desc:"Leverage short-form video to capture attention and drive conversions with creative that hits algorithmic sweet spots.", color:"#6d28d9"},
            {icon:"https://ext.same-assets.com/4111708457/562916678.svg", title:"Meta Campaigns", desc:"Full-funnel Facebook and Instagram systems with creative testing and budget automation to lower CPA.", color:"#dc2626"},
            {icon:"https://ext.same-assets.com/4111708457/4187106732.svg", title:"Email & SMS", desc:"Lifecycle flows and campaigns that turn clicks into customers and customers into repeat buyers.", color:"#16a34a"},
          ].map((s)=> (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      {/* Case studies */}
      <section className="mx-auto max-w-7xl px-6 mt-28">
        <h3 className="text-center text-3xl font-bold">Generating an extra $89k in revenue? That's our specialty!</h3>
        <img src="https://ext.same-assets.com/4111708457/2750378959.png" alt="case" className="mt-8 mx-auto max-w-3xl w-full ring-1 ring-white/10"/>
        <h3 className="text-center text-3xl font-bold mt-16">Consistent back-to-back months for a client!</h3>
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <img src="https://ext.same-assets.com/4111708457/1126615347.jpeg" className="w-full ring-1 ring-white/10" alt="chart"/>
          <img src="https://ext.same-assets.com/4111708457/1501371486.jpeg" className="w-full ring-1 ring-white/10" alt="chart"/>
        </div>
        <h3 className="text-center text-3xl font-bold mt-16">Maintaining a 12.5x ROAS in a month…</h3>
        <img src="https://ext.same-assets.com/4111708457/1508834003.jpeg" className="mt-6 mx-auto max-w-3xl w-full ring-1 ring-white/10" alt="table"/>
      </section>

      {/* CTA */}
      <section className="relative isolate mt-28 px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-3xl font-bold text-[#ffffff]">Empower Your Brand. Achieve Sustainable Growth.</h3>
          <p className="mt-4 text-white/80">Unlock the full potential of your brand with AI, automation, and paid traffic strategies designed to scale & increase engagement to improving ROI, we provide the tools and expertise to help you succeed in a competitive digital landscape.</p>
          <CTA />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

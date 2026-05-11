import { CTAButton } from "../components/cta/CTAButton";
import { OrderFormStandard } from "../components/forms/OrderFormStandard";
import { FAQ } from "../components/sections/FAQ";
import { Eyebrow } from "../components/sales-page/Eyebrow";
import { ProductPlaceholder } from "../components/sales-page/ProductPlaceholder";
import { Section } from "../components/sales-page/Section";
import { packages, salesPageData } from "../data/sales-page";

export default function Page() {

  function BodyAreaIcon({ name }: { name: string }) {
  const iconClass = "h-10 w-10 text-[#15803D]";

  switch (name) {
    case "waist":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <path
            d="M22 8c2 8 4 15 3 23-.8 7-4 14-7 22M42 8c-2 8-4 15-3 23 .8 7 4 14 7 22"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M21 31c7 4 15 4 22 0M19 43c9 5 17 5 26 0"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "back":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <path
            d="M32 8v48M24 14c-7 6-9 14-8 24 .7 7 3 13 7 18M40 14c7 6 9 14 8 24-.7 7-3 13-7 18"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M25 24h14M24 36h16M26 48h12"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "knee":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <path
            d="M26 8c9 8 13 15 12 24-.6 7-5 12-10 17"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M38 32c6 2 9 6 9 12 0 5-2 9-6 12"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle
            cx="35"
            cy="33"
            r="8"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
      );

    case "shoulder":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <path
            d="M24 18c3-4 13-4 16 0M18 52c0-15 5-25 14-25s14 10 14 25"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M14 30c6-4 11-5 18-5s12 1 18 5"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle
            cx="32"
            cy="13"
            r="6"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
      );

    case "neck":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <circle
            cx="32"
            cy="14"
            r="8"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            d="M26 22v12c0 4-3 7-7 8M38 22v12c0 4 3 7 7 8M20 52c5-5 19-5 24 0"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "leg":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <path
            d="M27 8c-2 9-2 18 0 27 1.5 7 1 13-3 21M39 8c2 9 2 18 0 27-1.5 7-1 13 3 21"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M24 56h10M38 56h10"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "foot":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <path
            d="M20 42c8-2 13-9 17-20 2-5 9-4 10 2 2 10-1 22-11 28-7 4-17 3-23 0-4-2-3-8 2-9l5-1Z"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="43" cy="15" r="2" fill="currentColor" />
          <circle cx="36" cy="13" r="2" fill="currentColor" />
          <circle cx="29" cy="15" r="2" fill="currentColor" />
        </svg>
      );

    case "arm":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <path
            d="M20 16c8 1 14 7 16 15l3 11c1 5 6 7 10 4"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M33 32c-7 0-13 5-14 13-.5 5 2 9 7 10"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M45 46l5 5M39 48l3 7"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={iconClass}>
          <circle
            cx="32"
            cy="32"
            r="20"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
      );
  }
}
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-[#F8FBF8] text-[#0F2A1D]">
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 pt-3 shadow-2xl backdrop-blur md:hidden">
        <CTAButton eventName="Sticky_Mobile_CTA_Click">
          Order Now — Pay When It Arrives
        </CTAButton>
      </div>

      <header className="sticky top-0 z-40 border-b border-green-900/10 bg-white/90 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a
            href="#"
            className="text-base font-black tracking-tight text-[#0F2A1D] sm:text-lg"
          >
            Emesol Wellness
          </a>

          <div className="hidden md:block">
            <CTAButton eventName="Header_CTA_Click">Order Now</CTAButton>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="absolute left-[-120px] top-[-120px] h-72 w-72 rounded-full bg-[#DCFCE7] blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-120px] h-72 w-72 rounded-full bg-[#FEF3C7] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
         <div>
  <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-green-900/10">
    <span className="relative flex h-3 w-3">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#15803D] opacity-75" />
      <span className="relative inline-flex h-3 w-3 rounded-full bg-[#15803D]" />
    </span>

    <p className="text-xs font-black uppercase tracking-wide text-[#0F2A1D] sm:text-sm">
      1,300+ women are finding body comfort now
    </p>
  </div>

  <Eyebrow>For Nigerians tired of temporary body pain relief</Eyebrow>

            <h1 className="mt-5 text-4xl font-black leading-[1.02] tracking-tight text-[#0F2A1D] sm:text-5xl lg:text-6xl xl:text-7xl">
              Move, Sleep & Work With More Body Comfort — Without Reaching For
              Drugs Every Time Pain Starts Disturbing You
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg lg:text-xl">
              The <strong>Terahertz Blower Home Body Comfort Kit</strong> is a
              simple home-use wellness device designed to deliver soothing warmth
              to tired muscles, stiff joints, waist discomfort, back tension,
              knees, shoulders, legs, and everyday body stress — with a free
              usage guide and WhatsApp support so you know exactly how to use it.
            </p>

            <div className="mt-7 grid gap-3">
              {salesPageData.heroBullets.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-black/5"
                >
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#15803D] text-xs font-black text-white">
                    ✓
                  </span>

                  <p className="text-sm font-bold leading-6 text-slate-700 sm:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <CTAButton eventName="Hero_CTA_Click">
                Order Now — Pay When It Arrives
              </CTAButton>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {salesPageData.trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-white px-4 py-2 text-xs font-black text-slate-700 shadow-sm ring-1 ring-black/5"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <ProductPlaceholder />
        </div>
      </section>

      <Section className="bg-white">
        <div className="max-w-4xl">
          <Eyebrow tone="red">The real problem</Eyebrow>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            You Are Not Just Dealing With Pain. You Are Dealing With The Fear Of
            What Your Body Will Do Next.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-8 text-slate-700 sm:text-lg">
            <p>Some days, the pain is not even the worst part.</p>

            <p>
              The worst part is waking up and checking your body before your day
              starts.
            </p>

            <p>
              Can I bend today? Can I stand for long? Will my waist allow me to
              move? Will my knee disturb me on the stairs? Will my back start
              again when I sit too long?
            </p>

            <p>
              And when the discomfort starts, the routine is almost always the
              same: you reach for painkillers, rub balm, use hot water, call for
              massage, manage it, endure it… then after some hours or days, it
              comes back again.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {salesPageData.painBullets.map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-[#F8FBF8] p-5 text-base font-bold leading-7 text-slate-800 ring-1 ring-black/5 sm:rounded-3xl"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="mt-9">
            <CTAButton eventName="Pain_Section_CTA_Click">
              I Want Body Comfort At Home
            </CTAButton>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow tone="gold">The hidden cost</Eyebrow>

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Body Pain Does Not Only Cost You Money. It Steals Your Movement,
              Your Sleep, Your Work, And Your Peace.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-700 sm:text-lg">
              At first, it looks like ordinary pain. But after some time, you
              start paying for it in ways people around you may not see. You pay
              with your sleep, your patience, your movement, your mood, and the
              small freedom of waking up and moving without thinking twice.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {salesPageData.hiddenCosts.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:rounded-3xl lg:p-6"
              >
                <h3 className="text-xl font-black text-[#0F2A1D]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-[#0F2A1D] text-white">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <Eyebrow tone="gold">Why the old routine fails</Eyebrow>

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              If Painkillers, Balms, Hot Water And Massage Were Enough, You
              Would Not Still Be Searching.
            </h2>

            <p className="mt-6 text-base leading-8 text-white/75 sm:text-lg">
              Let’s be honest. You have probably tried some of these already.
              And yes, some of them may help for a while. But the frustration
              starts when the comfort disappears too quickly… or when what used
              to work no longer works the same way.
            </p>

            <div className="mt-8">
              <CTAButton variant="secondary" eventName="Alternatives_CTA_Click">
                Show Me The Home Body Comfort Kit
              </CTAButton>
            </div>
          </div>

          <div className="grid gap-4">
            {salesPageData.alternatives.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/10 sm:rounded-3xl"
              >
                <h3 className="text-xl font-black text-white">{item.name}</h3>
                <p className="mt-2 leading-7 text-white/75">{item.problem}</p>
              </div>
            ))}

            <div className="rounded-2xl bg-[#DCFCE7] p-5 text-[#0F2A1D] sm:rounded-3xl">
              <h3 className="text-xl font-black">
                Terahertz Blower Home Body Comfort Kit
              </h3>
              <p className="mt-2 leading-7">
                Reusable. Home-use. Directed warmth. Comes with usage guidance
                and WhatsApp support.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <ProductPlaceholder />

          <div>
            <Eyebrow>Introducing the solution</Eyebrow>

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Introducing The Terahertz Blower Home Body Comfort Kit
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-700 sm:text-lg">
              A reusable home-use wellness device for people who want soothing
              warmth, muscle relaxation, stiffness comfort, and support around
              the areas that disturb their movement and peace.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-700 sm:text-lg">
              And because many people buy devices without knowing how to use
              them properly, this offer does not stop at the product. You also
              get a Pain-Area Usage Guide, a 7-Day Guided Use Plan, and WhatsApp
              Setup Support so you are not left guessing.
            </p>

            <div className="mt-7 rounded-2xl bg-[#F0FDF4] p-5 ring-1 ring-green-900/10 sm:rounded-3xl">
              <p className="text-xl font-black text-[#0F2A1D]">
                This is not just a blower.
              </p>
              <p className="mt-2 text-lg font-bold text-[#15803D]">
                It is a guided home body-comfort system.
              </p>
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-500">
              Important: This is a wellness comfort device and does not replace
              medical treatment or professional medical advice.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="text-center">
          <Eyebrow>How it helps</Eyebrow>

          <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            A Simple Home Routine For Soothing Body Discomfort
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-700 sm:text-lg">
            The goal is simple: help you create a repeatable home routine for
            soothing body discomfort, without guessing what to do every time your
            body starts disturbing you.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {salesPageData.benefits.map((item, index) => (
            <div
              key={item.title}
              className="rounded-[1.5rem] bg-white p-6 shadow-sm ring-1 ring-black/5 sm:rounded-[2rem] lg:p-7"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#15803D] text-lg font-black text-white">
                {index + 1}
              </div>

              <h3 className="mt-5 text-2xl font-black tracking-tight text-[#0F2A1D]">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-700">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <CTAButton eventName="Benefits_CTA_Click">
            Order My Terahertz Blower Kit
          </CTAButton>
        </div>
      </Section>

      <Section className="bg-white">
  <div className="text-center">
    <Eyebrow>Body areas</Eyebrow>

    <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
      Use It Around The Common Areas That Disturb Your Movement, Sleep,
      And Daily Comfort
    </h2>
  </div>

  <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {salesPageData.bodyAreas.map((item) => (
      <div
        key={item.area}
        className="rounded-[1.5rem] bg-[#F8FBF8] p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-md sm:rounded-[2rem] sm:p-6"
      >
        <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#DCFCE7] text-2xl font-black text-[#15803D] ring-1 ring-green-900/10">
         <BodyAreaIcon name={item.icon} />
        </div>

        <h3 className="text-2xl font-black text-[#0F2A1D]">
          {item.area}
        </h3>

        <p className="mt-3 leading-7 text-slate-700">{item.use}</p>
      </div>
    ))}
  </div>
</Section>

     <Section>
  <div className="text-center">
    <Eyebrow>Who it is for</Eyebrow>

    <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
      This Is For You If You Want Body Comfort Close By At Home
    </h2>
  </div>

  <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {salesPageData.buyerTypes.map((item) => (
      <div
        key={item.title}
        className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-md sm:rounded-[2rem]"
      >
        <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-[#DCFCE7] via-[#F8FBF8] to-white p-6 text-center">
          <div>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#15803D] text-xl font-black text-white">
              +
            </div>

            <p className="mt-4 text-sm font-black uppercase tracking-wide text-[#166534]">
              {item.imageLabel}
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Add image here later
            </p>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-black text-[#0F2A1D]">
            {item.title}
          </h3>

          <p className="mt-4 text-sm font-black uppercase tracking-[0.16em] text-red-700">
            The problem
          </p>

          <p className="mt-2 leading-7 text-slate-700">{item.problem}</p>

          <p className="mt-5 text-sm font-black uppercase tracking-[0.16em] text-[#15803D]">
            How it helps
          </p>

          <p className="mt-2 leading-7 text-slate-700">{item.help}</p>
        </div>
      </div>
    ))}
  </div>
</Section>

      <Section className="bg-[#0F2A1D] text-white">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow tone="gold">What makes this different</Eyebrow>

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Most Sellers Give You The Device And Leave You To Figure It Out.
              We Give You The Device, The Guide, And The Support.
            </h2>

            <p className="mt-6 text-base leading-8 text-white/75 sm:text-lg">
              The Terahertz Blower is already in the market. So why order from
              us? Because we are not positioning this as a random product you
              buy and start guessing how to use.
            </p>

            <p className="mt-5 text-base leading-8 text-white/75 sm:text-lg">
              You are getting the device, usage guide, 7-day routine, WhatsApp
              setup support, delivery confirmation, and faulty product
              replacement support.
            </p>

            <div className="mt-8">
              <CTAButton variant="secondary" eventName="Difference_CTA_Click">
                Order The Guided Comfort Kit
              </CTAButton>
            </div>
          </div>

          <div className="grid gap-4">
            {[
              "You are not left guessing where to use it.",
              "You are not left guessing how to start.",
              "You are not left wondering if your order is real.",
              "You are not left without support after purchase.",
              "You are not buying only a product — you are buying a guided comfort routine.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white/10 p-5 font-bold leading-7 text-white ring-1 ring-white/10 sm:rounded-3xl"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="rounded-[1.5rem] bg-[#0F2A1D] p-3 shadow-xl sm:rounded-[2rem] sm:p-4">
            <div className="grid aspect-video place-items-center rounded-[1.25rem] bg-black text-center text-white sm:rounded-[1.5rem]">
              <div className="px-6">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#15803D] text-2xl">
                  ▶
                </div>

                <p className="mt-5 text-lg font-black text-[#FEF3C7]">
                  Product Demo Video Placeholder
                </p>

                <p className="mt-2 text-sm leading-6 text-white/70">
                  Add a short 30–90 second video showing real hands using the
                  blower.
                </p>
              </div>
            </div>
          </div>

          <div>
            <Eyebrow>See how simple it is</Eyebrow>

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Switch It On, Direct It To The Area, And Use As Guided
            </h2>

            <div className="mt-6 space-y-4">
              {[
                "Plug it in and turn it on according to the usage instruction.",
                "Start with a comfortable setting. Comfort is the goal.",
                "Direct it around the area disturbing you — waist, back, knees, shoulders, neck, legs, feet, or arms.",
                "Follow the usage guide. Do not overuse it or apply it to open wounds, injured skin, or sensitive areas.",
                "Repeat as part of your comfort routine.",
              ].map((step, index) => (
                <div
                  key={step}
                  className="flex gap-4 rounded-2xl bg-[#F8FBF8] p-4 ring-1 ring-black/5"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#15803D] text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <p className="leading-7 text-slate-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="text-center">
          <Eyebrow>Customer stories</Eyebrow>

          <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Real Buyers. Real Use Cases. Real Home Comfort Stories.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-700 sm:text-lg">
            Here is where you can show how people are using the Terahertz Blower
            for everyday comfort at home.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {salesPageData.testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-[1.5rem] bg-white p-6 shadow-sm ring-1 ring-black/5 sm:rounded-[2rem]"
            >
              <div className="mb-5 grid aspect-video place-items-center rounded-2xl bg-[#DCFCE7] text-center text-sm font-black text-[#166534]">
                Image / Video Testimonial
              </div>

              <p className="text-base leading-8 text-slate-700 sm:text-lg">
                “{item.text}”
              </p>

              <p className="mt-5 text-lg font-black text-[#0F2A1D]">
                {item.name}
              </p>

              <p className="text-sm font-bold text-slate-500">
                {item.location}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-slate-500">
          Results vary from person to person. This product is a wellness comfort
          device and does not replace medical advice or treatment.
        </p>
      </Section>

      <Section className="bg-[#0F2A1D] text-white">
        <div className="text-center">
          <Eyebrow tone="gold">Delivery and trust</Eyebrow>

          <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Real Product. Real Confirmation. Real Delivery Support.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
            We know many people are afraid of ordering health and wellness
            products online. That is why we use a confirmation-first process.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "WhatsApp order confirmation",
            "Product checked before dispatch",
            "Nationwide delivery available",
            "Pay on delivery where available",
            "Usage guidance after purchase",
            "Real support before and after delivery",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white/10 p-6 text-base font-black leading-7 ring-1 ring-white/10 sm:rounded-3xl sm:text-lg"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <CTAButton variant="secondary" eventName="Trust_CTA_Click">
            Fill My Order Details
          </CTAButton>
        </div>
      </Section>

      <Section className="bg-white" id="order-form">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div>
            <Eyebrow>Today’s offer</Eyebrow>

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Here’s Everything You Get With The Home Body Comfort Kit
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-700 sm:text-lg">
              You are not just buying a device. You are getting a complete home
              body-comfort system built to help you use the device properly and
              confidently.
            </p>

            <div className="mt-8 rounded-[1.5rem] bg-[#F8FBF8] p-4 ring-1 ring-black/5 sm:rounded-[2rem] sm:p-5">
              <div className="flex flex-col gap-2 border-b border-green-900/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-500 line-through">
                    Regular value: ₦250,000
                  </p>
                  <p className="mt-1 text-4xl font-black tracking-tight text-[#0F2A1D] sm:text-5xl">
                    ₦180,000
                  </p>
                </div>

                <p className="w-fit rounded-full bg-[#FEF3C7] px-4 py-2 text-sm font-black text-[#92400E]">
                  Today’s Offer
                </p>
              </div>

              <div className="mt-5 grid gap-3">
                {salesPageData.offerItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
                  >
                    <h3 className="font-black text-[#0F2A1D]">
                      ✓ {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {packages.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:rounded-3xl"
                >
                  <h3 className="font-black text-[#0F2A1D]">{item.name}</h3>
                  <p className="mt-2 text-2xl font-black text-[#15803D]">
                    {item.price}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <OrderFormStandard />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-4xl rounded-[1.5rem] border-2 border-[#15803D] bg-white p-5 text-center shadow-sm sm:rounded-[2rem] sm:p-7 lg:p-10">
          <Eyebrow>Your order protection</Eyebrow>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Your Order Is Protected By Our Faulty Product Replacement Support
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
            If your Terahertz Blower arrives faulty or damaged, contact our
            support team within the stated guarantee period and we will guide you
            through the replacement process.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Product checked before dispatch",
              "Support available after delivery",
              "Faulty or damaged product replacement support",
              "Order confirmation before shipping",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-[#F0FDF4] p-4 font-black text-[#166534]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <FAQ
        eyebrow="Before you decide"
        title="Still Wondering If This Is For You?"
        items={salesPageData.objections}
        showCTA={false}
      />

      <FAQ items={salesPageData.faqs} />

      <Section className="bg-[#0F2A1D] pb-28 text-white md:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow tone="gold">Final decision</Eyebrow>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">
            You Can Keep Managing The Same Discomfort The Same Old Way… Or You
            Can Bring Home A Better Comfort Routine Today.
          </h2>

          <div className="mx-auto mt-7 max-w-3xl space-y-5 text-base leading-8 text-white/75 sm:text-lg">
            <p>
              You already know what it feels like to wait until the pain starts
              again.
            </p>

            <p>
              You already know what it feels like to search for tablets, balms,
              hot water, massage, or anything that can help.
            </p>

            <p>
              So the question is simple: do you want to keep depending on the
              same temporary routine, or do you want a reusable home-use wellness
              device with a guide and support?
            </p>
          </div>

          <div className="mt-9 flex justify-center">
            <CTAButton variant="secondary" eventName="Final_CTA_Click">
              Order Now — Pay When It Arrives
            </CTAButton>
          </div>

          <div className="mt-9 rounded-[1.5rem] bg-white/10 p-5 text-left ring-1 ring-white/10 sm:rounded-[2rem] sm:p-6">
            <h3 className="text-3xl font-black">P.S.</h3>

            <p className="mt-4 text-base leading-8 text-white/75 sm:text-lg">
              The worst thing is not just the pain. It is slowly accepting that
              pain should control how you sleep, move, work, and live. With the
              Terahertz Blower Home Body Comfort Kit, you get the device, usage
              guide, 7-day guided plan, WhatsApp support, nationwide delivery
              support, and faulty product replacement protection.
            </p>

            <p className="mt-4 text-base font-black leading-8 text-[#FEF3C7] sm:text-lg">
              Click the button above to order now and bring soothing body comfort
              closer to home.
            </p>
          </div>
        </div>
      </Section>

      <footer className="bg-[#06170F] px-4 py-8 pb-24 text-white md:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} Emesol Wellness. All rights reserved.</p>
          <p>
            Wellness comfort device. Not a replacement for medical diagnosis,
            advice, or treatment.
          </p>
        </div>
      </footer>
    </main>
  );
}
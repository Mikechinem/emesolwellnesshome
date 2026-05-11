import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#F8FBF8] px-4 py-20">
      <section className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-center shadow-sm">
        <p className="mb-3 text-sm font-bold uppercase tracking-wide text-[#1F8A4C]">
          Order received
        </p>

        <h1 className="text-3xl font-black tracking-tight text-[#102A1E] md:text-5xl">
          Thank you. We have received your Terahertz Blower order.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-700">
          Our support team will contact you on WhatsApp or phone to confirm your order,
          delivery details, and payment option.
        </p>

        <Link
          href="/terahertz-blower"
          className="mt-8 inline-flex rounded-full bg-[#1F8A4C] px-7 py-4 font-bold text-white"
        >
          Back to Sales Page
        </Link>
      </section>
    </main>
  );
}

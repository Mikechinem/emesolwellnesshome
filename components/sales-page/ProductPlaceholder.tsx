export function ProductPlaceholder() {
  return (
    <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[1.5rem] bg-white p-3 shadow-xl ring-1 ring-black/5 sm:max-w-md sm:rounded-[2rem] sm:p-4 lg:max-w-none">
      <div className="absolute right-4 top-4 rounded-full bg-[#FEF3C7] px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-[#92400E] sm:right-6 sm:top-6 sm:px-4 sm:py-2 sm:text-xs">
        Home Comfort Kit
      </div>

      <div className="grid aspect-[4/4.6] place-items-center rounded-[1.25rem] bg-gradient-to-br from-[#DCFCE7] via-[#F8FBF8] to-white p-5 text-center sm:aspect-[4/5] sm:rounded-[1.5rem] sm:p-8">
        <div>
          <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-[#15803D] text-4xl text-white shadow-xl sm:h-28 sm:w-28 sm:text-5xl">
            ✦
          </div>

          <h3 className="text-2xl font-black text-[#0F2A1D] sm:text-3xl">
            Terahertz Blower
          </h3>

          <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-600">
            Replace this placeholder with your real product image or hero video.
          </p>

          <div className="mt-5 rounded-2xl bg-white p-4 text-left shadow-sm">
            <p className="text-sm font-black text-[#15803D]">Includes:</p>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Device + Usage Guide + WhatsApp Support + Delivery Confirmation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
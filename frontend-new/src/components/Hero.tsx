export const Hero = () => {
  return (
    <div className="flex my-16 flex-col items-center">
      <div className="flex items-center justify-between gap-1 rounded-full border text-gray-600 border-slate-400 bg-slate-200 px-2 py-0.5 tracking-normal text-sm transition-all duration-200 hover:bg-slate-300 hover:border-slate-400 hover:shadow-sm cursor-pointer">
        <button>Every Payment, One Tap Away</button>
        <svg width={16} height={16} fill="none">
          <path
            stroke="#1E1F25"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-opacity=".5"
            stroke-width="1.25"
            d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"
          ></path>
        </svg>
      </div>

      <div>
        <h1 className="text-7xl mx-auto text-center mt-16 font-normal tracking-tight text-gray-800">
          Simple Payments.
          <br /> Smarter Living.
        </h1>
        <p className="max-w-2xl mx-auto mt-6 text-gray-500 text-center text-balance tracking-tight">
          Pay, receive, and track every transaction with ease from one secure
          platform. Experience fast payments backed by advanced security you can
          trust
        </p>
      </div>

      <div className="flex items-center mt-10 gap-2">
        <button className="bg-[#2579F4] text-white font-bold px-4 py-2 rounded-lg shadow-lg text-shadow-md tracking-wide cursor-pointer hover:text-2xl duration-300">Sign Up</button>
        <button className="font-medium px-4 py-2 rounded-lg   tracking-wide cursor-pointer text-neutral-600 hover:text-2xl duration-300">Login &rarr;</button>
      </div>
      <p className="mx-auto max-w-1xl text-sm text-neutral-500 tracking-tight text-center mt-4">Only available for users in India at the moment</p>
    </div>
  );
};

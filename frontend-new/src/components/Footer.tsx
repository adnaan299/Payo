
export const Footer = () => {
  return (
    <footer className="py-15 mt-10">
      <div className="mx-auto max-w-7xl px-4 flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl font-semibold text-neutral-800">
          Simplifying payments for businesses and individuals.
        </h2>

        <span className="text-sm text-neutral-500">
          © {new Date().getFullYear()} Payo. All rights reserved.
        </span>
      </div>
    </footer>

  )
}

import heroImage from '../assets/hero-ui-v6.png'

export const HeroImage = () => {
  return (
    <div className="flex items-center flex-col max-w-7xl mx-auto">
      <img
        src={heroImage}
        alt="hero-image"
        className="mt-4 max-w-5xl border rounded-xl object-cover object-top-left w-full border-neutral-300 shadow-md mask-b-from-10% to-35%"
      />
    </div>
  );
  

}

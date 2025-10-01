import heroImage from "@/assets/hero-pizza.jpg";

export const Hero = () => {
  return (
    <section className="relative h-[500px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
        }}
      />
      <div className="container relative flex h-full flex-col items-center justify-center text-center">
        <h2 className="mb-4 text-5xl font-bold text-white md:text-6xl lg:text-7xl">
          Fresh, Hot & Delicious
        </h2>
        <p className="mb-8 max-w-2xl text-xl text-white/90 md:text-2xl">
          Authentic wood-fired pizzas made with love and the finest ingredients
        </p>
        <a href="#menu">
          <button className="rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl">
            Order Now
          </button>
        </a>
      </div>
    </section>
  );
};

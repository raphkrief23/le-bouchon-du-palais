import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const placeholders = [
  { label: "La salle", color: "bg-primary/20" },
  { label: "Nos pizze", color: "bg-terracotta/20" },
  { label: "La terrasse", color: "bg-accent/20" },
  { label: "En cuisine", color: "bg-primary/10" },
  { label: "Les vins", color: "bg-terracotta/10" },
  { label: "L'ambiance", color: "bg-accent/10" },
];

const GallerySection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-body mb-4">
            Galerie
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-card-foreground">
            Un avant-goût de l'expérience
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {placeholders.map((item, i) => (
            <GalleryItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryItem = ({ item, index }: { item: typeof placeholders[0]; index: number }) => {
  const { ref, isVisible } = useScrollReveal(0.05);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden aspect-square ${item.color} flex items-center justify-center cursor-pointer
        transition-all duration-700 hover:shadow-lg ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="text-center transition-transform duration-500 group-hover:scale-110">
        <svg className="w-10 h-10 mx-auto mb-3 text-muted-foreground/40 transition-colors duration-300 group-hover:text-primary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="font-body text-sm text-muted-foreground/60 tracking-wide group-hover:text-foreground/70 transition-colors duration-300">
          {item.label}
        </span>
      </div>
    </div>
  );
};

export default GallerySection;

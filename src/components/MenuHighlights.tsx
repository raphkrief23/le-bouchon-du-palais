import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const categories = [
  {
    title: "Entrées",
    items: [
      { name: "6 gros escargots dans leurs coquilles", price: "None" },
      { name: "Duo d'Œufs en meurette", price: "None" },
      { name: "Terrine maison", price: "None" },
      { name: "Croustillants à l'Époisses", price: "None" },
      { name: "Salade paysanne", price: "None" },
    ],
  },
  {
    title: "Les Plats",
    items: [
      { name: "Camembert frit et sa confiture de myrtille", price: "None" },
      { name: "Le poulet façon Madame Gaston Gérard", price: "None" },
      { name: "Coq au vin à l'ancienne", price: "None" },
      { name: "Tête de veau et sa sauce gribiche", price: "None" },
      { name: "Gras Double à la lyonnaise", price: "None" },
      { name: "Poisson rôti sauce citron Yuzu, miel et épices", price: "None" },
      { name: "Authentique andouillette de veau « Bobosse »", price: "None" },
    ],
  },
];

const MenuCategory = ({ cat, index }: { cat: typeof categories[0]; index: number }) => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <h3 className="font-heading text-xl text-center text-foreground mb-8 tracking-wide italic">
        {cat.title}
      </h3>
      <div className="space-y-6">
        {cat.items.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-baseline gap-4 group cursor-default"
          >
            <div className="flex-1">
              <p className="font-body font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                {item.name}
              </p>
            </div>
            {item.price && (
              <span className="font-heading text-primary text-lg shrink-0 group-hover:text-terracotta transition-colors duration-300">
                {item.price} €
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="w-12 h-px bg-border mx-auto mt-8" />
    </div>
  );
};

const MenuHighlights = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-body mb-4">
            La Carte
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            Notre Menu
          </h2>
          <p className="text-muted-foreground font-light text-sm">
            Cuisine française · Déjeuner & Dîner · Fait maison
          </p>
        </div>
        <div className="space-y-14">
          {categories.map((cat, i) => (
            <MenuCategory key={cat.title + i} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;

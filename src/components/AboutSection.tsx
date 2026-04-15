import kitchenFlambe from "@/assets/kitchen-flambe.png";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const AboutSection = () => {
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div
          ref={textRef}
          className={`transition-all duration-1000 ${textVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-body mb-4">
            Notre Histoire
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-8 leading-snug">
            La passion de la cuisine française
          </h2>
          <div className="space-y-4 text-muted-foreground font-light leading-relaxed">
            <p>
              Au cœur vibrant de Dijon, Le Bouchon Du Palais, au 4 Rue Bouhier, vous ouvre ses portes pour une escale gourmande inoubliable. Poussez notre seuil et découvrez un lieu où l'authenticité et la chaleur sont les maîtres mots. Ici, la passion de la gastronomie s'exprime dans chaque assiette.

Notre cuisine, généreuse et ancrée dans le terroir bourguignon, sublime les produits frais avec respect et savoir-faire. Chaque plat est une invitation à redécouvrir les saveurs vraies, préparées avec amour. L'ambiance conviviale et le cadre chaleureux font de chaque repas un moment de partage, teinté de rires et de bonne humeur. Laissez-vous charmer par l'âme de ce bouchon, où l'amour du bien-manger est une philosophie. Venez vivre l'expérience Le Bouchon Du Palais.
            </p>
          </div>
        </div>
        <div
          ref={imgRef}
          className={`relative transition-all duration-1000 delay-200 ${imgVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
        >
          <div className="overflow-hidden group">
            <img
              src={kitchenFlambe}
              alt="Notre cuisine"
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              width={800}
              height={500}
            />
          </div>
          <div className="absolute -bottom-4 -left-4 w-full h-full border border-accent -z-10" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

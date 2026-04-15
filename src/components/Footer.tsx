const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-heading text-2xl text-foreground mb-4">Le Bouchon Du Palais</p>
        <p className="text-muted-foreground text-sm font-light mb-2">
          4 Rue Bouhier, 21000 Dijon
        </p>
        <a href="tel:+33380301998" className="text-muted-foreground text-sm font-light hover:text-foreground transition-colors">
          +33 3 80 30 19 98
        </a>
        <div className="w-8 h-px bg-border mx-auto my-6" />
        <p className="text-muted-foreground text-xs font-light">
          © {new Date().getFullYear()} Le Bouchon Du Palais. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

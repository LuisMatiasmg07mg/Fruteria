export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-logo"><span>La</span> Frutería</p>
          <p className="footer-text">Frutas y verduras seleccionadas cada día.</p>
        </div>
        <p className="footer-text">© {new Date().getFullYear()} La Frutería · Sitio por LMMG</p>
      </div>
    </footer>
  );
}

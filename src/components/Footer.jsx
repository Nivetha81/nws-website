import { brand, contact, nav } from "../data/siteConfig";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div><strong>{brand.name}</strong><p>{brand.tagline}</p></div>
        <nav aria-label="Footer">{nav.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
        <p className="small-text">© {brand.year} {brand.name}. <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      </div>
    </footer>
  );
}

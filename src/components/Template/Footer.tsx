import { getContent } from '@/lib/content';
import fallback from '@/data/contact';

const Footer = async () => {
  const links = await getContent('contact', fallback);

  return (
    <footer className="site-footer">
      <div className="container">
        <ul>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.link}>{l.link.startsWith('mailto:') ? l.link.slice('mailto:'.length) : l.label}</a>
            </li>
          ))}
        </ul>
        <p>Originally based on a site by <a href="https://github.com/mldangelo/personal-site">Michael D&apos;Angelo</a></p>
      </div>
    </footer>
  );
};

export default Footer;

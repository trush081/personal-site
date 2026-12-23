import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import Route from '@/components/Climb/Route';
import CopyEmail from '@/components/Contact/CopyEmail';
import icons from '@/components/Contact/icons';
import Main from '@/components/Template/Main';
import { getContent } from '@/lib/content';
import defaultLinks from '@/data/contact';
import defaultPage from '@/data/contact-page';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Trenton Rush via email @ trush081@gmail.com',
};

const Contact = async () => {
  const [page, links] = await Promise.all([
    getContent('contact-page', defaultPage),
    getContent('contact', defaultLinks),
  ]);
  const email = links.find((l) => l.link.startsWith('mailto:'))?.link.slice('mailto:'.length);
  // The email address gets its own line above, so the route is for everything else.
  const others = links.filter((l) => !l.link.startsWith('mailto:') && icons[l.icon]);

  return (
    <Main title="Contact" id="contact" fullWidth>
      <section className="band contact-wall wall wall-coral">
        <div className="container">
          <div className="contact-lead">
            <h2><span>{page.heading}</span></h2>
            {page.text && <p><span>{page.text}</span></p>}
            {email && (
              <div className="contact-email">
                <a href={`mailto:${email}`}>{email}</a>
                <CopyEmail email={email} />
              </div>
            )}
          </div>
          {others.length > 0 && (
            <Route
              stops={others.map(({ label, link, icon }) => ({
                key: label,
                icon: <FontAwesomeIcon icon={icons[icon]} />,
                body: <a href={link}>{label}</a>,
              }))}
            />
          )}
        </div>
      </section>
    </Main>
  );
};

export default Contact;

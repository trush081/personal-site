import type { Metadata } from 'next';

import Main from '@/components/Template/Main';
import EmailLink from '@/components/Contact/EmailLink';
import ContactIcons from '@/components/Contact/ContactIcons';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Trenton Rush via email @ trush081@gmail.com',
};

const Contact = () => (
  <Main title="Contact" id="contact">
    <p>Feel free to get in touch. You can email me at:</p>
    <EmailLink />
    <ContactIcons />
  </Main>
);

export default Contact;

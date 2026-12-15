import { Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Profile } from '../../types';
import { SocialIcon } from '../icons/SocialIcon';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import styles from './Contact.module.css';

interface ContactProps {
  profile: Profile;
}

/**
 * The form opens the visitor's email client with the message pre-filled, so it
 * works on any static host. Swap `handleSubmit` for a form service if preferred.
 */
export function Contact({ profile }: ContactProps) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <Section id="contact" title="Contact" subtitle="Let’s build something together">
      <div className={styles.layout}>
        <div className={styles.info}>
          <p className={styles.lead}>
            Have an opportunity, a project idea or just want to talk music and code? My inbox is
            always open.
          </p>
          <ul className={styles.methods}>
            <li>
              <a href={`mailto:${profile.email}`} className={styles.method}>
                <span className={styles.methodIcon}>
                  <Mail size={20} aria-hidden />
                </span>
                <span>
                  <span className={styles.methodLabel}>Email</span>
                  <span className={styles.methodValue}>{profile.email}</span>
                </span>
              </a>
            </li>
            <li className={styles.method}>
              <span className={styles.methodIcon}>
                <MapPin size={20} aria-hidden />
              </span>
              <span>
                <span className={styles.methodLabel}>Location</span>
                <span className={styles.methodValue}>{profile.location}</span>
              </span>
            </li>
            {profile.socials.slice(0, 2).map((social) => (
              <li key={social.platform}>
                <a
                  href={social.url}
                  className={styles.method}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={styles.methodIcon}>
                    <SocialIcon platform={social.platform} />
                  </span>
                  <span>
                    <span className={styles.methodLabel}>{social.label}</span>
                    <span className={styles.methodValue}>
                      {social.url.replace(/^https?:\/\/(www\.)?/, '')}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={5} required />
          </div>
          <Button type="submit" variant="accent" icon={<Send aria-hidden />}>
            Send message
          </Button>
          <p className={styles.status} role="status">
            {sent && 'Your email app should open with the message ready to send.'}
          </p>
        </form>
      </div>
    </Section>
  );
}

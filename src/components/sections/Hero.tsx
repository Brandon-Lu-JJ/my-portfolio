import { BadgeCheck, MapPin } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Profile } from '../../types';
import { SocialIcon } from '../icons/SocialIcon';
import { MaskedText } from '../ui/MaskedText';
import { Button } from '../ui/Button';
import { PlayButton } from '../ui/PlayButton';
import styles from './Hero.module.css';

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="home"
      className={styles.hero}
      aria-labelledby="hero-title"
      style={{ '--hero-color': profile.heroColor } as CSSProperties}
    >
      <div className={styles.banner}>
        <img
          src={profile.avatar}
          alt={`Portrait of ${profile.name}`}
          className={styles.avatar}
          width={232}
          height={232}
        />
        <div className={styles.intro}>
          <p className={styles.status}>
            <BadgeCheck className={styles.statusIcon} aria-hidden />
            {profile.status}
          </p>
          <h1 id="hero-title" className={styles.name}>
            <MaskedText text={profile.name} delay={120} stagger={42} />
          </h1>
          <p className={styles.meta}>
            <span>{profile.role}</span>
            <span aria-hidden>•</span>
            <span className={styles.location}>
              <MapPin size={16} aria-hidden />
              {profile.location}
            </span>
          </p>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.bio}>{profile.shortBio}</p>
        <div className={styles.actions}>
          <PlayButton href="#projects" label="Explore my projects" size="lg" />
          <Button href="#contact" variant="outline">
            Contact me
          </Button>
          <ul className={styles.socials} aria-label="Social profiles">
            {profile.socials.slice(0, 2).map((social) => (
              <li key={social.platform}>
                <a
                  href={social.url}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon platform={social.platform} size={22} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

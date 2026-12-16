import type { ReactNode } from 'react';
import { BookOpen, Check, Gamepad2, Info, UserRound, Wrench } from 'lucide-react';
import { TagList } from '../ui/TagList';
import type { Game } from '../../data/game';
import { GAME_MEDIA } from '../../data/game';
import styles from './GameDetails.module.css';

interface GameDetailsProps {
  game: Game;
}

interface InfoCardProps {
  id?: string;
  icon: ReactNode;
  title: string;
  wide?: boolean;
  children: ReactNode;
}

function InfoCard({ id, icon, title, wide, children }: InfoCardProps) {
  return (
    <article id={id} className={`${styles.card} ${wide ? styles.wide : ''}`}>
      <header className={styles.cardHeader}>
        <span className={styles.cardIcon} aria-hidden>
          {icon}
        </span>
        <h4 className={styles.cardTitle}>{title}</h4>
      </header>
      {children}
    </article>
  );
}

/** Spotify-style info cards: overview, story, mechanics, tools and role. */
export function GameDetails({ game }: GameDetailsProps) {
  return (
    <div className={styles.grid}>
      <InfoCard icon={<Info />} title="Title & details">
        <div className={styles.overview}>
          <img
            src={GAME_MEDIA.cover}
            alt={`${game.title} cover art`}
            className={styles.thumb}
            width={160}
            height={160}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.overviewText}>
            <p className={styles.gameTitle}>{game.title}</p>
            <p className={styles.muted}>{game.tagline}</p>
          </div>
        </div>
        <dl className={styles.facts}>
          {game.details.map((detail) => (
            <div key={detail.label} className={styles.fact}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      </InfoCard>

      <InfoCard id="game-about" icon={<BookOpen />} title="Description & storyline">
        <p className={styles.lead}>{game.summary}</p>
        {game.story.map((paragraph) => (
          <p key={paragraph} className={styles.muted}>
            {paragraph}
          </p>
        ))}
      </InfoCard>

      <InfoCard icon={<Gamepad2 />} title="Gameplay & features">
        <ol className={styles.features}>
          {game.features.map((feature, index) => (
            <li key={feature.title} className={styles.feature}>
              <span className={styles.featureIndex} aria-hidden>
                {index + 1}
              </span>
              <div>
                <p className={styles.featureTitle}>{feature.title}</p>
                <p className={styles.muted}>{feature.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </InfoCard>

      <InfoCard icon={<Wrench />} title="Tools & technologies">
        <p className={styles.muted}>What the game was built, packaged and promoted with.</p>
        <TagList tags={game.tools} label="Tools and technologies" />
      </InfoCard>

      <InfoCard icon={<UserRound />} title="My role & contributions" wide>
        <p className={styles.role}>{game.role}</p>
        <ul className={styles.contributions}>
          {game.contributions.map((item) => (
            <li key={item}>
              <Check size={16} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </InfoCard>
    </div>
  );
}

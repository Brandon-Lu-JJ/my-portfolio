import type { ReactNode } from 'react';
import { BookOpen, Check, Gamepad2, Info, UserRound, Wrench } from 'lucide-react';
import { TagList } from '../ui/TagList';
import type { Game } from '../../data/game';
import { GAME_MEDIA } from '../../data/game';
import styles from './GameDetails.module.css';

export type DetailSectionId = 'details' | 'story' | 'features' | 'tools' | 'role';

export interface DetailSection {
  id: DetailSectionId;
  title: string;
  icon: ReactNode;
  content: ReactNode;
}

/** Overview, story, mechanics, tools and role. Each section is shown as one tab of the project panel. */
export function getDetailSections(game: Game): DetailSection[] {
  return [
    {
      id: 'details',
      title: 'Title & details',
      icon: <Info />,
      content: (
        <>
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
        </>
      ),
    },
    {
      id: 'story',
      title: 'Description & storyline',
      icon: <BookOpen />,
      content: (
        <>
          <p className={styles.lead}>{game.summary}</p>
          {game.story.map((paragraph) => (
            <p key={paragraph} className={styles.muted}>
              {paragraph}
            </p>
          ))}
        </>
      ),
    },
    {
      id: 'features',
      title: 'Gameplay & features',
      icon: <Gamepad2 />,
      content: (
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
      ),
    },
    {
      id: 'tools',
      title: 'Tools & technologies',
      icon: <Wrench />,
      content: (
        <>
          <p className={styles.muted}>What the game was built, packaged and promoted with.</p>
          <TagList tags={game.tools} label="Tools and technologies" />
        </>
      ),
    },
    {
      id: 'role',
      title: 'My role & contributions',
      icon: <UserRound />,
      content: (
        <>
          <p className={styles.role}>{game.role}</p>
          <ul className={styles.contributions}>
            {game.contributions.map((item) => (
              <li key={item}>
                <Check size={16} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </>
      ),
    },
  ];
}

/** Wrapper that gives a section's content consistent spacing. */
export function DetailBody({ children }: { children: ReactNode }) {
  return <div className={styles.stack}>{children}</div>;
}

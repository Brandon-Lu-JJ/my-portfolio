import { Music } from 'lucide-react';
import type { Song } from '../../types';
import { Section } from '../layout/Section';
import { TrackList } from '../ui/TrackList';

interface TopSongsProps {
  songs: Song[];
}

export function TopSongs({ songs }: TopSongsProps) {
  return (
    <Section id="top-songs" title="My Top Songs" subtitle="On repeat this month">
      <TrackList
        label="My top songs"
        titleHeading="Title"
        detailHeading="Album"
        trailingHeading="Duration"
        trailingIsDuration
        tracks={songs.map((song) => ({
          id: song.id,
          title: song.title,
          subtitle: song.artist,
          detail: song.album,
          trailing: song.duration,
          palette: song.palette,
          icon: <Music />,
        }))}
      />
    </Section>
  );
}

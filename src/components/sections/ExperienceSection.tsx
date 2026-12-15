import { Briefcase } from 'lucide-react';
import type { Experience } from '../../types';
import { Section } from '../layout/Section';
import { TrackList } from '../ui/TrackList';

interface ExperienceSectionProps {
  experience: Experience[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <Section id="experience" title="Work Experience">
      <TrackList
        label="Work experience"
        titleHeading="Role"
        detailHeading="Type"
        trailingHeading="Period"
        tracks={experience.map((job) => ({
          id: job.id,
          title: job.role,
          subtitle: job.company,
          description: job.description,
          detail: `${job.type} · ${job.location}`,
          trailing: job.period,
          palette: job.palette,
          icon: <Briefcase />,
        }))}
      />
    </Section>
  );
}

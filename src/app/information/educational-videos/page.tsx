import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';

import { videos } from '@/lib/videos';

export const metadata: Metadata = {
  title: "Oral Surgery Educational Videos",
  description: "Informed consent presentation videos that explain the oral surgery procedures we offer.",
};

const EducationalVideos = () => {
  return (
    <PageShell
      q="S"
      label="Patient education"
      title="Oral Surgery Educational Videos"
      after={
        <ul className="mt-12 grid max-w-[720px] border-t border-[var(--line)]">
          {videos.map((video) => (
            <li key={video.title} className="border-b border-[var(--line)]">
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 text-[19px] font-medium hover:text-[var(--maroon)]"
              >
                {video.title}
                <span className="shrink-0 text-[14px] font-semibold text-[var(--teal-strong)] group-hover:text-[var(--maroon)]">
                  Watch on YouTube <span aria-hidden="true">&rarr;</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      }
    >
      <h2>Informed Consent Presentations</h2>
      <p>
        Our oral surgery videos are designed to enhance your understanding of the various oral surgery procedures we
        offer. Simply select a specific video that piques your interest, allowing you to delve deeper into our
        comprehensive collection.
      </p>
    </PageShell>
  );
};

export default EducationalVideos;

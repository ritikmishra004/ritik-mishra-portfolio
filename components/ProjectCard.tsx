import Link from 'next/link';
import { ArrowUpRight, Terminal } from 'lucide-react';
import type { Project } from '@/data/projects';
import { ProjectLinks } from './ProjectLinks';
import { TechStack } from './TechStack';
import { ProjectVisual } from './SystemVisual';
import { ProjectScreenshotPreview, ProjectScreenshotTeaser } from './ProjectScreenshots';

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const screenshotCount = project.screenshots?.length ?? 0;

  return (
    <article
      className={`group relative flex ${
        project.category === 'Machine Learning' ? 'h-full' : ''
      } flex-col rounded-2xl border border-line bg-panel p-5 shadow-panel transition duration-300 hover:-translate-y-1 hover:border-line-strong ${
        priority ? 'md:min-h-[31rem] md:p-8' : project.featured ? 'md:min-h-[27rem]' : 'min-h-[18rem]'
      }`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-medium uppercase tracking-[.16em] text-muted">
        <span>{project.eyebrow}</span>
        <div className="flex items-center gap-2">
          {project.requiresLocalSetup && (
            <span className="inline-flex items-center gap-1 rounded-full border border-signal/30 bg-signal/[.06] px-2.5 py-0.5 text-[10px] tracking-[.12em] text-signal">
              <Terminal size={11} aria-hidden="true" />
              Local Setup
            </span>
          )}
          <span className="text-signal">{project.category}</span>
        </div>
      </div>

      <h3 className="font-display text-2xl font-medium tracking-tight text-white">{project.title}</h3>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted">{project.summary}</p>

      {project.featured && (
        <div className="mt-6 space-y-3">
          <ProjectVisual project={project} />
          {priority && screenshotCount > 1 ? (
            <ProjectScreenshotTeaser project={project} />
          ) : (
            project.screenshots?.[0] && (
              <ProjectScreenshotPreview screenshot={project.screenshots[0]} screenshots={project.screenshots} />
            )
          )}
        </div>
      )}

      <div className="mt-5">
        <TechStack items={project.stack} />
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
        <ProjectLinks links={project.links} compact />
        <Link href={`/projects/${project.slug}`} className="button-secondary">
          <ArrowUpRight size={14} aria-hidden="true" />
          Case Study
        </Link>
      </div>
    </article>
  );
}

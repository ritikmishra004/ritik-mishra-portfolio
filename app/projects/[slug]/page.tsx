import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlertTriangle, Box, CheckCircle2 } from 'lucide-react';
import { profile, siteConfig } from '@/data/profile';
import { getCanonicalProjectSlug, getProject, primaryAliasMap, projects } from '@/data/projects';
import { Navbar } from '@/components/Navbar';
import { ProjectHero } from '@/components/ProjectHero';
import { ProjectLinks } from '@/components/ProjectLinks';
import { CaseStudy } from '@/components/CaseStudy';
import { ProjectVisual } from '@/components/SystemVisual';
import { ProjectScreenshotShowcase } from '@/components/ProjectScreenshots';

export function generateStaticParams() {
  return [
    ...projects.map(({ slug }) => ({ slug })),
    ...Object.keys(primaryAliasMap).map((slug) => ({ slug }))
  ];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};

  const canonicalSlug = getCanonicalProjectSlug(params.slug);
  const canonicalPath = `/projects/${canonicalSlug}`;
  const canonicalUrl = `${siteConfig.url}${canonicalPath}`;
  const pageTitle = `${project.title} — ${profile.name}`;
  const primaryScreenshot = project.screenshots?.[0];
  const ogImage = primaryScreenshot
    ? { url: primaryScreenshot.src, alt: primaryScreenshot.alt }
    : {
        url: siteConfig.ogImage.url,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: pageTitle
      };

  return {
    title: pageTitle,
    description: project.summary,
    alternates: {
      canonical: canonicalPath
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      siteName: `${profile.name} Portfolio`,
      title: pageTitle,
      description: project.summary,
      images: [ogImage]
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: project.summary,
      images: [ogImage.url]
    }
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const hasMultiScreenshots = (project.screenshots?.length ?? 0) > 4;
  const showVisual = project.featured || project.metrics.length > 0;

  return (
    <main>
      <Navbar />
      <div className="shell">
        <ProjectHero project={project} />
        <div className={`py-10 ${project.category === 'Machine Learning' ? 'project-detail--compact' : ''}`}>
          {project.screenshots && project.screenshots.length > 0 && (
            <div id="screenshots" className="scroll-mt-24">
              {hasMultiScreenshots && (
                <div className="mb-4 flex items-center justify-between">
                  <p className="eyebrow">PROJECT SCREENSHOTS</p>
                  <span className="text-xs text-muted">{project.screenshots.length} verified screens</span>
                </div>
              )}
              <ProjectScreenshotShowcase screenshots={project.screenshots} />
            </div>
          )}

          {showVisual && (
            <div className={`${project.screenshots?.length ? 'mt-12' : ''} max-w-4xl`}>
              <ProjectVisual project={project} />
            </div>
          )}

          {project.metrics.length > 0 && (
            <div className="mt-5 grid max-w-4xl gap-3 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-line bg-panel p-4">
                  <strong className="font-display text-2xl text-white">{metric.value}</strong>
                  <p className="mt-1 text-xs text-muted">{metric.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8">
            <ProjectLinks links={project.links} />
          </div>

          {project.executionNote && (
            <aside className="mt-10 flex gap-4 rounded-xl border border-signal/30 bg-signal/[.06] p-5" aria-label="Execution note">
              <AlertTriangle className="mt-0.5 shrink-0 text-signal" size={19} />
              <p className="theme-detail-text text-sm leading-6">{project.executionNote}</p>
            </aside>
          )}

          {project.problem && (
            <CaseStudy label="Problem">
              <p>{project.problem}</p>
            </CaseStudy>
          )}

          {project.solution && (
            <CaseStudy label="Approach">
              <p>{project.solution}</p>
            </CaseStudy>
          )}

          <CaseStudy label="Architecture">
            <div className="grid gap-3 sm:grid-cols-2">
              {project.architecture.map((part, index) => (
                <div
                  key={part}
                  className="theme-detail-text flex items-center gap-3 rounded-lg border border-line bg-panel px-4 py-4 text-sm"
                >
                  <Box size={16} className="text-signal" aria-hidden="true" />
                  <span className="text-muted">{String(index + 1).padStart(2, '0')}</span>
                  {part}
                </div>
              ))}
            </div>
          </CaseStudy>

          {project.features.length > 0 && (
            <CaseStudy label="Capabilities">
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="theme-detail-text rounded-lg border border-line bg-panel px-4 py-3 text-sm">
                    {feature}
                  </li>
                ))}
              </ul>
            </CaseStudy>
          )}

          {project.caseStudy.map((section) => (
            <CaseStudy key={section.label} label={section.label}>
              <p>{section.content}</p>
            </CaseStudy>
          ))}

          {project.outcome && (
            <CaseStudy label="Outcome">
              <p className="flex gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-signal" size={17} aria-hidden="true" />
                {project.outcome}
              </p>
            </CaseStudy>
          )}
        </div>
      </div>
    </main>
  );
}

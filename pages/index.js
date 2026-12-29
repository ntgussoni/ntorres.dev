/* eslint-disable jsx-a11y/anchor-is-valid */
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import profilePic from '../public/avatar.png';
import driftIcon from '../public/projects/drift/icon.png';
import bedtimefableIcon from '../public/projects/showcase/bedtimefable-icon.png';
import socialrobotIcon from '../public/projects/showcase/socialrobot-icon.png';
import rachetIcon from '../public/projects/showcase/rachet-icon.png';
import atlasUruguayIcon from '../public/projects/showcase/atlas-uruguay-icon.png';
import sousoIcon from '../public/projects/showcase/souso-icon.png';
import { getContributions, GITHUB_REVALIDATE_SECONDS } from '../components/github';
import { getPostSummary } from '../components/get-post';
import { BlogPostList } from '../components/BlogPostList';
import { RecentContributions } from '../components/RecentContributions';
import { ContributionGraph } from '../components/ContributionGraph';
import SeriesHighlight from '../components/SeriesHighlight';
import SocialRobotBanner from '../components/SocialRobotBanner';
import { sortPosts } from '../lib/sort-posts';
import { externalLinkProps } from '../lib/links';
import { siteDefaults } from '../lib/site';

const fs = require('fs');

const showcaseProjects = [
  {
    name: 'Drift',
    description: 'One word at a time. Sleep science from SFU.',
    href: 'https://cognitiveshuffle.app',
    image: driftIcon,
    external: true,
  },
  {
    name: 'Souso',
    description:
      'Your sous chef — weekly meal plans and a ready-to-order grocery basket.',
    href: 'https://souso.app',
    image: sousoIcon,
    external: true,
  },
  {
    name: 'BedtimeFable',
    description: 'Calming sleep stories for adults — narration and gentle music.',
    href: 'https://bedtimefable.com',
    image: bedtimefableIcon,
    external: true,
  },
  {
    name: 'SocialRobot',
    description: 'Create, schedule, and grow across every social platform.',
    href: 'https://socialrobot.io',
    image: socialrobotIcon,
    external: true,
  },
  {
    name: 'Rachet',
    description:
      'Customer journeys for AI agents. Your agent writes them, Temporal keeps them running.',
    href: 'https://rachet.dev',
    image: rachetIcon,
    external: true,
  },
  {
    name: 'Atlas Uruguay',
    description:
      "Uruguay's open data on one map: safety, services, population, and transit.",
    href: 'https://atlas-uruguay.vercel.app',
    image: atlasUruguayIcon,
    external: true,
  },
];

function ProjectCard({ name, description, href, image, external }) {
  const className =
    'group flex w-full flex-col rounded-xl border border-neutral-200 bg-white p-5 transition-shadow hover:shadow-md';

  const content = (
    <>
      <div className="relative mb-4 h-24 w-24">
        <Image src={image} alt={name} fill className="object-contain" sizes="96px" />
      </div>
      <h3 className="mb-1 text-base font-semibold text-neutral-900 group-hover:text-neutral-600">
        {name}
      </h3>
      <p className="text-sm leading-relaxed text-neutral-600">{description}</p>
    </>
  );

  if (external) {
    return (
      <a href={href} {...externalLinkProps(href)} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export default function Home({ githubData, posts, seriesHighlight }) {
  return (
    <Layout
      wide
      description={
        githubData?.bio ||
        'Fullstack Engineer // Robotics // Drones. Building software that makes an impact.'
      }
      path="/"
    >
      <div className="mb-12 flex flex-col items-start gap-6 border-b border-neutral-200 pb-12 sm:mb-16 sm:gap-8 sm:pb-16 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <h1 className="mb-4 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
            Nicolás Torres
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-600">
            {githubData?.bio ||
              'AI / Full Stack engineer building software that makes an impact.'}
          </p>
          <ContributionGraph
            calendar={
              githubData?.contributionsCollection?.contributionCalendar
            }
          />
        </div>
        <div className="shrink-0">
          <Image
            src={profilePic}
            alt="Nicolás Torres"
            width={160}
            height={160}
            className="h-28 w-28 rounded-full md:h-40 md:w-40"
          />
        </div>
      </div>

      <SocialRobotBanner variant="hero" />

      {seriesHighlight && (
        <SeriesHighlight
          seriesName="Loop Engineering"
          folderName={seriesHighlight.folderName}
          post={seriesHighlight.post}
          totalParts={seriesHighlight.totalParts}
        />
      )}

      <div className="mb-8 flex items-end justify-between border-b border-neutral-200 pb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Latest posts
        </h2>
        <Link
          href="/blog"
          className="text-sm text-neutral-600 transition-colors hover:text-neutral-900"
        >
          View all →
        </Link>
      </div>
      <div className="mb-16">
        <BlogPostList posts={posts} />
      </div>

      <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-neutral-500">
        Projects
      </h2>
      <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {showcaseProjects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>

      <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-neutral-500">
        Open source
      </h2>
      <a
        href="https://github.com/socialrobot-io/agent-kit"
        {...externalLinkProps('https://github.com/socialrobot-io/agent-kit')}
        className="group mb-4 flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md md:flex-row"
      >
        <div className="relative aspect-[603/268] w-full shrink-0 overflow-hidden bg-neutral-950 md:aspect-auto md:w-[52%] md:min-h-[240px]">
          <Image
            src="/agent-kit.jpg"
            alt="agent-kit: self-improving AI agents"
            fill
            className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 52vw"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap gap-2">
            {['TypeScript', 'MIT', 'Sandbox', 'Multi-tenant'].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-neutral-900 group-hover:text-neutral-600 sm:text-2xl">
            agent-kit
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base">
            Production-grade AI agents with curated memory, human-gated
            learning, and sandboxed multi-tenant execution.
          </p>
          <p className="mt-4 text-sm font-medium text-neutral-900">
            View on GitHub
            <span
              aria-hidden="true"
              className="ml-1 inline-block transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </p>
        </div>
      </a>
      <a
        href="https://github.com/socialrobot-io/reflow"
        {...externalLinkProps('https://github.com/socialrobot-io/reflow')}
        className="group mb-4 flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md md:flex-row"
      >
        <div className="relative aspect-[603/268] w-full shrink-0 overflow-hidden bg-neutral-950 md:aspect-auto md:w-[52%] md:min-h-[240px]">
          <Image
            src="/reflow.png"
            alt="reflow: durable email workflow engine"
            fill
            className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 52vw"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap gap-2">
            {['TypeScript', 'MCP', 'CLI', 'Email'].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-neutral-900 group-hover:text-neutral-600 sm:text-2xl">
            reflow
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base">
            Agent-first durable email workflow engine for MCP and CLI. Describe
            the flow, an MCP agent or CLI publishes it, Temporal keeps each
            enrollment alive, and Resend sends the mail.
          </p>
          <p className="mt-4 text-sm font-medium text-neutral-900">
            View on GitHub
            <span
              aria-hidden="true"
              className="ml-1 inline-block transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </p>
        </div>
      </a>
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
        <a
          href="https://github.com/ntgussoni/blitz-guard"
          {...externalLinkProps('https://github.com/ntgussoni/blitz-guard')}
          className="group flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
        >
          <div className="mb-4 flex aspect-[603/268] w-full items-center justify-center overflow-hidden rounded-lg bg-neutral-950 px-4 py-3">
            <Image
              src="/blitz-guard.png"
              alt="Blitz Guard"
              width={603}
              height={268}
              className="h-full w-full object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-neutral-600">
            Blitz Guard
          </h3>
          <p className="mt-1 text-sm text-neutral-600">
            Centralized permission-based authorization for Blitz.js
          </p>
        </a>
        <RecentContributions
          repositories={githubData?.recentRepositories}
        />
      </div>
    </Layout>
  );
}

export async function getStaticProps() {
  const folders = fs.readdirSync(`${process.cwd()}/posts`);

  const githubData = await getContributions(process.env.GITHUB_KEY);

  const posts = sortPosts(folders.map(getPostSummary));

  const publishedPosts = process.env.IS_DEVELOPMENT
    ? posts
    : posts.filter((p) => !p.post.metadata.draft);

  const loopEngineeringSeries = publishedPosts
    .filter(
      (entry) =>
        entry.post.metadata.seriesOrder &&
        entry.post.metadata.categories?.includes('loop-engineering')
    )
    .sort(
      (a, b) => a.post.metadata.seriesOrder - b.post.metadata.seriesOrder
    );

  const firstSeriesPost = loopEngineeringSeries[0] ?? null;

  return {
    props: {
      posts: publishedPosts.slice(0, 3),
      seriesHighlight: firstSeriesPost
        ? {
            folderName: firstSeriesPost.folderName,
            post: firstSeriesPost.post,
            totalParts: loopEngineeringSeries.length,
          }
        : null,
      githubData,
    },
    revalidate: GITHUB_REVALIDATE_SECONDS,
  };
}

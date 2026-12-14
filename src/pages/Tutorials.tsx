import { useEffect } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  MapPin,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import DarkModeToggle from '../components/DarkModeToggle';
import ScrollToTop from '../components/ScrollToTop';

// Each tutorial has its own route but shares the same page layout.
type Resource = {
  title: string;
  description: string;
  href: string;
  action: string;
  icon: typeof FileText;
  primary?: boolean;
};

type TutorialInfo = {
  id: string;
  conference: string;
  title: string;
  date: string;
  location: string;
  description: string;
  organizers: string[];
  speakers: string[];
  resources: Resource[];
  otherTutorialPath: string;
  otherTutorialLabel: string;
};

const neuripsPdf = 'NeurIPS-26-tutorial-the-principles-of-diffusion-models-discrete.pdf';
const cvprPdf = 'CVPR-26-tutorial-the-principles-of-diffusion-models-discrete.pdf';
const neurips: TutorialInfo = {
  id: 'neurips-26-tutorial',
  conference: 'NeurIPS 2026 Tutorial',
  title: 'The Principles of Diffusion Models: Towards Fast and Scalable Diffusion LLMs',
  date: 'December 7, 2026',
  location: 'Sydney, Australia',
  description:
    'Building on the foundations of The Principles of Diffusion Models, this tutorial explores discrete and continuous diffusion for scalable language modeling and fast generation.',
  organizers: ['Chieh-Hsin (Jesse) Lai', 'Subham Sekhar Sahoo', 'Yuki Mitsufuji', 'Stefano Ermon'],
  speakers: ['Stefano Ermon', 'Subham Sekhar Sahoo', 'Chieh-Hsin (Jesse) Lai'],
  resources: [
    {
      title: 'NeurIPS official page',
      description: 'The official conference listing for the tutorial.',
      href: 'https://neurips.cc/virtual/2026/loc/sydney/137696',
      action: 'Visit NeurIPS',
      icon: GraduationCap,
    },
    {
      title: 'Tutorial project page',
      description: 'Explore the tutorial program, speakers, and additional learning resources.',
      href: 'https://diffusion-llms.github.io/neurips26/',
      action: 'Visit project page',
      icon: Globe,
    },
    {
      title: 'Materials',
      description: 'Lecture slides on Gaussian diffusion and fast generation for discrete data.',
      href: `${import.meta.env.BASE_URL}assets/${neuripsPdf}`,
      action: 'Open PDF',
      icon: FileText,
      primary: true,
    },
  ],
  otherTutorialPath: '/cvpr-26-tutorial',
  otherTutorialLabel: 'CVPR-26 Tutorial',
};

const cvpr: TutorialInfo = {
  id: 'cvpr-26-tutorial',
  conference: 'CVPR 2026 Tutorial',
  title: 'The Principles of Diffusion Models: Real-Time Continuous & Discrete Diffusion',
  date: 'June 3, 2026',
  location: 'Denver, Colorado, USA',
  description:
    'A tutorial on the foundations of continuous and discrete diffusion models, with an emphasis on fast sampling and practical implementation.',
  organizers: ['Chieh-Hsin (Jesse) Lai', 'Subham Sekhar Sahoo', 'Yang Song', 'Dongjun Kim', 'Yuki Mitsufuji', 'Stefano Ermon'],
  speakers: ['Chieh-Hsin (Jesse) Lai', 'Yuki Mitsufuji', 'Subham Sekhar Sahoo'],
  resources: [
    {
      title: 'CVPR official page',
      description: 'The official conference listing for the tutorial.',
      href: 'https://cvpr.thecvf.com/virtual/2026/tutorial/36147',
      action: 'Visit CVPR',
      icon: GraduationCap,
    },
    {
      title: 'Tutorial project page',
      description: 'Explore the tutorial overview, speakers, and learning resources.',
      href: 'https://sites.google.com/view/cvpr26-principles-of-diffusion/home',
      action: 'Visit project page',
      icon: Globe,
    },
    {
      title: 'Materials',
      description: 'Lecture slides on continuous and discrete diffusion models and fast sampling.',
      href: `${import.meta.env.BASE_URL}assets/${cvprPdf}`,
      action: 'Open PDF',
      icon: FileText,
      primary: true,
    },
  ],
  otherTutorialPath: '/neurips-26-tutorial',
  otherTutorialLabel: 'NeurIPS-26 Tutorial',
};

function ResourceCard({ resource }: { resource: Resource }) {
  const Icon = resource.icon;
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        resource.primary
          ? 'border-orange-200 bg-orange-50/60 dark:border-orange-700/60 dark:bg-orange-900/10'
          : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'
      }`}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{resource.title}</h3>
      <p className="mb-6 mt-2 flex-1 leading-relaxed text-slate-600 dark:text-slate-300">
        {resource.description}
      </p>
      <div className="flex flex-col gap-3">
        <a
          href={resource.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-500"
        >
          {resource.action}
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

function TutorialPage({ tutorial }: { tutorial: TutorialInfo }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tutorial.id]);

  return (
    <div className="relative min-h-screen bg-white transition-colors duration-200 dark:bg-slate-900">
      <DarkModeToggle />
      <div className="mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => sessionStorage.setItem('scrollToTab', tutorial.id)}
          className="mb-8 inline-flex items-center gap-2 font-medium text-orange-400 transition-colors hover:text-orange-500 dark:text-orange-300 dark:hover:text-orange-400"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Home
        </Link>

        <header className="mb-8 rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-violet-50 p-6 shadow-sm dark:border-slate-700 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 sm:p-9">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700 dark:bg-orange-900/40 dark:text-orange-200">
            <GraduationCap className="h-4 w-4" />
            {tutorial.conference}
          </div>
          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl">
            {tutorial.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-orange-500" />
              {tutorial.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange-500" />
              {tutorial.location}
            </span>
          </div>
          <div className="mt-6">
            <h2 className="mb-2 text-lg font-semibold text-slate-800 dark:text-slate-200">Abstract</h2>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              {tutorial.description}
            </p>
          </div>
          <div className="mt-6 space-y-5 border-t border-orange-100 pt-5 dark:border-slate-700">
            {[
              { label: 'Organizers', names: tutorial.organizers },
              { label: 'Speakers', names: tutorial.speakers },
            ].map(({ label, names }) => (
              <div key={label}>
                <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-slate-800 dark:text-slate-200">
                  <Users className="h-5 w-5 text-orange-500" />
                  {label}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {names.map((name) => (
                    <span
                      key={name}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-base font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </header>

        <section className="mb-10" aria-label="Tutorial resources">
          <div className="mb-5 flex items-center gap-3">
            <FileText className="h-6 w-6 text-orange-400" />
            <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">Tutorial Resources</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {tutorial.resources.map((resource) => (
              <ResourceCard key={resource.title} resource={resource} />
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-slate-100">Explore our other tutorial</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">More learning resources accompanying the book.</p>
          </div>
          <Link
            to={tutorial.otherTutorialPath}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-orange-300 px-4 py-2.5 text-sm font-semibold text-orange-600 transition hover:bg-orange-50 dark:border-orange-700 dark:text-orange-300 dark:hover:bg-orange-900/20"
          >
            <GraduationCap className="h-4 w-4" />
            {tutorial.otherTutorialLabel}
          </Link>
        </div>
      </div>
      <ScrollToTop />
    </div>
  );
}

export function NeurIPSTutorial() {
  return <TutorialPage tutorial={neurips} />;
}

export function CVPRTutorial() {
  return <TutorialPage tutorial={cvpr} />;
}

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Code2,
  Layers3,
} from 'lucide-react';

const topics = [
  {
    number: '01',
    icon: Code2,
    title: 'Frontend, made practical',
    description:
      'Patterns and design decisions for building interfaces that feel clear, useful, and considered.',
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Tools and frameworks',
    description:
      'Straightforward notes on the tools behind modern applications, and when they earn their place.',
  },
  {
    number: '03',
    icon: BookOpen,
    title: 'Interview preparation',
    description:
      'Core concepts and question guides to help turn scattered revision into lasting understanding.',
  },
];

export default function About() {
  return (
    <div className='mx-auto w-full max-w-6xl px-5 pb-20 pt-12 sm:px-8 lg:px-12'>
      <section className='grid items-end gap-10 pb-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:pb-16'>
        <div>
          <p className='mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground'>
            About Developer Notes{' '}
            <span className='text-emerald-600'>/ 001</span>
          </p>
          <h1 className='max-w-3xl font-heading text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl'>
            Learn it. Build it.{' '}
            <span className='text-emerald-700'>Keep it.</span>
          </h1>
        </div>
        <div className='max-w-lg pb-1'>
          <p className='text-lg leading-8 text-muted-foreground'>
            Developer Notes is a growing library of practical ideas for people
            who make things for the web. Clear explanations, useful examples,
            and concepts worth coming back to.
          </p>
          <Link
            href='/blogs'
            className='mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-emerald-600 decoration-2 underline-offset-4 transition-colors hover:text-emerald-700'
          >
            Explore the notes <ArrowUpRight className='size-4' />
          </Link>
        </div>
      </section>

      <figure className='relative aspect-[16/7] min-h-56 overflow-hidden rounded-lg bg-slate-950 sm:min-h-80'>
        <Image
          src='/images/developer-notes-blog.png'
          alt='Developer Notes: build, learn, ship, iterate'
          fill
          priority
          sizes='(max-width: 768px) 100vw, 1152px'
          className='object-cover'
        />
        <figcaption className='absolute bottom-4 left-4 rounded-sm bg-black/65 px-3 py-2 font-mono text-xs text-white backdrop-blur-sm sm:bottom-6 sm:left-6'>
          A little more clarity, one note at a time.
        </figcaption>
      </figure>

      <section className='grid gap-12 border-b border-border py-16 md:grid-cols-[0.7fr_1.3fr] md:gap-20 md:py-20'>
        <div>
          <p className='font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground'>
            The idea
          </p>
          <h2 className='mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl'>
            Good notes make room for better work.
          </h2>
        </div>
        <div className='space-y-5 text-base leading-7 text-muted-foreground'>
          <p>
            The best way to learn development is to keep making things and stay
            curious about how they work. But good ideas are easy to lose between
            tabs, projects, and the next thing to learn.
          </p>
          <p>
            This site brings those ideas together: approachable guides for the
            details that matter, from shaping a frontend to understanding the
            tools and concepts underneath it.
          </p>
          <a
            href='#topics'
            className='inline-flex items-center gap-2 pt-1 text-sm font-semibold text-foreground transition-colors hover:text-emerald-700'
          >
            See what is covered <ArrowDown className='size-4' />
          </a>
        </div>
      </section>

      <section id='topics' className='py-16 md:py-20'>
        <div className='mb-8 flex flex-wrap items-end justify-between gap-4'>
          <div>
            <p className='font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground'>
              What you will find
            </p>
            <h2 className='mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl'>
              Notes for the work in front of you.
            </h2>
          </div>
          <Link
            href='/blogs'
            className='inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-emerald-700'
          >
            All articles <ArrowUpRight className='size-4' />
          </Link>
        </div>

        <div className='divide-y divide-border border-y border-border'>
          {topics.map(({ number, icon: Icon, title, description }) => (
            <article
              key={number}
              className='grid gap-4 py-6 sm:grid-cols-[4rem_2rem_1fr] sm:items-start sm:gap-5 sm:py-7'
            >
              <span className='font-mono text-xs text-muted-foreground'>
                {number}
              </span>
              <Icon
                aria-hidden='true'
                className='size-5 text-emerald-700'
                strokeWidth={1.7}
              />
              <div>
                <h3 className='text-lg font-semibold'>{title}</h3>
                <p className='mt-2 max-w-2xl leading-7 text-muted-foreground'>
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className='flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <p className='font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground'>
            Written and maintained by
          </p>
          <p className='mt-2 text-lg font-semibold'>Narsingh Mali</p>
        </div>
        <div className='flex flex-wrap gap-x-6 gap-y-3 text-sm'>
          <a
            href='https://github.com/narsingh21'
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground'
          >
            GitHub <ArrowUpRight className='size-3.5' />
          </a>
          <a
            href='mailto:narsinghmali123@gmail.com'
            className='text-muted-foreground transition-colors hover:text-foreground'
          >
            Get in touch
          </a>
        </div>
      </section>
    </div>
  );
}

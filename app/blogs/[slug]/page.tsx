import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CodeSnippet from '@/features/blogs/components/code-snippet';
import { blogsList } from '@/features/blogs/constants/blogs.constant';

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogsList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogsList.find((item) => item.slug === slug);

  return blog
    ? {
        title: `${blog.title} | Developer Notes`,
        description: blog.description,
      }
    : { title: 'Article not found | Developer Notes' };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = blogsList.find((item) => item.slug === slug);

  if (!blog) notFound();

  return (
    <article className='mx-auto w-full max-w-4xl px-5 pb-20 pt-10 sm:px-8 lg:px-12'>
      <Button
        variant='ghost'
        render={<Link href='/blogs' />}
        className='mb-10 px-0 text-sm font-medium text-muted-foreground hover:bg-transparent hover:text-foreground'
      >
        <ArrowLeft className='size-4' /> Back to all articles
      </Button>

      <header className='mb-9'>
        <div className='mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground'>
          <span className='font-semibold text-emerald-700'>
            {blog.category}
          </span>
          <span aria-hidden='true'>·</span>
          <time>{blog.publishedAt}</time>
          <span aria-hidden='true'>·</span>
          <span>{blog.readTime}</span>
        </div>
        <h1 className='font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl'>
          {blog.title}
        </h1>
        <p className='mt-5 max-w-3xl text-lg leading-8 text-muted-foreground'>
          {blog.description}
        </p>
      </header>

      <figure className='relative mb-12 aspect-[16/8] overflow-hidden rounded-lg bg-muted'>
        <Image
          src={blog.image}
          alt=''
          fill
          priority
          sizes='(max-width: 896px) 100vw, 832px'
          className='object-cover'
        />
      </figure>

      <div className='space-y-10'>
        {blog.sections.map((section) => (
          <section key={section.heading} className='scroll-mt-8'>
            <h2 className='font-heading text-2xl font-semibold tracking-tight sm:text-3xl'>
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p
                key={paragraph}
                className='mt-4 max-w-3xl text-base leading-8 text-muted-foreground'
              >
                {paragraph}
              </p>
            ))}
            {section.codeSnippets?.map((snippet) => (
              <CodeSnippet key={snippet.title} {...snippet} />
            ))}
            {section.items && (
              <ul className='mt-5 max-w-3xl divide-y divide-border border-y border-border'>
                {section.items.map((item) => (
                  <li key={item.title} className='py-4'>
                    <h3 className='font-semibold'>{item.title}</h3>
                    <p className='mt-1 leading-7 text-muted-foreground'>
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <footer className='mt-14 border-t border-border pt-7'>
        <Button
          variant='ghost'
          render={<Link href='/blogs' />}
          className='px-0 text-sm font-semibold hover:bg-transparent hover:text-emerald-700'
        >
          <ArrowLeft className='size-4' /> Browse more articles
        </Button>
      </footer>
    </article>
  );
}

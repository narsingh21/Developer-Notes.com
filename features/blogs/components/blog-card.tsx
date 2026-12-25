import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { BlogCardProps } from '../types/blogs.type';

const BlogCard = ({
  image,
  slug,
  title,
  description,
  category,
  publishedAt,
  readTime,
}: BlogCardProps) => {
  return (
    <Link
      href={`/blogs/${slug}`}
      className='group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring'
    >
      <Card className='h-full flex-row gap-4 rounded-lg p-4 transition-colors group-hover:bg-muted/50 sm:gap-6'>
        <div className='relative aspect-square w-24 shrink-0 overflow-hidden rounded-md sm:w-36'>
          <Image
            src={image}
            alt=''
            fill
            sizes='(max-width: 640px) 96px, 144px'
            className='object-cover transition-transform duration-300 group-hover:scale-105'
          />
        </div>
        <div className='flex min-w-0 flex-1 flex-col'>
          <CardHeader className='flex-1 px-0 pb-3'>
            <div className='mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground'>
              <span className='font-medium text-emerald-700'>{category}</span>
              <span aria-hidden='true'>·</span>
              <span>{readTime}</span>
            </div>
            <CardTitle className='flex items-start justify-between gap-3 text-lg sm:text-xl'>
              <span>{title}</span>
              <ArrowUpRight className='mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground' />
            </CardTitle>
            <CardDescription className='mt-2 leading-6'>
              {description}
            </CardDescription>
          </CardHeader>
          <CardFooter className='gap-2 border-0 bg-transparent p-0 text-xs text-muted-foreground'>
            <span>{publishedAt}</span>
          </CardFooter>
        </div>
      </Card>
    </Link>
  );
};
export default BlogCard;

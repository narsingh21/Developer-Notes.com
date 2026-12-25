type CodeSnippetProps = {
  title: string;
  language: string;
  code: string;
};

const CodeSnippet = ({ title, language, code }: CodeSnippetProps) => {
  return (
    <figure className='mt-5 max-w-3xl overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100'>
      <figcaption className='flex items-center justify-between gap-4 border-b border-zinc-800 bg-zinc-900 px-4 py-3'>
        <span className='text-sm font-medium'>{title}</span>
        <span className='font-mono text-xs uppercase text-zinc-400'>
          {language}
        </span>
      </figcaption>
      <pre className='overflow-x-auto bg-zinc-950 p-4 text-sm leading-6'>
        <code className={`language-${language} font-mono text-zinc-100`}>
          {code}
        </code>
      </pre>
    </figure>
  );
};

export default CodeSnippet;

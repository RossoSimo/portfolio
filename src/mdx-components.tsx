import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'

import { Heading, Text } from '@/components/ui/typography'

const components: MDXComponents = {
  h1: ({ children }) => <Heading as="h1" size="lg" className="mt-4">{children}</Heading>,
  h2: ({ children }) => <Heading as="h2" size="md" className="mt-4">{children}</Heading>,
  h3: ({ children }) => <Heading as="h3" size="sm" className="mt-2">{children}</Heading>,
  p: ({ children }) => <Text>{children}</Text>,
  ul: ({ children }) => (
    <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-slate-700 marker:text-slate-400 dark:text-slate-300">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="flex list-decimal flex-col gap-2 pl-5 leading-relaxed text-slate-700 marker:text-slate-400 dark:text-slate-300">
      {children}
    </ol>
  ),
  strong: ({ children }) => <strong className="font-semibold text-slate-900 dark:text-slate-100">{children}</strong>,
  a: ({ href = '', children }) => {
    const isExternal = /^https?:\/\//.test(href)
    return (
      <Link
        href={href}
        {...(isExternal && { target: '_blank', rel: 'noreferrer' })}
        className="font-medium text-slate-900 underline underline-offset-4 hover:text-slate-600 dark:text-slate-100 dark:hover:text-slate-300"
      >
        {children}
      </Link>
    )
  },
  blockquote: ({ children }) => (
    <blockquote className="border-s-4 border-slate-300 ps-4 italic dark:border-slate-700">{children}</blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm dark:bg-slate-800">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100 [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
}

export function useMDXComponents(overrides: MDXComponents): MDXComponents {
  return {
    ...components,
    ...overrides,
  }
}

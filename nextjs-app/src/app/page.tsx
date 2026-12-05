import { topics } from './topics';

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 font-sans">
      <h1 className="text-3xl font-bold">Next.js — Big Titles</h1>
      <p className="mt-1 text-gray-500">{topics.length} core topics</p>
      <ol className="mt-6 space-y-2">
        {topics.map(([title, desc], i) => (
          <li key={title} className="rounded-lg border border-gray-200 p-3 dark:border-gray-700">
            <span className="mr-2 font-mono text-gray-400">{String(i + 1).padStart(2, '0')}</span>
            <strong>{title}</strong>
            <p className="text-sm text-gray-500">{desc}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}

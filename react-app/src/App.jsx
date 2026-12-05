import { useState } from 'react'
import { topics } from './topics'
import './App.css'

export default function App() {
  const [done, setDone] = useState(() => new Set())
  const toggle = (i) =>
    setDone((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  return (
    <main className="page">
      <h1>React — Big Titles</h1>
      <p className="progress">{done.size} / {topics.length} completed</p>
      <ol className="topics">
        {topics.map(([title, desc], i) => (
          <li key={title} className={done.has(i) ? 'done' : ''} onClick={() => toggle(i)}>
            <strong>{title}</strong>
            <span>{desc}</span>
          </li>
        ))}
      </ol>
    </main>
  )
}

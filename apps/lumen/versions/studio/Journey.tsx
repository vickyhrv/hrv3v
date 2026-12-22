'use client'

import { useState } from 'react'
import { DragRail } from '@hrv/core/motion'
import { timeline } from '../content'
import { Display, It, Section, Wrap } from './ui'

/** Draggable milestone rail with a progress bar. */
export function Journey({ title = 'The', em = 'journey' }: { title?: string; em?: string }) {
  const [progress, setProgress] = useState(0)
  return (
    <Section tone="paper" labelledBy="s2-journey">
      <Wrap>
        <div className="journey-head">
          <Display id="s2-journey" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
            {title} <It>{em}</It>
          </Display>
          <p>Drag, swipe or use arrow keys</p>
        </div>
      </Wrap>
      <DragRail label="Company milestones" onProgress={setProgress} className="rail">
        {timeline.map((m, i) => (
          <li key={m.year}>
            <span className="count">
              {i + 1}/{timeline.length}
            </span>
            <h3>{m.year}</h3>
            <p>{m.text}</p>
          </li>
        ))}
      </DragRail>
      <Wrap>
        <div className="rail-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${0.15 + progress * 0.85})` }} />
        </div>
      </Wrap>
    </Section>
  )
}

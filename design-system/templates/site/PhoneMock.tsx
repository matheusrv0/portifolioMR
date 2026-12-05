import { useRef, type MutableRefObject } from 'react'
import { setStyle, useFrame } from './motion/frame'

export interface PhoneMockProps {
  /** Nome no topo da tela. */
  title: string
  /** Progresso do capítulo (0–1): o feed rola junto. */
  progress: MutableRefObject<number>
}

type Tone = 'cobalt' | 'cream' | 'haze'

interface Post {
  avatar: Tone
  /** Imagem grande (`md`/`lg`), duas pequenas lado a lado (`grid`) ou só texto. */
  media?: { size: 'md' | 'lg'; tone: string } | { grid: [string, string] }
  /** Larguras das linhas de texto (%). */
  lines: number[]
}

/** Os oito posts do feed de demonstração (mesma sequência do protótipo). */
const POSTS: Post[] = [
  { avatar: 'cobalt', media: { size: 'md', tone: 'grad-cobalt' }, lines: [70] },
  { avatar: 'cream', lines: [92, 64] },
  { avatar: 'haze', media: { grid: ['navy', 'navy-light'] }, lines: [55] },
  { avatar: 'cobalt', media: { size: 'lg', tone: 'grad-sand' }, lines: [80] },
  { avatar: 'cream', lines: [88, 46] },
  { avatar: 'haze', media: { size: 'md', tone: 'grad-deep' }, lines: [60] },
  { avatar: 'cobalt', lines: [74, 52] },
  { avatar: 'cream', media: { size: 'lg', tone: 'grad-night' }, lines: [66] },
]

/** Tela de aplicativo de demonstração (enquanto o vídeo não chega): o feed sobe com a rolagem. */
export function PhoneMock({ title, progress }: PhoneMockProps) {
  const feed = useRef<HTMLDivElement>(null)

  useFrame(() => {
    if (feed.current) setStyle(feed.current, 'transform', `translate3d(0, ${-progress.current * 60}%, 0)`)
  }, feed)

  return (
    <div aria-hidden="true">
      <div ref={feed} className="mock-feed">
        {POSTS.map((post, index) => (
          <div key={index} className="mock-post">
            <div className="mock-author">
              <span className="mock-avatar" data-tone={post.avatar} />
              <span className="mock-line" />
            </div>
            {post.media && 'grid' in post.media ? (
              <div className="mock-grid">
                <div className="mock-media" data-size="sm" data-tone={post.media.grid[0]} />
                <div className="mock-media" data-size="sm" data-tone={post.media.grid[1]} />
              </div>
            ) : post.media ? (
              <div className="mock-media" data-size={post.media.size} data-tone={post.media.tone} />
            ) : null}
            {post.lines.map((width, line) => (
              <span key={line} className="mock-line" style={{ width: `${width}%` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="mock-bar">
        <span className="mock-bar-title">{title}</span>
        <span className="mock-bar-dot" />
      </div>
      <div className="mock-tabbar">
        <span className="mock-tab" />
        <span className="mock-tab" />
        <span className="mock-tab" />
        <span className="mock-tab" />
      </div>
    </div>
  )
}

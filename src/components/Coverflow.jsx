import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import FadeImage from './FadeImage.jsx'
import styles from './Coverflow.module.css'

const AUTO_MS = 3200
const spring = { type: 'spring', stiffness: 210, damping: 28 }

const text = {
  zh: { prev: '上一個作品', next: '下一個作品', view: '查看詳情', pause: '暫停自動輪轉', play: '開始自動輪轉', region: '作品輪播' },
  en: { prev: 'Previous', next: 'Next', view: 'View Details', pause: 'Pause rotation', play: 'Start rotation', region: 'Project carousel' },
}

// 第 offset 張（0 = 正中間）的姿態；兩側向內轉並退到後面
function pose(o, w) {
  if (o === 0) return { x: 0, z: 0, rotateY: 0, opacity: 1 }
  const far = Math.abs(o)
  const side = Math.sign(o)
  return {
    x: side * (w * 0.62 + (far - 1) * w * 0.34),
    z: -160 - far * 40,
    rotateY: -side * 48,
    opacity: far > 2 ? 0 : 1,
  }
}

function Coverflow({ items, lang, onOpen, paused }) {
  const n = items.length
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const [focused, setFocused] = useState(false)
  const [width, setWidth] = useState(400)
  const rootRef = useRef(null)
  const dragged = useRef(false)
  const reduced = useReducedMotion()
  const inView = useInView(rootRef, { amount: 0.4 })
  const t = text[lang]

  const mod = (v) => ((v % n) + n) % n
  const current = mod(active)
  const playing = auto && !reduced && !hover && !focused && !paused && inView && n > 1

  useEffect(() => {
    const el = rootRef.current
    const ro = new ResizeObserver(([entry]) => {
      const box = entry.contentRect.width
      setWidth(Math.min(420, box * (box < 500 ? 0.74 : 0.56)))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setActive((a) => a + 1), AUTO_MS)
    return () => clearTimeout(id)
  }, [playing, active])

  const item = items[current]

  return (
    <div
      ref={rootRef}
      className={styles.coverflow}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.region}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
      // 只有鍵盤聚焦才暫停；滑鼠或手指點一下不該讓輪轉停住
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setActive((a) => a - 1)
        if (e.key === 'ArrowRight') setActive((a) => a + 1)
      }}
    >
      <motion.div
        className={styles.stage}
        style={{ height: width * 0.625 + 72 }}
        onPointerDown={() => { dragged.current = false }}
        onPanStart={() => { dragged.current = true }}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 40) setActive((a) => a - Math.sign(info.offset.x))
        }}
      >
        {items.map((it, i) => {
          let o = mod(i - current)
          if (o > n / 2) o -= n
          const front = o === 0
          const hidden = Math.abs(o) > 2
          return (
            <motion.button
              type="button"
              key={it.cover || i}
              className={styles.card}
              style={{
                width,
                height: width * 0.625,
                marginLeft: -width / 2,
                zIndex: 100 - Math.abs(o) * 10 - (o > 0 ? 1 : 0),
                pointerEvents: hidden ? 'none' : 'auto',
              }}
              initial={false}
              animate={pose(o, width)}
              transition={reduced ? { duration: 0 } : spring}
              // 拖曳放開時也會觸發 click，要擋掉
              onClick={(e) => {
                if (dragged.current && e.detail !== 0) return
                if (front) onOpen(i)
                else setActive((a) => a + o)
              }}
              tabIndex={front ? 0 : -1}
              aria-hidden={!front}
              aria-label={`${it.title[lang]} — ${t.view}`}
            >
              {it.cover && (
                <FadeImage
                  src={`${import.meta.env.BASE_URL}${it.cover}`}
                  alt=""
                  className={styles.image}
                  draggable="false"
                />
              )}
              {front && <span className={styles.view}>{t.view}</span>}
            </motion.button>
          )
        })}
      </motion.div>

      <div className={styles.caption} aria-live={playing ? 'off' : 'polite'}>
        <h3 className={styles.title}>{item.title[lang]}</h3>
        {item.subtitle && <p className={styles.subtitle}>{item.subtitle[lang]}</p>}
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={() => setActive((a) => a - 1)} aria-label={t.prev}>
          <ChevronLeft size={18} />
        </button>
        <span>{current + 1} / {n}</span>
        <button type="button" onClick={() => setActive((a) => a + 1)} aria-label={t.next}>
          <ChevronRight size={18} />
        </button>
        {!reduced && (
          <button type="button" onClick={() => setAuto(!auto)} aria-label={auto ? t.pause : t.play}>
            {auto ? <Pause size={16} /> : <Play size={16} />}
          </button>
        )}
      </div>
    </div>
  )
}

export default Coverflow

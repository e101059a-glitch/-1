import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import staticItems from '../portfolioData.js'
import ProjectModal from './ProjectModal.jsx'
import SplitText from './SplitText.jsx'
import FadeImage from './FadeImage.jsx'
import Coverflow from './Coverflow.jsx'
import styles from './Portfolio.module.css'

const heading = { zh: '作品集', en: 'Portfolio' }
const viewText = { zh: '查看詳情', en: 'View Details' }
const seeAllText = { zh: '查看全部作品', en: 'See All' }
const collapseText = { zh: '收合', en: 'Collapse' }

function PlaceholderIcon() {
  return (
    <svg
      className={styles.placeholderIcon}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="4" width="56" height="56" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 44 L22 28 L34 38 L44 26 L60 44" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="20" cy="18" r="5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ProjectCard({ item, lang, index, onClick }) {
  const hasCover = item.cover && item.cover.length > 0
  const basePath = import.meta.env.BASE_URL
  const galleryCount = item.gallery ? item.gallery.length : 0

  return (
    <motion.div
      className={styles.projectCard}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: index * 0.1 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`${item.title[lang]} — ${viewText[lang]}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
    >
      <div className={styles.imageWrapper}>
        {hasCover ? (
          <FadeImage
            src={`${basePath}${item.cover}`}
            alt={item.title[lang]}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <PlaceholderIcon />
          </div>
        )}
        <div className={styles.imageOverlay}>
          <span className={styles.viewBtn}>{viewText[lang]}</span>
        </div>
        {galleryCount > 0 && (
          <span className={styles.badge}>{galleryCount} {lang === 'zh' ? '張' : 'photos'}</span>
        )}
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{item.title[lang]}</h3>
        {item.subtitle && (
          <p className={styles.cardSubtitle}>{item.subtitle[lang]}</p>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className={styles.tags}>
            {item.tags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

const VISIBLE_COUNT = 3

function Portfolio({ lang }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const [portfolioItems, setPortfolioItems] = useState(staticItems)

  useEffect(() => {
    const basePath = import.meta.env.BASE_URL
    // data.json 檔名固定，不像打包後的 JS／CSS 會換檔名，
    // 不強制重新驗證的話瀏覽器會一直拿舊快取，更新了作品也看不到
    fetch(`${basePath}portfolio/data.json`, { cache: 'no-cache' })
      .then(r => { if (r.ok) return r.json(); throw new Error() })
      .then(data => { if (data && data.length > 0) setPortfolioItems(data) })
      .catch(() => {})
  }, [])

  const hasMore = portfolioItems.length > VISIBLE_COUNT

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={`section-container ${styles.inner}`}>
        <div className={styles.headingRow}>
          <div>
            <motion.h2
              className={styles.heading}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <SplitText text={heading[lang]} />
            </motion.h2>
            <div className={styles.headingLine} />
          </div>
          {hasMore && (
            <button
              type="button"
              className={styles.seeAllBtn}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? collapseText[lang] : seeAllText[lang]}
              <ChevronRight size={16} strokeWidth={2} className={showAll ? styles.chevronUp : ''} />
            </button>
          )}
        </div>

        {!showAll && (
          <Coverflow
            items={portfolioItems}
            lang={lang}
            onOpen={setSelectedIndex}
            paused={selectedIndex !== null}
          />
        )}

        {showAll && (
          <motion.div
            className={styles.grid}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {portfolioItems.map((item, i) => (
              <ProjectCard
                key={i}
                item={item}
                lang={lang}
                index={i}
                onClick={() => setSelectedIndex(i)}
              />
            ))}
          </motion.div>
        )}
      </div>

      {selectedIndex !== null && (
        <ProjectModal
          item={portfolioItems[selectedIndex]}
          lang={lang}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </section>
  )
}

export default Portfolio

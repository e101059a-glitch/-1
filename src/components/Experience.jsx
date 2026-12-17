import { motion } from 'framer-motion'
import SplitText from './SplitText.jsx'
import styles from './Experience.module.css'

const heading = { zh: '經歷', en: 'Experience' }

const experiences = [
  {
    org: '個人專案',
    role: { zh: '網站規劃開發與社群經營', en: 'Website Planning, Development & Community' },
    period: '2026.10 —',
    description: {
      zh: '個人規劃與開發一個非官方的桌遊社群網站（搭配 AI 協作），提供規則查詢、對戰計分工具與三款自製網頁遊戲，並經營社群貼文，依玩家回饋與問卷持續調整。',
      en: 'Planned and developed an unofficial tabletop-game community website with AI collaboration, offering rules lookup, match-scoring tools and three original web games. I also run its social posts and keep refining it from player feedback and surveys.',
    },
    highlights: {
      zh: [
        '累計 29,251 人次造訪、112,062 次頁面瀏覽，單日最高 2,004 位訪客',
        '月造訪人次由 10 月 927 成長至 11 月 12,396，12 月至 17 日已達 15,928',
        '自製文字人生模擬遊戲累計開局 56,584 次、玩到結局 41,757 次',
        '244 位使用者安裝成手機 App，回收 133 份玩家問卷',
        '收錄 50 支隊伍的規則資料，支援中英雙語與兩機即時連線對戰',
      ],
      en: [
        '29,251 visits and 112,062 page views, peaking at 2,004 visitors in a day',
        'Monthly visits grew from 927 in October to 12,396 in November, with 15,928 in December as of the 17th',
        'My text-based life simulator: 56,584 runs started, 41,757 played to an ending',
        '244 users installed it as a phone app; 133 player surveys collected',
        'Rules data for 50 teams, bilingual, with real-time play across two phones',
      ],
    },
    note: { zh: '數據統計期間 2026/10 – 2026/12/17', en: 'Figures cover October to 17 December 2026' },
  },
  {
    org: '國立高雄師範大學 工業設計系學會',
    role: { zh: '公關', en: 'Public Relations Officer' },
    period: '2026.05 —',
    description: {
      zh: '負責與廠商接洽、洽談合作，並為系上活動爭取贊助，累積對外溝通與商務談判的實務經驗。',
      en: 'Liaising with vendors and negotiating partnerships, securing sponsorships for department events — hands-on experience in outreach and business negotiation.',
    },
  },
  {
    org: '國立高雄師範大學 事業經營學系',
    role: { zh: '輔系修習中', en: 'Minor in Business Administration' },
    period: '2025 —',
    description: {
      zh: '修習行銷、管理與營運相關課程，練習把設計決策放進成本、市場與使用者價值的框架裡思考——讓作品不只是造型，而是能被商業驗證的提案。',
      en: 'Coursework in marketing, management and operations — learning to frame design decisions in terms of cost, market fit and user value, so a design is not just a form but a viable proposal.',
    },
  },
  {
    org: 'TGI Fridays',
    role: { zh: '內場工作人員', en: 'Kitchen Staff' },
    period: '2024.02 — 2024.04',
    description: {
      zh: '在高節奏的餐飲環境中負責內場出餐，觀察尖峰時段的備料動線與出餐節奏，練習以流程的眼光找出瓶頸、配合團隊調整分工，培養穩定執行與抗壓能力。',
      en: 'Worked the kitchen line in a fast-paced restaurant — observing prep flow and expo rhythm at peak hours, spotting bottlenecks with a process-design mindset, and executing consistently under pressure.',
    },
  },
]

function Experience({ lang }) {
  return (
    <section id="experience" className={styles.experience}>
      <div className={`section-container ${styles.inner}`}>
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

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.org}
              className={styles.item}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
            >
              <div className={styles.marker}>
                <span className={styles.dot} />
                {i !== experiences.length - 1 && (
                  <span className={styles.connector} />
                )}
              </div>
              <div className={styles.content}>
                <span className={styles.period}>{exp.period}</span>
                <h3 className={styles.org}>{exp.org}</h3>
                <span className={styles.role}>{exp.role[lang]}</span>
                <p className={styles.description}>{exp.description[lang]}</p>
                {exp.highlights && (
                  <>
                    <ul className={styles.highlights}>
                      {exp.highlights[lang].map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className={styles.note}>{exp.note[lang]}</p>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'

import Email from '../../../assets/svgs/email.svg'
import LinkedIn from '../../../assets/svgs/linkedin.svg'
import Github from '../../../assets/svgs/git.svg'
import { useUI } from '../../../hooks'

import * as styles from './SocialSideBar.module.css'

const logos = [
  {
    label: 'LABEL_LINKEDIN',
    Logo: LinkedIn,
    url: 'https://www.linkedin.com/in/vasilis-chatzipanagiotis',
  },
  {
    label: 'LABEL_GITHUB',
    Logo: Github,
    url: 'https://github.com/chatzipan',
  },
]

const SocialSideBar = ({ pinned }) => {
  const { t } = useTranslation()
  const {
    homepage: { projectPreviewOpen },
    theme: { theme },
  } = useUI()
  const sidebarClasses = cx(styles.sidebar, {
    [styles.covered]: projectPreviewOpen,
    [styles.pinned]: pinned,
  })

  return (
    <nav className={sidebarClasses}>
      <ul className={styles.list}>
        <li className={styles.listItem}>
          <a
            aria-label={t('LABEL_EMAIL')}
            href={`mailto:vchatzipan@gmail.com?${t('LABEL_EMAIL_SUBJECT')}`}
            rel="noopener noreferrer"
            target="_blank"
            className={styles.link}
          >
            <Email className={cx(styles.logo, styles[theme])} />
          </a>
        </li>
        {logos.map(({ label, Logo, url }, i) => (
          <li className={styles.listItem} key={i}>
            <a
              aria-label={t(label)}
              href={url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Logo className={cx(styles.logo, styles[theme])} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

SocialSideBar.propTypes = {
  pinned: PropTypes.bool,
  theme: PropTypes.oneOf(['dark', 'light']),
}

export default SocialSideBar

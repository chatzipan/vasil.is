import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { StaticQuery, graphql } from 'gatsby'
import { useTranslation } from 'react-i18next'

import { ProjectPreview } from '../components/molecules'
import { olderProjects } from '../content/projects'
import { useUI } from '../hooks'

import { screenshot } from '../utils/screenshots'

import ProjectContent from './ProjectContent'

import * as styles from './ProjectPage.module.css'

// The names of the screenshots, see src/utils/screenshots.js
const screenshots = {
  AboutYou: ['aboutyou_desktop', 'aboutyou_mobile'],
  Oasa: ['oasa_desktop', 'oasa_mobile'],
  OTTO: ['otto_desktop', 'otto_mobile'],
  SinnerSchrader: ['ergo_desktop', 'vw_desktop'],
  Volkswagen: ['vw_desktop', 'vw_mobile'],
  Xing: ['xing_desktop', 'xing_mobile3'],
  Zalando: ['zalando_desktop', 'zalando_mobile'],
}

const ProjectPage = ({ project, projects }) => {
  const {
    navigation: { linkClicked },
  } = useUI()
  const { t } = useTranslation()
  const shots = (screenshots[project] || screenshots.Xing).map(screenshot)
  const { url } = projects.find(({ client }) => client === project)
  // The description, see src/content/projects.js
  const content = olderProjects[project.toLowerCase()]
  const projectClass = cx(styles.project, {
    [styles.hide]: linkClicked,
  })

  return (
    <main className={styles.main}>
      <h1 className="visually-hidden">{project}</h1>
      <section className={projectClass}>
        <ProjectContent
          content={content}
          name={project}
          screenshots={shots}
          summary={content.summary}
          url={url}
          visit={t('PROJECT_PAGE_VISIT')}
        />
      </section>
      <ProjectPreview focusedProject={project} isProjectPage />
    </main>
  )
}

ProjectPage.propTypes = {
  project: PropTypes.string,
}

export default props => (
  <StaticQuery
    query={graphql`
      query {
        site {
          siteMetadata {
            mainProjects {
              client
              url
            }
            ownProjects {
              client
              url
            }
          }
        }
      }
    `}
    render={({
      site: {
        siteMetadata: { mainProjects, ownProjects },
      },
    }) => (
      <ProjectPage projects={[...mainProjects, ...ownProjects]} {...props} />
    )}
  />
)

import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { Link, navigate } from 'gatsby'

/*
 * Replaces `gatsby-plugin-transition-link`, which does not support React 18.
 * It keeps the one feature this site used: `exit.delay` (in seconds) holds the
 * navigation back, so the CSS exit animation of the current page can play.
 */
const TransitionLink = ({ exit, onClick, to, ...rest }) => {
  const handleClick = useCallback(
    event => {
      if (onClick) {
        onClick(event)
      }

      const delay = exit && exit.delay ? exit.delay * 1000 : 0
      const opensElsewhere =
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey

      if (!delay || opensElsewhere || event.defaultPrevented) {
        return
      }

      event.preventDefault()
      window.setTimeout(() => navigate(to), delay)
    },
    [exit, onClick, to]
  )

  return <Link onClick={handleClick} to={to} {...rest} />
}

TransitionLink.propTypes = {
  exit: PropTypes.shape({ delay: PropTypes.number }),
  onClick: PropTypes.func,
  to: PropTypes.string.isRequired,
}

export default TransitionLink

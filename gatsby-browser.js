import React from 'react'

import Layout from './src/components/organisms/layout/Layout'

// Wraps every page in the shared layout. It stays mounted between pages.
// The two wrapper divs are the ones `gatsby-plugin-transition-link` used to
// render. The page styles were written with them in place.
export const wrapPageElement = ({ element, props }) => (
  <Layout {...props}>
    <div className="tl-edges">
      <div className="tl-wrapper">{element}</div>
    </div>
  </Layout>
)

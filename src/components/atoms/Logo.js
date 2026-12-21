import React from 'react'
import PropTypes from 'prop-types'

import AboutYouLogo from '../../assets/svgs/aboutyou_logo.svg'
import AxaLogo from '../../assets/svgs/axa_logo.svg'
import BerenbergLogo from '../../assets/svgs/berenberg_logo.svg'
import EngelVoelkersLogo from '../../assets/svgs/engel_voelkers_logo.svg'
import EPlusLogo from '../../assets/svgs/eplus_logo.svg'
import ErgoLogo from '../../assets/svgs/ergo_logo.svg'
import HappyHotelLogo from '../../assets/svgs/happyhotel_logo.svg'
import InfocentricLogo from '../../assets/svgs/infocentric_logo.svg'
import LeicaGeosystemsLogo from '../../assets/svgs/leica_geosystems_logo.svg'
import OasaLogo from '../../assets/svgs/oasa_logo.svg'
import OttoLogo from '../../assets/svgs/otto_logo.svg'
import ReiffeisenLogo from '../../assets/svgs/raiffeisen_logo.svg'
import RweLogo from '../../assets/svgs/rwe_logo.svg'
import SanitasLogo from '../../assets/svgs/sanitas_logo.svg'
import SinnerSchraderLogo from '../../assets/svgs/sinnerschrader_logo.svg'
import StadtZuerichLogo from '../../assets/svgs/stadt_zuerich_logo.svg'
import SwisscomLogo from '../../assets/svgs/swisscom_logo.svg'
import TVSpielfilmLogo from '../../assets/svgs/tvspielfilm-logo.svg'
import UbsLogo from '../../assets/svgs/ubs_logo.svg'
import XingLogo from '../../assets/svgs/xing_logo.svg'
import VWLogo from '../../assets/svgs/volkswagen_logo.svg'
import ZalandoLogo from '../../assets/svgs/zalando_logo.svg'

const logos = {
  AboutYou: AboutYouLogo,
  AXA: AxaLogo,
  Berenberg: BerenbergLogo,
  EngelVoelkers: EngelVoelkersLogo,
  EPlus: EPlusLogo,
  Ergo: ErgoLogo,
  HappyHotel: HappyHotelLogo,
  Infocentric: InfocentricLogo,
  LeicaGeosystems: LeicaGeosystemsLogo,
  Oasa: OasaLogo,
  OTTO: OttoLogo,
  Reiffeisen: ReiffeisenLogo,
  RWE: RweLogo,
  Sanitas: SanitasLogo,
  SinnerSchrader: SinnerSchraderLogo,
  StadtZuerich: StadtZuerichLogo,
  Swisscom: SwisscomLogo,
  TVSpielfilm: TVSpielfilmLogo,
  UBS: UbsLogo,
  Xing: XingLogo,
  Volkswagen: VWLogo,
  Zalando: ZalandoLogo,
}

const Logo = ({ name, ...rest }) => {
  const Logo = logos[name] || 'div'

  return <Logo {...rest} />
}

Logo.propTypes = {
  className: PropTypes.string,
  name: PropTypes.string,
}

export default Logo

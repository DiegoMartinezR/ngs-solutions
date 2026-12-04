import React from "react"

const PartnerSimple = React.lazy(() => import('./Partner/PartnerSimple'))
const PartnerMblens = React.lazy(() => import('./Partner/PartnerMblens'))
const PartnerClientsMarquee = React.lazy(() => import('./Partner/PartnerClientsMarquee'))

const Partner = ({
  which,
  items,
  data
}) => {
  const getPartner = () => {
    switch (which) {
      case 'PartnerSimple':
        return <PartnerSimple data={data} items={items} />
      case 'PartnerMblens':
        return <PartnerMblens data={data} items={items} />
      case 'PartnerClientsMarquee':
      case 'ClientsMarquee':
      case 'PartnerMarquee':
      case 'PartnerNgs':
        return <PartnerClientsMarquee data={data} items={items} />
      default:
        return <div className="w-full px-[5%] replace-max-w-here p-4 mx-auto">- No Hay componente <b>{which}</b> -</div>
    }
  }
  return getPartner()
}

export default Partner;
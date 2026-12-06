import { servicePresentation } from '@/data/service-presentation'

/**
 * The links that belong to a case-study post: the full portfolio page, the
 * brand's own website (when it has one) and the service behind the work.
 * Written by scripts/new-post.mjs from the brief's `project` field.
 */
export default function ProjectLinks({ brand, name, href, site, service }) {
  const offer = servicePresentation[service]
  return (
    <ul className="plinks">
      <li><span>Full project</span><a href={href}>{name}</a></li>
      {site && <li><span>Brand website</span><a href={site} target="_blank" rel="noopener">{brand}</a></li>}
      {offer && <li><span>Service</span><a href={`/services/${service}/`}>{offer.title}</a></li>}
    </ul>
  )
}

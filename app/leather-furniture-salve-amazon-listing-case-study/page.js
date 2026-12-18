import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('leather-furniture-salve-amazon-listing-case-study')

export const metadata = createMetadata({
  title: `${post.title} | Muhammad Kashif`,
  description: post.excerpt,
  path: `/${post.slug}/`,
  image: post.image,
  imageAlt: post.imageAlt,
  keywords: post.tags,
  type: 'article',
  publishedTime: post.publishedAt,
  modifiedTime: post.updatedAt,
})

export default function LeatherFurnitureSalveAmazonListingCaseStudy() {
  return (
    <>
      <BlogStructuredData post={post} />
      <BlogLayout
        title={post.title}
        category={post.category}
        date={post.date}
        image={post.image}
        imageAlt={post.imageAlt}
        imageCaption={post.imageCaption}
        service={post.service}
        tags={post.tags}
        slug={post.slug}
      >
        <p>
          Leather Hero sells a Furniture Salve for leather and wood: a 5oz tin packed with an applicator brush and a buffing pad. It is a restoration product, so the only question in a buyer&rsquo;s head is whether it will fix the sofa or table they are looking at right now. The listing I was asked to redesign never answered that question. It ran four images, all of them claims and none of them evidence. This post walks through how I rebuilt it into a ten-image Amazon set, what each slot is for, and what other leather and furniture care brands can borrow from it. The full before and after gallery is on the Leather Hero Furniture Salve portfolio page.
        </p>

        <ProjectLinks
          brand={'Leather Hero'}
          name={'Leather Hero Furniture Salve listing'}
          href={'/portfolio/leather-hero-furniture-salve/'}
          site={'https://www.leatherherorestorer.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          Client: Leather Hero. Product: Furniture Salve, 5oz, sold as a three-piece kit with a wooden applicator brush and a mesh buffing pad. Category: leather and wood furniture care. Marketplace: Amazon US. Scope: a full ten-image listing set, replacing the four images that were live.
        </p>
        <PostFigure
          kind={'compare'}
          label={'BEFORE AND AFTER THE REDESIGN'}
          caption={'The old set made claims on a brown gradient. The new set shows the product working on furniture a buyer recognizes.'}
          items={[{ label: 'ORIGINAL: FOUR IMAGES', note: 'One white main image, then three claim graphics on the same dark brown gradient. No before-and-after, no furniture, two slots repeating the same benefit list.' }, { label: 'REDESIGN: TEN IMAGES', note: 'A cleaner main image, a cut-away that shows the salve entering the leather, two before-and-after proofs, real rooms, ingredients and a three-step how-to.', emphasis: true }]}
        />

        <h2>What was wrong with the original four images</h2>
        <p>
          In a category whose whole job is visible change, not one image showed a before and an after. The headlines said restores, repairs and protects, but the buyer had nothing to look at except a tin.
        </p>
        <p>
          The second problem showed up on the search results page. All three secondary images sat on the same dark brown gradient, so as thumbnails they read like one image repeated. Swiping through revealed nothing new. Two of them covered almost the same benefit list, which spent a slot on a repeat instead of an objection, and with only four images live, several free slots were sitting empty.
        </p>
        <p>
          Finally, nothing showed the product in a home. No sofa, no dining table, no cabinet. A shopper who cannot picture the product on their own furniture tends to keep scrolling.
        </p>
        <WorkThumbs
          label={'THE ORIGINAL LISTING'}
          caption={'Three of the four original images: the same brown gradient, overlapping benefit lists, and no proof that the salve does anything.'}
          items={[{ src: '/case-studies/leather-hero-furniture-salve/02-restores-old-640.webp', alt: 'Original second image with a Restores Leather and Wood Back to Life headline over the salve tin on a dark brown gradient', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — original image 2' }, { src: '/case-studies/leather-hero-furniture-salve/03-kit-old-640.webp', alt: 'Original third image labelling the applicator brush, furniture salve tin and buffing pad on a brown background', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — original kit image' }, { src: '/case-studies/leather-hero-furniture-salve/04-repair-old-640.webp', alt: 'Original fourth image with a Repair Restore Protect headline and a five-point checklist beside the tin and brush', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — original benefits image' }]}
        />

        <h2>Three decisions that shaped the new set</h2>
        <p>
          Before designing individual slots, I settled three rules for the whole set. Every image after that had to follow them.
        </p>
        <ul>
          <li><strong>Show the result, don&rsquo;t claim it.:</strong> Add true before-and-after frames, with the object, light and angle identical on both sides, so the finish is the only variable.</li>
          <li><strong>Put the product in the buyer&rsquo;s home.:</strong> Replace the flat gradients with a real dining table, a Chesterfield sofa, a leather handbag and kitchen cabinetry, so each thumbnail looks different and every scene looks like a house.</li>
          <li><strong>Make the invisible visible.:</strong> Every leather conditioner says deep conditioning. A magnified cut-away turns that phrase into something the buyer can actually look at.</li>
        </ul>

        <h2>The ten slots, in the order buyers see them</h2>
        <p>
          Each slot answers one question a buyer has not asked out loud yet. The order follows the way those questions usually arrive: what is it, does it work, what do I get, will it work on my furniture, is it safe, and how much effort is it.
        </p>
        <p>
          Slot one is the main image: the tin, brush and pad on pure white, as Amazon requires. Compared with the original, the tin face is turned toward the camera, the brush is lifted clear of the pad instead of crossing it, and the pad has its own silhouette. Same three pieces, but each one still reads at thumbnail size.
        </p>
        <p>
          Slot two is a 3-in-1 Formula graphic (polish, condition, restore) with six benefit icons around the open tin on a wooden table, so the buyer sees the real texture of the salve while reading the claims. Slot four is the complete three-piece kit, with the salve, brush and pad named in text so the answer to do I need to buy a brush too survives even at small sizes.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'ONE QUESTION PER SLOT'}
          caption={'The secondary images run in the order a furniture owner\'s doubts arrive, with proof placed early rather than buried at the end.'}
          items={[{ label: 'WHAT IT DOES', note: '3-in-1 formula and six benefits' }, { label: 'DOES IT WORK?', note: 'Cut-away of the salve entering the grain', emphasis: true }, { label: 'WHAT\'S IN THE BOX', note: 'Salve, brush and buffing pad' }, { label: 'PROOF ON WOOD', note: 'Two split before-and-after frames' }, { label: 'WHERE ELSE?', note: 'Sofa, table, handbag, cabinetry' }, { label: 'IS IT SAFE?', note: 'Oil and wax blend, three exclusions' }]}
        />
        <WorkThumbs
          label={'FROM THE LEATHER HERO SET'}
          caption={'The new main image, the 3-in-1 formula graphic and the complete kit.'}
          items={[{ src: '/case-studies/leather-hero-furniture-salve/01-main-640.webp', alt: 'Leather Hero Furniture Salve tin with a wooden applicator brush and mesh buffing pad on white', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero furniture salve: Main image' }, { src: '/case-studies/leather-hero-furniture-salve/02-formula-640.webp', alt: 'Open salve tin surrounded by benefit icons under a 3-in-1 Formula headline', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero furniture salve: 3-in-1 formula' }, { src: '/case-studies/leather-hero-furniture-salve/04-kit-640.webp', alt: 'Open salve tin, applicator brush and buffing pad under a Complete 3-Piece Kit headline', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero furniture salve: Three-piece kit' }]}
        />

        <h2>The cut-away: turning deep conditioning into a picture</h2>
        <p>
          Slot three is the strongest image in the set. Deep conditioning is on the tin, in the bullets and in the A+ Content of nearly every leather conditioner on Amazon, which means buyers skim straight past it. The claim itself is fine. The problem is that it describes something happening where nobody can see it.
        </p>
        <p>
          So I drew it. The frame shows the salve being brushed onto a brown leather sofa cushion, with a round magnified inset showing the product travelling down between the leather fibers instead of sitting on the surface. The wider photo keeps it honest, because this is the product in use rather than a diagram floating in space, and the inset does the explaining. Instead of asking the buyer to trust an adjective, it shows them a mechanism and lets them judge it.
        </p>
        <WorkThumbs
          label={'FROM THE NEW SET'}
          caption={'The cut-away slot and the two before-and-after proofs: different objects, different damage, the same honest framing.'}
          items={[{ src: '/case-studies/leather-hero-furniture-salve/03-penetration-640.webp', alt: 'Salve brushed onto a brown leather sofa cushion with a magnified cut-away showing it soaking down into the leather grain', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — cut-away slot' }, { src: '/case-studies/leather-hero-furniture-salve/05-wood-table-640.webp', alt: 'Split before and after of a scratched wooden table top restored to a deep, even finish, labelled Restores and Protects Wood Surfaces', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — table top before and after' }, { src: '/case-studies/leather-hero-furniture-salve/06-wood-rail-640.webp', alt: 'Split before and after of a dried-out curved wooden chair rail restored to a rich, glossy grain', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — chair rail before and after' }]}
        />

        <h2>Proof, settings and the last objections</h2>
        <p>
          Slots five and six are the before-and-after frames the original set never had. The first is a scratched table top split down the middle. The second is a dried-out wooden chair rail, a different object with a different kind of damage. One proof frame can look like luck; two on different surfaces read as a product that works.
        </p>
        <p>
          Slot seven is a four-panel multi-surface grid: a leather sofa, a dining table, a leather handbag and wooden cabinetry, with the kit in the center. Every extra surface makes the same tin more useful, and one of those panels is likely to be the exact thing the buyer was worried about.
        </p>
        <p>
          Slot eight answers is it safe on my furniture. It shows honeycomb, olive oil and olives beside the open tin under a Natural Oil and Wax Blend headline, with three badges for the exclusions buyers look for: no silicones, no toxins, no sticky residue. Slot nine has no callouts at all, just a restored Chesterfield sofa in a dark paneled room, so the buyer can picture the result in their own space. Slot ten closes on effort with three panels and three verbs: apply with the brush, let the salve absorb, buff with the pad.
        </p>
        <WorkThumbs
          label={'SETTINGS AND HOW-TO'}
          caption={'Real furniture instead of a gradient, and a how-to that shows the whole job in three steps.'}
          items={[{ src: '/case-studies/leather-hero-furniture-salve/07-multisurface-640.webp', alt: 'Four-panel multi-surface image showing a leather Chesterfield sofa, a dining table, a leather handbag and wooden cabinets around the salve kit', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — multi-surface use' }, { src: '/case-studies/leather-hero-furniture-salve/08-ingredients-640.webp', alt: 'Open tin of salve beside honeycomb, olive oil and olives with no silicones, no toxins and no sticky residue badges', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — oil and wax blend' }, { src: '/case-studies/leather-hero-furniture-salve/10-howto-640.webp', alt: 'Pro Results in 3 Simple Steps panels: apply with brush, let salve absorb, and buff with pad on wood', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero — three-step how-to' }, { src: '/case-studies/leather-hero-furniture-salve/09-longlasting-640.webp', alt: 'Restored brown Chesterfield leather sofa in a dark paneled room under a Long-Lasting headline', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero furniture salve: Long-lasting' }]}
        />

        <h2>The results</h2>
        <p>
          Leather Hero approved sharing its numbers for this project. In the 90 days after the new image set went live, Leather Hero reported traffic to the listing up 75% and sales up 50%.
        </p>
        <p>
          Those are the brand&rsquo;s own figures for that window. A listing&rsquo;s performance also depends on price, reviews, stock and advertising, so I read them as a strong sign the new set did its job rather than as something the images did alone. What the images clearly changed is the question a buyer leaves the page with: not whether the salve works, but which piece of furniture to try it on first.
        </p>
        <PostFigure
          kind={'grid'}
          label={'REPORTED BY LEATHER HERO'}
          caption={'Figures reported by the brand, measured over the 90 days after the new image set went live.'}
          items={[{ label: 'TRAFFIC', note: '+75% in the 90 days after launch', emphasis: true }, { label: 'SALES', note: '+50% over the same 90 days' }]}
        />

        <h2>What other leather and furniture care brands can take from this</h2>
        <p>
          Most of these choices are not specific to Leather Hero. They apply to any conditioner, balm, cleaner or restorer sold on Amazon.
        </p>
        <ul>
          <li><strong>If the product changes how something looks, show the change.:</strong> A restoration listing without a before-and-after is asking for trust it has not earned.</li>
          <li><strong>Keep the before and after identical apart from the finish.:</strong> Same object, light and angle. Anything else that changes makes the proof less believable.</li>
          <li><strong>Vary your backgrounds.:</strong> If every thumbnail uses the same gradient, a buyer swiping through sees one image repeated.</li>
          <li><strong>Draw what cannot be photographed.:</strong> A cut-away or cross-section turns a vague claim into something a buyer can inspect.</li>
          <li><strong>End on effort.:</strong> A short how-to removes the last reason to put off buying.</li>
        </ul>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
          <li><a href="/amazon-listing-design-cost/">How I Price Amazon Listing Design: Real Costs for 2027</a></li>
        </ul>


        <h2>Frequently Asked Questions</h2>
        {post.faqs.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}

        <h2>Conclusion</h2>
        <p>
          The Leather Hero Furniture Salve listing did not need louder claims. It needed evidence: a cut-away that shows where the salve goes, two honest before-and-after frames, real furniture in real rooms, and a plain answer to every doubt a buyer brings to a leather or wood care product. If you sell a leather conditioner, furniture balm or restoration kit and want a set planned the same way, the full gallery is on the portfolio page, and my pricing guide explains what a full listing set involves.
        </p>
      </BlogLayout>
    </>
  )
}

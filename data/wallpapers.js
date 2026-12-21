// Product scenes shown in the homepage wallpaper gallery. To add one: put <id>-1920.webp,
// <id>-960.webp and <id>-320.webp in public/images/wallpapers/ and add an entry here.
// `pos` is the object-position used when the frame crops the picture. `tall` is for square
// and portrait pictures: wide screens show them whole, over a blurred copy of themselves.
export const wallpapers = [
  { id: 'eagle-product-range', brand: 'Eagle Shoe Care', title: 'The Full Range', alt: 'Eagle shoe glue, mink oil, saddle soap, shoe cream, shoe polish and leather lotion lined up on dark wood', href: '/portfolio/eagle-shoe-care-website/', pos: '52% 60%' },
  { id: 'eagle-shoe-shine-kit', brand: 'Eagle Shoe Care', title: 'Shoe Shine Kit', alt: 'Hand buffing a black dress shoe beside the Eagle Shoe Shine Kit box, shoe polish, shoe cream and brush', href: '/portfolio/eagle-shoe-polish-carousel/', pos: '55% 50%', tall: true },
  { id: 'saddle-soap-workbench', brand: 'Eagle Shoe Care', title: 'Saddle Soap at Work', alt: 'Craftsperson in a leather apron brushing a brown boot and holding an open tin of saddle soap', href: '/portfolio/eagle-saddle-soap-kit-carousel/', pos: '58% 50%' },
  { id: 'eagle-sandal-clog-care-kit', brand: 'Eagle Shoe Care', title: 'Sandal & Clog Care Kit', alt: 'Hand pumping suede cleaner foam onto brown suede sandals beside the Eagle Sandal and Clog Complete Care Kit', href: '/portfolio/eagle-shoe-care-website/', pos: '55% 40%', tall: true },
  { id: 'boot-shine', brand: 'Eagle Shoe Care', title: 'Preserve the Shine', alt: 'Hand buffing the polished toe of a brown brogue boot with a gray cloth on black fabric', href: '/portfolio/eagle-shoe-care-website/', pos: '26% 50%' },
  { id: 'eagle-baseball-glove-care', brand: 'Eagle Shoe Care', title: 'Baseball Glove Care', alt: 'Eagle glove cleaner, glove oil and glove conditioner with two brushes on a slate board', href: '/portfolio/eagle-shoe-care-website/', pos: '45% 45%', tall: true },
  { id: 'eagle-mink-oil-saddle-soap', brand: 'Eagle Shoe Care', title: 'Mink Oil & Saddle Soap', alt: 'Eagle Mink Oil Liquid bottle and Premium Saddle Soap tin with a brush and cloths on dark wood', href: '/portfolio/eagle-shoe-care-website/', pos: '50% 60%', tall: true },
  { id: 'eagle-boot-conditioning', brand: 'Eagle Shoe Care', title: 'Leather Boot Conditioning', alt: 'Hands working mink oil into a black lace-up boot beside Eagle mink oil and saddle soap tins', href: '/portfolio/eagle-leather-care-kit-carousel/', pos: '50% 55%', tall: true },
]

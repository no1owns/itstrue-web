// It's True / Fashion (Figma 350:465, 533:1198). These are clothing CONCEPTS,
// not inventory: the Figma notes on the source crops say "Clothing concept,
// not inventory". Names and captions are copied from Figma; there are no
// products, prices, sizes, stock or purchase actions.
export interface Look {
  no: string;
  name: string;
  /** public/images/site/<image>-324.webp */
  image: string;
  alt: string;
}

export const looks: Look[] = [
  {
    no: '01',
    name: 'Noir fleece',
    image: 'look-01',
    alt: 'Fashion concept image: a black fleece zip jacket and joggers, look 01, Noir fleece',
  },
  {
    no: '02',
    name: 'Oatmeal fleece',
    image: 'look-02',
    alt: 'Fashion concept image: an oatmeal fleece hoodie and wide-leg trousers, look 02, Oatmeal fleece',
  },
  {
    no: '03',
    name: 'Burgundy lounge',
    image: 'look-03',
    alt: 'Fashion concept image: a burgundy fitted top and flared trousers, look 03, Burgundy lounge',
  },
  {
    no: '04',
    name: 'Black denim',
    image: 'look-04',
    alt: 'Fashion concept image: a black denim jacket with straight black jeans, look 04, Black denim',
  },
  {
    no: '05',
    name: 'Slate denim',
    image: 'look-05',
    alt: 'Fashion concept image: a slate blue denim jacket with wide-leg jeans, look 05, Slate denim',
  },
  {
    no: '06',
    name: 'Cream knit',
    image: 'look-06',
    alt: 'Fashion concept image: a cream knit cardigan with wide-leg knit trousers, look 06, Cream knit',
  },
];

export interface Garment {
  name: string;
  image: string;
  /** Group on the mobile frame: jackets and knitwear, or trousers. */
  row: 'tops' | 'bottoms';
}

export const garments: Garment[] = [
  { name: 'Washed black denim jacket', image: 'detail-01', row: 'tops' },
  { name: 'Slate blue zip jacket', image: 'detail-02', row: 'tops' },
  { name: 'Cream knit cardigan', image: 'detail-03', row: 'tops' },
  { name: 'Washed black straight jeans', image: 'detail-04', row: 'bottoms' },
  { name: 'Slate wide-leg jeans', image: 'detail-05', row: 'bottoms' },
  { name: 'Cream wide-leg knit pants', image: 'detail-06', row: 'bottoms' },
];

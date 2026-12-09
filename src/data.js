// Ảnh từ Unsplash (giấy phép Unsplash, dùng miễn phí). Thay bằng ảnh chiến dịch thật khi có.
export const IMG = {
  portraitDark: '1524504388940-b1c1722653e1',
  gownPlum: '1566174053879-31528523f8ae',
  manCrimson: '1506634572416-48cdfe530110',
  suit: '1507679799987-c73779587ccf',
  coatBurgundy: '1483985988355-763728e1935b',
  leather: '1487222477894-8943e31ef7b2',
  clutch: '1492707892479-7bc8d5a4ee93',
  milan: '1539109136881-3be0616acf4b',
  plaid: '1485968579580-b6d095142e6e',
  ruffle: '1581044777550-4cfa60707c03',
  duoRed: '1550614000-4895a10e1bfd',
  whiteShirt: '1581338834647-b0fb40704e21',
  stripes: '1544005313-94ddf0286df2',
  portraitBlue: '1534528741775-53994a69daeb',
  floral: '1496747611176-843222e1e57c',
  stripedPants: '1509631179647-0177331693ae',
  jumpsuit: '1495385794356-15371f348c31',
  circle: '1488161628813-04466f872be2',
  rack: '1445205170230-053b83016050',
}

export const src = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`

export const srcSet = (id) => [640, 1080, 1600, 2200].map((w) => `${src(id, w)} ${w}w`).join(', ')

export const LOOKS = [
  {
    act: 'I', title: 'Nocturne', img: IMG.gownPlum, detail: IMG.portraitDark,
    line: 'Satin đêm ôm lấy đường cong, đổ bóng như một cảnh quay noir.',
    meta: 'Off-shoulder silk column · Plum noir',
  },
  {
    act: 'II', title: 'Velours', img: IMG.manCrimson, detail: IMG.suit,
    line: 'Nhung đỏ thẫm, đường may thủ công — sự im lặng của quyền lực.',
    meta: 'Hand-knit cashmere · Crimson',
  },
  {
    act: 'III', title: 'Lumière', img: IMG.ruffle, detail: IMG.floral,
    line: 'Voan nhẹ như hơi thở bắt lấy ánh sáng cuối ngày.',
    meta: 'Organza ruffle blouse · Blush',
  },
  {
    act: 'IV', title: 'Monarch', img: IMG.coatBurgundy, detail: IMG.leather,
    line: 'Áo khoác cấu trúc — áo giáp của nhân vật chính.',
    meta: 'Double-faced wool coat · Bordeaux',
  },
]

export const RUNWAY = [
  { img: IMG.jumpsuit, look: 'Look 07', name: 'Tuxedo jumpsuit, satin lapel', light: 'champagne' },
  { img: IMG.plaid, look: 'Look 12', name: 'Tartan wool overcoat, silk scarf', light: 'silver' },
  { img: IMG.duoRed, look: 'Look 19', name: 'Sequin co-ord, rouge', light: 'amber' },
]

export const REEL = [
  { img: IMG.milan, tc: '00:12:04', cap: 'Milano, 06:12 — Ánh sáng đầu tiên', w: 'wide' },
  { img: IMG.whiteShirt, tc: '00:14:31', cap: 'Fitting room — Áo sơ mi poplin', w: 'tall' },
  { img: IMG.circle, tc: '00:17:09', cap: 'Set B — Khung tròn', w: 'square' },
  { img: IMG.stripes, tc: '00:21:48', cap: 'Make-up chair', w: 'tall' },
  { img: IMG.plaid, tc: '00:26:02', cap: 'Ngoại cảnh — Phố cũ', w: 'wide' },
  { img: IMG.portraitBlue, tc: '00:31:55', cap: 'Close-up — Final take', w: 'tall' },
]

export const PRODUCTS = [
  {
    name: 'Éclipse Gown', cat: 'Haute Couture', price: '$4,800', img: IMG.gownPlum,
    desc: 'Đầm lụa satin trễ vai, cắt xéo theo thớ vải để rủ như chất lỏng. 120 giờ thủ công tại atelier Paris.',
  },
  {
    name: 'Monarch Coat', cat: 'Outerwear', price: '$3,250', img: IMG.coatBurgundy,
    desc: 'Len hai mặt Bordeaux, vai dựng kiến trúc, lót lụa in monogram NOIRÉ.',
  },
  {
    name: 'Atelier Tuxedo', cat: 'Tailoring', price: '$2,900', img: IMG.suit,
    desc: 'Tuxedo len Super 150s, ve áo satin, may đo theo dáng — đường may của sự chính xác.',
  },
  {
    name: 'Lumière Clutch', cat: 'Accessories', price: '$1,450', img: IMG.clutch,
    desc: 'Clutch da bê, khóa kim loại champagne mạ tay — món trang sức để cầm.',
  },
]

export const GALLERY = [
  { img: IMG.milan, cls: 'g-tall', cap: 'Campaign 01 — Duomo' },
  { img: IMG.duoRed, cls: 'g-wide', cap: 'Campaign 02 — Rouge' },
  { img: IMG.whiteShirt, cls: 'g-sq', cap: 'Campaign 03 — Poplin' },
  { img: IMG.portraitDark, cls: 'g-full', cap: 'Campaign 04 — Chiaroscuro' },
  { img: IMG.floral, cls: 'g-tall', cap: 'Campaign 05 — Riviera' },
  { img: IMG.leather, cls: 'g-sq', cap: 'Campaign 06 — Cuir' },
  { img: IMG.stripes, cls: 'g-tall2', cap: 'Campaign 07 — Ligne' },
  { img: IMG.circle, cls: 'g-wide', cap: 'Campaign 08 — Orbit' },
]

export const SCENES = [
  { id: 'intro', n: '01', t: 'Cinematic Intro' },
  { id: 'collection', n: '02', t: 'The Collection' },
  { id: 'runway', n: '03', t: 'Fashion Runway' },
  { id: 'showcase', n: '04', t: 'Product Showcase' },
  { id: 'story', n: '05', t: 'Brand Story' },
  { id: 'gallery', n: '06', t: 'Campaign Gallery' },
  { id: 'footer', n: '07', t: 'Credits' },
]

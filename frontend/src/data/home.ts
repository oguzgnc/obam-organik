import cafeImage from '../assets/magaza-kafe.jpg'
import storeImage from '../assets/magaza-ic-mekan.jpg'

export type HeroSlide = {
  id: string
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
  imagePosition?: string
  primaryAction: { label: string; href: string }
  secondaryAction: { label: string; href: string }
}

export const homeContent = {
  pageTitle: 'Doğanın En Saf Hali, Modern Sofranızda.',
  pageDescription:
    'Bebek ek gıdadan glutensiz seçkilere, yöresel lezzetlerden taze şarküteri ve butik kahve deneyimine kadar güvenilir organik yaşam.',
  categories: {
    eyebrow: 'Özenle seçilmiş',
    title: 'Reyonlarımız',
    description:
      'Günlük sofralardan küçük keşiflere, her ihtiyaca iyi ve güvenilir seçenekler.',
    actionLabel: 'Reyonu keşfet',
  },
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'store',
    eyebrow: 'DOĞAL • KATKISIZ • SEÇKİN',
    title: 'Doğanın En Saf Hali, Modern Sofranızda.',
    description:
      'Güvenilir üreticilerden seçilmiş doğal lezzetlerle sofranıza iyi gelen bir başlangıç.',
    image: storeImage,
    imageAlt:
      'OBAM ORGANİK mağazasında ahşap raflar ve özenle sergilenen doğal ürünler',
    primaryAction: { label: 'Ürünleri Keşfet', href: '/urunler' },
    secondaryAction: { label: 'Mağazamızı Tanıyın', href: '/hikayemiz' },
  },
  {
    id: 'cafe',
    eyebrow: 'BUTİK KAFE & TADIM',
    title: 'Sıcak Kahve ve Taze İçecekler Mağazamızda.',
    description:
      'Nitelikli kahveler, canlı kombuchalar ve soğuk sıkım meyve sularıyla keyifli bir mola.',
    image: cafeImage,
    imageAlt: 'OBAM ORGANİK mağazasının sıcak ışıklı butik kafe alanı',
    primaryAction: { label: 'Kafe Menüsünü İncele', href: '/kafe' },
    secondaryAction: { label: 'Bizi Ziyaret Edin', href: '/iletisim' },
  },
  {
    id: 'deli',
    eyebrow: 'GURME ŞARKÜTERİ',
    title: 'Anadolu’dan Sofranıza, Güvenilir Seçkiler.',
    description:
      'Özenle olgunlaştırılmış peynirler ve yöresel tatlarla sofranıza yeni bir lezzet katın.',
    // TODO: Replace with a dedicated deli/display photo when one is available.
    image: storeImage,
    imageAlt:
      'OBAM ORGANİK mağazasında şarküteri tezgâhı ve seçkin yöresel lezzetler',
    imagePosition: '12% 78%',
    primaryAction: {
      label: 'Şarküteriyi Keşfet',
      href: '/urunler?kategori=sarkuteri',
    },
    secondaryAction: { label: 'Tüm Ürünler', href: '/urunler' },
  },
]

export const categories = [
  {
    slug: 'bebek-ek-gida',
    title: 'Bebek Ek Gıda',
    description: 'Miniklere güvenilir ve katkısız başlangıçlar.',
    href: '/urunler?kategori=bebek-ek-gida',
    image: storeImage,
    imageAlt: 'Ahşap raflarda özenle seçilmiş doğal ürünler',
    imagePosition: '82% 45%',
  },
  {
    slug: 'glutensiz',
    title: 'Glutensiz',
    description: 'Glutensiz yaşam için özenli alternatifler.',
    href: '/urunler?kategori=glutensiz',
    image: storeImage,
    imageAlt: 'OBAM ORGANİK mağazasındaki kemerli ürün reyonları',
    imagePosition: '90% 60%',
  },
  {
    slug: 'yoresel-urunler',
    title: 'Yöresel Ürünler',
    description: 'Üreticisinden gelen yerel ve seçkin tatlar.',
    href: '/urunler?kategori=yoresel-urunler',
    image: storeImage,
    imageAlt: 'Mağaza raflarında yerel ve doğal ürün seçkisi',
    imagePosition: '71% 75%',
  },
  {
    slug: 'vegan-gida',
    title: 'Vegan Gıda',
    description: 'Bitki bazlı, sade ve lezzetli seçenekler.',
    href: '/urunler?kategori=vegan-gida',
    image: storeImage,
    imageAlt: 'Doğal ürünlerin sergilendiği ahşap mağaza rafları',
    imagePosition: '53% 55%',
  },
  {
    slug: 'sarkuteri',
    title: 'Şarküteri',
    description: 'Peynirden zeytine, sofraya özenli dokunuşlar.',
    href: '/urunler?kategori=sarkuteri',
    image: storeImage,
    imageAlt: 'OBAM ORGANİK mağazasının seçkin şarküteri tezgâhı',
    imagePosition: '12% 78%',
  },
  {
    slug: 'icecekler',
    title: 'Soğuk İçecek & Kafe',
    description: 'Taze içecekler ve küçük bir mola için.',
    href: '/urunler?kategori=icecekler',
    image: cafeImage,
    imageAlt: 'OBAM ORGANİK butik kafesinde kahve tezgâhı ve içecek dolabı',
    imagePosition: '75% 53%',
  },
]

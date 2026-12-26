import cafeImage from '../assets/magaza-kafe.jpg'
import storeImage from '../assets/magaza-ic-mekan.jpg'

export const homeExperience = {
  featured: {
    eyebrow: 'Sevilen seçkiler',
    title: 'Öne çıkan lezzetler',
    description:
      'Güvenilir üreticilerden, sofranıza özenle seçilmiş ürünler.',
    allCategoriesLabel: 'Tümü',
    searchLabel: 'Seçkide ara',
    searchPlaceholder: 'Ürün adı yazın',
    emptyMessage: 'Bu aramayla eşleşen bir ürün bulamadık.',
    categoryTabsLabel: 'Öne çıkan ürün kategorileri',
    allProductsAction: 'Tüm ürünleri keşfet',
  },
  delicatessen: {
    eyebrow: 'Şarküteri & gurme',
    title: 'Sofranın küçük ritüellerine.',
    description:
      'Olgunlaştırılmış peynirler, özenle seçilmiş zeytinler ve yöresel lezzetler; paylaşmaya değer sofralar için bir arada.',
    note: 'Her ürün, lezzeti ve kaynağı düşünülerek seçilir.',
    action: 'Şarküteri seçkisini keşfet',
    href: '/urunler?kategori=sarkuteri',
    image: storeImage,
    imageAlt: 'OBAM ORGANİK mağazasında ahşap raflar ve şarküteri tezgâhı',
  },
  cafe: {
    eyebrow: 'Kafe & bar',
    title: 'Günün telaşına küçük, iyi bir mola.',
    description:
      'Nitelikli kahveler, ferahlatıcı kombucha ve mevsimin taze içecekleriyle mağazamızda kısa bir nefes.',
    action: 'Kafe menüsünü görün',
    href: '/kafe',
    image: cafeImage,
    imageAlt: 'OBAM ORGANİK mağazasının sıcak ışıklı butik kafe alanı',
  },
  story: {
    eyebrow: 'Bizim hikâyemiz',
    title: 'İyi ürünün arkasında iyi bir tercih vardır.',
    description:
      'Üreticisini tanıdığımız, içeriğine güvendiğimiz ve gönül rahatlığıyla paylaşabileceğimiz ürünleri bir araya getiriyoruz.',
    action: 'Hikâyemizi okuyun',
    href: '/hikayemiz',
    image: storeImage,
    imageAlt: 'Özenle düzenlenmiş ahşap reyonlarıyla OBAM ORGANİK mağazası',
    previewValues: ['Güvenilir kaynak', 'Katkısız seçki', 'Özenli teslimat'],
  },
}

export const visitContent = {
  eyebrow: 'Mağazamıza bekleriz',
  title: 'İyi bir mola, yanı başınızda.',
  description:
    'Seçkimizi yakından keşfedin, kafe köşemizde kendinize bir mola verin.',
  mapLabel: 'Mağaza konumu',
  mapNote: 'Harita, adres bilgisi netleştiğinde burada paylaşılacaktır.',
  addressLabel: 'Adres',
  hoursLabel: 'Çalışma saatleri',
  action: 'İletişim bilgileri',
  href: '/iletisim',
}

export const cafePage = {
  title: 'Kafe & Bar',
  eyebrow: 'Kahve • soğuk içecek • kısa mola',
  description:
    'Nitelikli kahve, ferahlatıcı içecekler ve mağazamızın içinde sakin bir mola.',
  image: cafeImage,
  imageAlt: 'OBAM ORGANİK butik kafesinde kahve tezgâhı ve içecek dolabı',
  menuEyebrow: 'Günün menüsü',
  menuTitle: 'Küçük bir mola için',
  menuDescription:
    'Menümüz mevsime ve günlük hazırlığa göre değişebilir. Güncel seçenekler için mağazamıza uğrayın.',
  menuPriceNote: 'Güncel bilgi için mağazamıza danışın.',
  productAction: 'Ürünü incele',
  menu: [
    {
      name: 'Espresso',
      description: 'Yoğun aromalı, kısa ve dengeli bir kahve molası.',
      category: 'Kahve',
    },
    {
      name: 'Filtre Kahve',
      description: 'Günün her saatine eşlik eden yumuşak içimli kahve.',
      category: 'Kahve',
    },
    {
      name: 'Zencefilli Kombucha',
      description: 'Zencefil aromalı, ferahlatıcı soğuk içecek.',
      category: 'Soğuk içecek',
      productSlug: 'zencefilli-kombucha',
    },
    {
      name: 'Kefir',
      description: 'Soğuk servis edilen sade ve ferah bir seçenek.',
      category: 'Soğuk içecek',
    },
    {
      name: 'Soğuk Sıkım Nar Suyu',
      description: 'Narın ekşi-tatlı dengesini taşıyan taze bir mola.',
      category: 'Soğuk içecek',
      productSlug: 'soguk-sikim-nar-suyu',
    },
  ],
  visitAction: 'Mağazamıza ulaşın',
  visitHref: '/iletisim',
}

export const storyPage = {
  title: 'İyi seçilmiş olanın hikâyesi.',
  description:
    'OBAM ORGANİK; güvenilir üreticileri, katkısız ürünleri ve özenli mağaza deneyimini aynı sofrada buluşturur.',
  eyebrow: 'Hikâyemiz',
  image: storeImage,
  imageAlt: 'OBAM ORGANİK mağazasında özenle sunulan doğal ürünler',
  introduction:
    'OBAM ORGANİK’te alışverişi yalnızca ürün seçmek olarak görmüyoruz. Bir ürünün nereden geldiğini, nasıl üretildiğini ve sofranıza nasıl ulaşacağını önemsiyoruz.',
  body:
    'Bu nedenle seçkimizi güvenilir üreticilerle kurduğumuz ilişkilere, sade içeriklere ve günlük hayatın içinde gerçekten yer bulacak lezzetlere göre oluşturuyoruz. Mağazamızdaki butik kafe ise bu keşfe kısa ve keyifli bir mola ekliyor.',
  values: [
    {
      title: 'Güvenilir kaynak',
      description:
        'Üreticisini ve ürünün hikâyesini önemseyen, şeffaf bir seçki.',
    },
    {
      title: 'Katkısız seçki',
      description:
        'İçeriği anlaşılır, niteliğiyle öne çıkan ürünlere öncelik.',
    },
    {
      title: 'Özenli teslimat',
      description:
        'Siparişten teslimata kadar ürüne ve sofranıza gösterilen dikkat.',
    },
  ],
  visitAction: 'Bizi mağazada tanıyın',
  visitHref: '/iletisim',
  valuesEyebrow: 'Seçimimizin temelinde',
  valuesTitle: 'Değerlerimiz',
}

export const contactPage = {
  eyebrow: 'İletişim',
  title: 'Size nasıl yardımcı olabiliriz?',
  description:
    'Ürün seçkimiz, mağaza ziyareti veya kafe deneyimiyle ilgili bize not bırakın.',
  formTitle: 'Bize yazın',
  nameLabel: 'Ad soyad',
  emailLabel: 'E-posta adresi',
  phoneLabel: 'Telefon (isteğe bağlı)',
  messageLabel: 'Mesajınız',
  submitLabel: 'Mesajı gözden geçir',
  successMessage:
    'Form doğrulandı. Bu demo sürümünde mesajınız gönderilmedi veya kaydedilmedi.',
}

export const productDetailCopy = {
  breadcrumbLabel: 'Sayfa yolu',
  productsLabel: 'Ürünler',
  quantityLabel: 'Ürün adedi',
  decreaseQuantity: 'Adedi azalt',
  increaseQuantity: 'Adedi artır',
}

export const legalPages = {
  kvkk: {
    title: 'KVKK Aydınlatma Metni',
    description:
      'OBAM ORGANİK kişisel verilerin korunmasına ilişkin bilgilendirme alanı.',
  },
  'mesafeli-satis-sozlesmesi': {
    title: 'Mesafeli Satış Sözleşmesi',
    description:
      'OBAM ORGANİK mesafeli satış bilgilendirme alanı.',
  },
  'iade-kosullari': {
    title: 'İade Koşulları',
    description: 'OBAM ORGANİK iade koşullarına ilişkin bilgilendirme alanı.',
  },
} as const

export const legalCopy = {
  eyebrow: 'Yasal bilgilendirme',
  notice:
    'Bu metin yayına hazır resmî belge değildir. İşletme ve satış süreçlerine ait bilgiler tamamlandıktan sonra uzman görüşüyle hazırlanıp yayımlanmalıdır.',
  action: 'İletişim sayfasına dön',
}

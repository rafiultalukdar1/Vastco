import { images } from '../assets/images';
import { labels } from './site';

/**
 * Builds the placeholder products the original pages repeated by hand.
 * Odd items use thumb1 and even items use thumb2, exactly like the source markup.
 * Swap this for an API call when real data is available.
 */
export function buildProducts(count, { withExtraImages = false, extraCount = count } = {}) {
  return Array.from({ length: count }, (_, i) => {
    const isOdd = i % 2 === 0;
    return {
      id: i + 1,
      brand: labels.brand,
      name: labels.productName,
      image: isOdd ? images.thumb1 : images.thumb2,
      extraImages:
        withExtraImages && i < extraCount
          ? isOdd
            ? [images.smallThumb1, images.smallThumb2]
            : [images.smallThumb3, images.smallThumb2]
          : [],
    };
  });
}

// Home: "本日推薦｜NEW" – 6 products with extra thumbnails
export const recommendedProducts = buildProducts(6, { withExtraImages: true });

// Home: each material section shows 8 products
export const sectionProducts = buildProducts(8);

// Product list page: 24 products, the first 6 with extra thumbnails
export const listProducts = buildProducts(24, { withExtraImages: true, extraCount: 6 });

export const homeSections = [
  { id: 'tiles', title: '磁磚', subLinks: ['木紋', '金屬', '文化石', '大理石'] },
  { id: 'bath', title: '衛浴', subLinks: ['木紋', '金屬', '文化石', '大理石'] },
];

export const historyImages = [images.thumb1, images.thumb2, images.smallThumb2, images.smallThumb3];

export const platesInspiration = {
  title: '靈感調色板',
  images: [images.plate1, images.plate1, images.plate2, images.plate2, images.plate3, images.plate3],
};

export const platesStory = {
  title: '色彩故事｜色彩',
  images: Array(5).fill(images.plate4),
};

// ---- Product detail page ----
const filler = '內容'.repeat(216);

export const productDetail = {
  name: labels.productName,
  description: filler,
  gallery: [images.thumb1, images.thumb1, images.thumb1],
  introTitle: '商品介紹',
  introImage: images.productIntro,
  accordion: [
    { id: 'features', title: '特色', content: filler },
    { id: 'specs', title: '規格', content: filler },
    { id: 'colors', title: '顏色', content: filler },
    { id: 'moq', title: '最低數量', content: filler },
    { id: 'limits', title: '限制', content: filler },
  ],
};

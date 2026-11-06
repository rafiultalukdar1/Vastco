import {
  LuLayoutGrid,
  LuHammer,
  LuBath,
  LuPaintbrush,
  LuRows3,
  LuLayers,
  LuWrench,
  LuArmchair,
} from 'react-icons/lu';

export const routes = {
  home: '/',
  products: '/products',
  product: (id = 1) => `/products/${id}`,
};

/** Category links shown in the slider under the header (and in the product-list sidebar). */
export const categoryLinks = [
  '機具',
  '衛浴設備',
  '塗料',
  '木地板',
  '系統板材',
  '五金配件',
  '家具',
  '磁磚',
  // The original markup repeated the first three so the loop slider has enough slides.
  '機具',
  '衛浴設備',
  '塗料',
];

/** Sidebar category list on the product list page. */
export const sidebarCategories = ['磁磚', '機具', '衛浴設備', '塗料', '木地板', '系統板材', '五金配件', '家具'];

/** Sticky quick-nav on the left of the home page. */
export const quickNav = [
  { label: '磁磚', icon: LuLayoutGrid },
  { label: '機具', icon: LuHammer },
  { label: '衛浴', icon: LuBath },
  { label: '塗料', icon: LuPaintbrush },
  { label: '木地板', icon: LuRows3 },
  { label: '板材', icon: LuLayers },
  { label: '五金', icon: LuWrench },
  { label: '家具', icon: LuArmchair },
];

export const noticeMessages = ['網站上線囉', '網站上線囉'];

export const recommendedCategories = [
  '家具',
  '磁磚',
  '磁磚機具',
  '衛浴設備',
  '塗料',
  '木地板',
  '系統板材',
  '五金配件',
  '木工機具',
];

export const footerColumns = [
  {
    title: '關於我們',
    links: ['品牌故事', '網站規則', '會員註冊', 'Q&A'],
  },
  {
    title: '了解商品',
    links: ['商品瀏覽', '運費試算', '成本試算'],
  },
  {
    title: '相關合作',
    links: ['品牌合作'],
  },
  {
    title: '聯絡我們',
    links: ['聯絡信箱', '連路電話', '統一編號'],
  },
];

// The original footer repeats these three links in a sixth "actions" column.
export const footerActions = ['聯絡信箱', '連路電話', '統一編號'];

export const labels = {
  search: '搜尋',
  register: '會員註冊',
  login: '會員登入',
  browseProduct: '瀏覽商品',
  brand: '品牌',
  productName: '商品名稱',
  history: '瀏覽記錄',
};

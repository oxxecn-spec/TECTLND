/**
 * 全站配置中心 — 导航、联系、品牌信息集中管理
 * 改导航/联系方式只需改这里，所有页面自动同步
 */
export const SITE = {
  name: 'MBORMC',
  domain: 'https://www.mbormc.com',
  whatsapp: 'https://wa.me/8613536600067',
  whatsappText: '+86 135 3660 0067',
  email: 'dporo@qq.com',
  wechat: 'FSMBOR',
  tagline: 'Custom Screens, Made to Measure',
  hq: 'Foshan, Guangdong, China',
};

/** 头部主导航（9项，全站统一） */
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Global Network', href: '/countries' },
  { label: 'Toolkits', href: '/toolkits' },
  { label: 'About', href: '/about' },
  { label: 'Articles', href: '/articles' },
  { label: 'FAQ', href: '/faq' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Contact', href: '/contact' },
];

/** 底部四列导航 */
export const FOOTER_COLS = [
  {
    title: 'Products',
    links: [
      { label: 'FD01 Pet-Proof Door', href: '/products/fd01' },
      { label: 'FD04 Filter Screen', href: '/products/fd04' },
      { label: 'H01 Invisible Screen', href: '/products/h01' },
      { label: 'H05 Magnetic Screen', href: '/products/h05' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About MBORMC', href: '/about' },
      { label: 'Global Network', href: '/countries' },
      { label: 'Articles', href: '/articles' },
      { label: 'Guides & How-Tos', href: '/guides' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Shipping', href: '/shipping' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Toolkits',
    links: [
      { label: 'All Toolkits', href: '/toolkits' },
      { label: 'Complete Archive — all 5', href: '/toolkits/complete-archive' },
      { label: 'Shop Operation Kit', href: '/toolkits/shop-operation-kit' },
      { label: 'Factory Production & QC', href: '/toolkits/factory-qc-kit' },
      { label: 'Window Factory Full-Process', href: '/toolkits/large-scale-factory-suite' },
      { label: 'Industry Master Bundle', href: '/toolkits/master-bundle' },
      { label: 'Homeowner Planning Kit', href: '/toolkits/homeowner-diy-kit' },
    ],
  },
];

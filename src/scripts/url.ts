// 依 base 組網址，掛自訂網域前後都能用
export const u = (p = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${p.replace(/^\//, '')}`;
};
export const IG = 'https://www.instagram.com/zedashare/';

export const FRIENDLY_URL='https://tetherd.thanoslabs.org';
export const PAGES_URL='https://thanoslabs.github.io/tetherd';
export function shareUrl(path,preferred=import.meta.env?.VITE_SHARE_BASE_URL??FRIENDLY_URL){
 const base=typeof preferred==='string'&&preferred.trim()?preferred.trim():PAGES_URL;
 return base.replace(/\/+$/,'')+'/'+path.replace(/^\/+/, '');
}

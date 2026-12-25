import {useEffect,useState} from 'react';
// Real photographs from Wikimedia Commons, with author and licence read from the file page
export default function Photo({file,alt}){
 const [p,set]=useState(null);
 useEffect(()=>{fetch('https://commons.wikimedia.org/w/api.php?origin=*&format=json&action=query&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1000&titles='+encodeURIComponent('File:'+file))
  .then(r=>r.json()).then(j=>{const i=Object.values(j.query.pages)[0]?.imageinfo?.[0];if(i){const m=i.extmetadata,t=k=>(m[k]?.value||'').replace(/<[^>]*>/g,'').trim();
   set({src:i.thumburl,page:i.descriptionurl,by:t('Artist'),lic:t('LicenseShortName')})}}).catch(()=>{})},[file]);
 if(!p)return null;
 return <figure className="photo"><img src={p.src} alt={alt} loading="lazy"/><figcaption>{alt}. <a href={p.page} target="_blank" rel="noreferrer">Photo: {p.by||'Wikimedia Commons'}{p.lic&&', '+p.lic}</a></figcaption></figure>;
}

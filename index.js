import{a as E,S as P,i as n}from"./assets/vendor-Do60_h77.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const l of t.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function a(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function s(e){if(e.ep)return;e.ep=!0;const t=a(e);fetch(e.href,t)}})();const q="https://pixabay.com/api/",B="55604014-8dd2845cb4f0c2c876bab87c6",d=15;async function f(o,r){return(await E.get(q,{params:{key:B,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:r,per_page:d}})).data}const p=document.querySelector(".gallery"),g=document.querySelector(".loader"),m=document.querySelector(".load-more"),R=new P(".gallery a",{captionsData:"alt",captionDelay:250});function y(o){const r=o.map(({webformatURL:a,largeImageURL:s,tags:e,likes:t,views:l,comments:S,downloads:v})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${s}">
          <img
            class="gallery-image"
            src="${a}"
            alt="${e}"
            loading="lazy"
          />
        </a>
        <ul class="gallery-info">
          <li><span class="info-label">Likes</span><span class="info-value">${t}</span></li>
          <li><span class="info-label">Views</span><span class="info-value">${l}</span></li>
          <li><span class="info-label">Comments</span><span class="info-value">${S}</span></li>
          <li><span class="info-label">Downloads</span><span class="info-value">${v}</span></li>
        </ul>
      </li>
    `).join("");p.insertAdjacentHTML("beforeend",r),R.refresh()}function F(){p.innerHTML=""}function h(){g.classList.remove("is-hidden")}function L(){g.classList.add("is-hidden")}function b(){m.classList.remove("is-hidden")}function w(){m.classList.add("is-hidden")}const M=document.querySelector(".form"),$=document.querySelector(".load-more");let c="",i=1,u=0;M.addEventListener("submit",C);$.addEventListener("click",O);async function C(o){o.preventDefault();const r=o.currentTarget,a=r.elements["search-text"].value.trim();if(a===""){n.warning({message:"Please enter a search query!",position:"topRight"});return}c=a,i=1,F(),w(),h();try{const s=await f(c,i);if(u=s.totalHits,s.hits.length===0){n.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",backgroundColor:"#EF4040",messageColor:"#FFFFFF"});return}y(s.hits),i*d>=u?n.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}):b()}catch{n.error({message:"Something went wrong. Please try again later!",position:"topRight"})}finally{L(),r.reset()}}async function O(){i+=1,w(),h();try{const o=await f(c,i);y(o.hits),x(),i*d>=u?n.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}):b()}catch{n.error({message:"Something went wrong. Please try again later!",position:"topRight"})}finally{L()}}function x(){const o=document.querySelector(".gallery .gallery-item");if(!o)return;const{height:r}=o.getBoundingClientRect();window.scrollBy({top:r*2,behavior:"smooth"})}
//# sourceMappingURL=index.js.map

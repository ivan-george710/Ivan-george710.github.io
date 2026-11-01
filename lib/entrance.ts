// Runs in the document head before paint. Storage failures fall back to this document's state.
export const entranceBootstrap = `(()=>{let entered=false;try{entered=sessionStorage.getItem('ig-experience-entered')==='1'}catch{}const home=location.pathname.replace(/\\/+$/,'')==='';document.documentElement.dataset.entrance=home&&!entered?'pending':'entered';if(!home){try{sessionStorage.setItem('ig-experience-entered','1')}catch{}}})();`;


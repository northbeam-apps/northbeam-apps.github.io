/* Liquid Glass: on by default, pf_ds=classic switches it off */
(function(){try{var v=localStorage.getItem('pf_ds');if(v!=='classic'){document.documentElement.setAttribute('data-ds','liquid-glass');}}catch(e){document.documentElement.setAttribute('data-ds','liquid-glass');}
window.pfSetDesign=function(name){try{localStorage.setItem('pf_ds',name);}catch(e){}if(name==='classic'){document.documentElement.removeAttribute('data-ds');}else{document.documentElement.setAttribute('data-ds','liquid-glass');}};})();

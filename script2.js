(function(){const q=id=>document.getElementById(id),fr=q('lvp-fr');if(!fr)return;
let url=null,ok=false;const Q=[];
function load(){if(url)return;const src=q('lvp-src').textContent.replace('data-theme="dark"','data-theme="'+document.documentElement.dataset.theme+'"').replace(/<\\\/script/g,'</script');url=URL.createObjectURL(new Blob([src],{type:'text/html'}));fr.src=url;q('lvp-ov').hidden=true}
fr.addEventListener('load',()=>{if(!url)return;ok=true;Q.splice(0).forEach(m=>fr.contentWindow.postMessage(m,'*'))});
function send(m){load();ok?fr.contentWindow.postMessage(m,'*'):Q.push(m)}
q('lvp-ov').onclick=load;
const J=[['Log in','32'],['Home','102'],['Assets','41'],['Add asset','45'],['Documents','50'],['Nominees','71'],['Trusted person','60'],['Privacy controls','84']];
q('lvp-j').innerHTML=J.map(j=>'<button class="chipb" type="button" data-id="'+j[1]+'">'+j[0]+'</button>').join('');
q('lvp-j').onclick=e=>{const b=e.target.closest('[data-id]');if(b)send({lv:'go',id:b.dataset.id})};
q('lvp-rs').onclick=()=>send({lv:'go',id:'101'});
q('lvp-go').onclick=()=>{send({lv:'go',id:'41'});q('lvp-st').scrollIntoView({behavior:'smooth',block:'center'})};
q('lvp-tap').onclick=e=>{const b=e.currentTarget;b.classList.toggle('on');send({lv:'tap',on:b.classList.contains('on')})};
q('lvp-fs').onclick=()=>{load();window.open(url,'_blank')};
})();

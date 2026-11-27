
(function(){
  var tr=document.getElementById('cliTr');if(!tr)return;
  /* duplica a lista para o loop ficar contínuo */
  Array.prototype.slice.call(tr.children).forEach(function(li){var c=li.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelector('img').alt='';tr.appendChild(c)});
  /* linhas de nível de fundo */
  var s=document.querySelector('.cli-topo');s.setAttribute('viewBox','0 0 1200 400');s.setAttribute('preserveAspectRatio','none');
  var h='';for(var k=0;k<14;k++){var p='M0 '+(60+k*22);for(var x=0;x<=1200;x+=60){p+=' L'+x+' '+(60+k*22+Math.sin(x/130+k*.6)*26+Math.cos(x/70-k)*10)}h+='<path d="'+p+'"/>'}
  s.innerHTML=h;
})();

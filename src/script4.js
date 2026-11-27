
/* FAQ: todas fechadas; ao abrir uma, fecha a que estava aberta */
(function(){
  var items=document.querySelectorAll('.faq details');
  items.forEach(function(d){
    d.addEventListener('toggle',function(){
      if(!d.open)return;
      items.forEach(function(o){if(o!==d&&o.open)o.open=false});
    });
  });
})();

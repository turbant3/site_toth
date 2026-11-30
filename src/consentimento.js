/* ====== Aviso de cookies (LGPD) + Consent Mode do Google ======
   Escolha guardada em localStorage ("toth_cookies" = granted | denied). */
(function(){
  var KEY="toth_cookies", box=document.getElementById("ckBanner");
  if(!box) return;
  function ler(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function gravar(v){ try{ localStorage.setItem(KEY, v); }catch(e){} }
  function aplicar(v){
    try{ if(typeof gtag==="function") gtag("consent","update",{analytics_storage:v}); }catch(e){}
  }
  function fechar(){ box.hidden = true; }
  function abrir(){ box.hidden = false; }
  document.getElementById("ckSim").addEventListener("click", function(){ gravar("granted"); aplicar("granted"); fechar(); });
  document.getElementById("ckNao").addEventListener("click", function(){ gravar("denied"); aplicar("denied"); fechar(); });
  var re = document.getElementById("abrirCookies");
  if(re) re.addEventListener("click", function(){ abrir(); document.getElementById("ckSim").focus(); });
  var v = ler();
  if(v !== "granted" && v !== "denied") abrir();
})();

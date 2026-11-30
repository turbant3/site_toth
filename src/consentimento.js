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
  /* Pixel da Meta: só é carregado depois do consentimento */
  var PIXEL_ID = "1674775357468101";
  function carregarPixel(){
    if(window.__tothPixel) return; window.__tothPixel = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL_ID); fbq("track", "PageView");
  }
  function pixelRevogar(){ try{ if(window.fbq) fbq("consent","revoke"); window.__tothPixelOff = true; }catch(e){} }
  function pixelConceder(){ window.__tothPixelOff = false; try{ if(window.fbq) fbq("consent","grant"); }catch(e){} carregarPixel(); }
  function fechar(){ box.hidden = true; }
  function abrir(){ box.hidden = false; }
  document.getElementById("ckSim").addEventListener("click", function(){ gravar("granted"); aplicar("granted"); pixelConceder(); fechar(); });
  document.getElementById("ckNao").addEventListener("click", function(){ gravar("denied"); aplicar("denied"); pixelRevogar(); fechar(); });
  var re = document.getElementById("abrirCookies");
  if(re) re.addEventListener("click", function(){ abrir(); document.getElementById("ckSim").focus(); });
  var v = ler();
  if(v === "granted") pixelConceder();
  if(v !== "granted" && v !== "denied") abrir();
})();

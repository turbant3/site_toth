/* ====== Quem somos: história com rolagem ======
   Liga o modo de seção fixa (.qs-on) em telas largas e sem "reduzir movimento".
   Fora disso a seção é uma sequência comum, totalmente legível. */
(function(){
  var sec = document.getElementById("sobre");
  if(!sec || !sec.classList.contains("qs")) return;
  var track = document.getElementById("qsTrack");
  var stk = track && track.querySelector(".qs-stk");
  if(!stk) return;
  var dots = [].slice.call(sec.querySelectorAll(".qs-rail li"));
  var topbar = document.querySelector("header.top");
  var ETAPAS = ["quem_somos","missao","visao","valores"];
  var vistas = {}, last = -1, tick = 0;
  var rmq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var wq = window.matchMedia("(min-width:821px) and (min-height:620px)");

  /* frases grandes: palavra por palavra */
  [].forEach.call(sec.querySelectorAll("[data-words]"), function(el){
    var palavras = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    palavras.forEach(function(w, i){
      var o = document.createElement("span"); o.className = "w";
      var n = document.createElement("span"); n.className = "wi"; n.style.setProperty("--k", i); n.textContent = w;
      o.appendChild(n); el.appendChild(o); el.appendChild(document.createTextNode(" "));
    });
  });

  /* curvas de nível */
  function anel(cx, cy, r, s){
    var d = "", n = 90;
    for(var i = 0; i <= n; i++){
      var a = i / n * Math.PI * 2, k = 1 + .16 * Math.sin(a * 2 + s) + .09 * Math.sin(a * 3 + s * 1.7) + .05 * Math.sin(a * 5 + s * .6);
      d += (i ? "L" : "M") + (cx + Math.cos(a) * r * k * 1.25).toFixed(1) + " " + (cy + Math.sin(a) * r * k * .86).toFixed(1);
    }
    return d + "Z";
  }
  var g = document.getElementById("qsRings");
  if(g){
    var NS = "http://www.w3.org/2000/svg";
    for(var i = 1; i <= 24; i++){
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", anel(400, 400, i * 15, 2.2 + i * .07));
      p.setAttribute("class", "ring" + (i % 5 === 0 ? " m" : ""));
      g.appendChild(p);
    }
  }

  function ativo(){ return wq.matches && !rmq.matches; }
  function altura(){ return topbar ? topbar.offsetHeight : 57; }

  function atualizar(){
    if(!ativo()) return;
    var hh = altura();
    sec.style.setProperty("--hh", hh + "px");
    var r = track.getBoundingClientRect();
    var total = track.offsetHeight - stk.offsetHeight;
    if(total <= 0) return;
    var p = Math.min(1, Math.max(0, (hh - r.top) / total));
    track.style.setProperty("--p", p.toFixed(4));
    var s = Math.min(3, Math.floor(p * 4));
    if(s !== last){
      last = s;
      stk.setAttribute("data-step", String(s));
      dots.forEach(function(d, i){ d.classList.toggle("on", i <= s); d.classList.toggle("cur", i === s); });
      if(!vistas[s] && p > 0 && p < 1){
        vistas[s] = 1;
        try{ if(typeof gtag === "function") gtag("event", "sobre_etapa", {etapa: ETAPAS[s], transport_type: "beacon"}); }catch(e){}
      }
    }
  }

  function modo(){
    var on = ativo();
    sec.classList.toggle("qs-on", on);
    if(!on){
      stk.setAttribute("data-step", "0"); last = -1;
      track.style.removeProperty("--p"); sec.style.removeProperty("--hh");
    }
    atualizar();
  }

  window.addEventListener("scroll", function(){
    if(!tick){ tick = 1; requestAnimationFrame(function(){ tick = 0; atualizar(); }); }
  }, {passive: true});
  window.addEventListener("resize", function(){ last = -1; atualizar(); });
  [wq, rmq].forEach(function(q){
    if(q.addEventListener) q.addEventListener("change", modo); else if(q.addListener) q.addListener(modo);
  });
  modo();
})();

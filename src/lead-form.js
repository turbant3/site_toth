/* ---------- pedido de avaliação (vai para o CRM da TOTH) ---------- */
(function(){
  var f = document.getElementById("lead-form");
  if(!f) return;
  var ENDPOINT = "https://abxaeyaetycoweftqvlv.supabase.co/functions/v1/site-lead";
  var inicio = Date.now();
  var aviso = document.getElementById("lead-aviso");
  var botao = f.querySelector("button[type=submit]");

  f.addEventListener("submit", function(e){
    e.preventDefault();
    var d = f.elements, tri = document.getElementById("triagem-form").elements;
    var digitos = d.telefone.value.replace(/\D/g, "");
    aviso.className = "lead-aviso erro";
    if(d.nome.value.trim().length < 2 || digitos.length < 10){ aviso.textContent = "Informe seu nome e um telefone com DDD."; return; }
    if(!d.consentimento.checked){ aviso.textContent = "Marque a concordância para podermos entrar em contato."; return; }
    aviso.textContent = "";
    botao.disabled = true; botao.textContent = "Enviando…";
    fetch(ENDPOINT, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        nome: d.nome.value, telefone: d.telefone.value, email: d.email.value, empresa: d.empresa.value,
        municipio: d.municipio.value, mensagem: d.mensagem.value, apelido: d.apelido.value,
        consentimento: true, tempo: Date.now() - inicio,
        setor: SETOR_LABEL[tri.setor.value], situacao: SIT_LABEL[tri.situacao.value]
      })
    }).then(function(r){ return r.json().then(function(j){ if(!r.ok || !j.ok) throw new Error(j.error); }); })
      .then(function(){
        f.reset();
        botao.textContent = "Pedido enviado";
        aviso.className = "lead-aviso ok";
        aviso.textContent = "Recebemos o seu pedido. A TOTH vai entrar em contato.";
        try{ if(typeof gtag === "function") gtag("event", "generate_lead", {method: "formulario"}); }catch(x){}
        try{ if(window.fbq && !window.__tothPixelOff) fbq("track", "Lead", {content_name: "formulario"}); }catch(x){}
      })
      .catch(function(err){
        botao.disabled = false; botao.textContent = "Quero uma avaliação";
        aviso.textContent = (err && err.message && err.message.indexOf("fetch") < 0) ? err.message : "Não foi possível enviar. Fale com a gente pelo WhatsApp.";
      });
  });
})();

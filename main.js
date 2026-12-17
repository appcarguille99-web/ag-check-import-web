(function () {
  'use strict';
  // ---- Configuración (edita aquí) ----
  var WHATSAPP = '34644870593';
  var EMAIL = 'info@agcheckimport.es';
  // Crea un formulario gratis en https://formspree.io y pega aquí su URL, p. ej. https://formspree.io/f/abcdwxyz
  var FORM_ENDPOINT = 'https://formspree.io/f/TU_ID';

  // Menú móvil
  var menuBtn = document.getElementById('menuBtn'), mobileNav = document.getElementById('mobileNav');
  if (menuBtn && mobileNav) menuBtn.addEventListener('click', function () {
    var o = mobileNav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o));
  });

  // Desplegables
  var dds = document.querySelectorAll('.nav-dropdown');
  function closeAll(except) {
    dds.forEach(function (d) { if (d !== except) { d.classList.remove('open'); d.querySelector('.nav-drop-trigger').setAttribute('aria-expanded', 'false'); } });
  }
  dds.forEach(function (d) {
    var t = d.querySelector('.nav-drop-trigger');
    t.addEventListener('click', function (e) {
      e.stopPropagation(); closeAll(d);
      var o = d.classList.toggle('open'); t.setAttribute('aria-expanded', String(o));
    });
  });
  document.addEventListener('click', function () { closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });

  // Formularios
  var map = { coche: 'Inspección precompra de coche', moto: 'Inspección precompra de motocicleta', busqueda: 'Búsqueda nacional',
    importacion: 'Inspección internacional / importación', dgt: 'Informe DGT', asesoramiento: 'Asesoramiento en la compra',
    nombre: 'Gestión de cambio de nombre', seguros: 'Seguros' };
  var param = new URLSearchParams(location.search).get('servicio');

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var sel = form.elements['Servicio'];
    if (sel && param && map[param]) {
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === map[param]) sel.selectedIndex = i;
    }
    var status = form.querySelector('.form-status');
    function say(m, c) { status.textContent = m; status.className = 'form-status ' + (c || ''); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements['_gotcha'].value) return;
      var data = new FormData(form), lines = ['Hola, soy ' + (data.get('Nombre') || '') + '.'];
      data.forEach(function (v, k) { if (v && k !== 'Nombre' && k !== '_gotcha' && k !== 'Consentimiento') lines.push(k.replace(/_/g, ' ') + ': ' + v); });
      var text = lines.join('\n');

      if (FORM_ENDPOINT.indexOf('TU_ID') !== -1) {
        say('Abriendo WhatsApp con tu consulta…', 'ok');
        window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        return;
      }
      var btn = form.querySelector('button[type=submit]'); btn.disabled = true; say('Enviando…');
      fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); say('¡Gracias! Hemos recibido tu consulta y te responderemos lo antes posible.', 'ok'); })
        .catch(function () { say('No se ha podido enviar. Escríbenos por WhatsApp o a ' + EMAIL + '.', 'err'); })
        .then(function () { btn.disabled = false; });
    });
  });
})();

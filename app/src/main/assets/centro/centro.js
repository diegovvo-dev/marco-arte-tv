/* Centro de control del cuarto — pantalla vertical (Atvio parada, orilla de abajo a la derecha).
   Día: azul tecnológico. Noche (botón OK): negro, la misma información, atenuada y cálida.
   Esta versión pinta el diseño con datos de ejemplo; las fuentes reales se conectan después. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }

  // ------------------------------------------------------------ Íconos (un solo color)
  var T = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var I = {
    sol: '<svg viewBox="0 0 32 32" ' + T + '><circle cx="16" cy="16" r="6"/><path d="M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3M7.2 7.2l2.1 2.1M22.7 22.7l2.1 2.1M7.2 24.8l2.1-2.1M22.7 9.3l2.1-2.1"/></svg>',
    luna: '<svg viewBox="0 0 32 32" ' + T + '><path d="M25.5 19.5A10.5 10.5 0 0 1 12.5 6.5a10.5 10.5 0 1 0 13 13z"/></svg>',
    nube: '<svg viewBox="0 0 32 32" ' + T + '><path d="M10 24.5h13a5 5 0 0 0 .6-9.96A7.5 7.5 0 0 0 9.3 15.6 4.5 4.5 0 0 0 10 24.5z"/></svg>',
    parcial: '<svg viewBox="0 0 32 32" ' + T + '><path d="M11 5v2M4.6 11H6.6M6.5 6.5l1.4 1.4M15.5 6.5l-1.4 1.4"/><path d="M8.3 14.2A5 5 0 0 1 15.6 10"/><path d="M12 26h11a4.5 4.5 0 0 0 .5-8.97 6.5 6.5 0 0 0-12.4 1A4 4 0 0 0 12 26z"/></svg>',
    lluvia: '<svg viewBox="0 0 32 32" ' + T + '><path d="M10 19.5h13a5 5 0 0 0 .6-9.96A7.5 7.5 0 0 0 9.3 10.6 4.5 4.5 0 0 0 10 19.5z"/><path d="M12 23l-1.5 3.5M17 23l-1.5 3.5M22 23l-1.5 3.5"/></svg>',
    tormenta: '<svg viewBox="0 0 32 32" ' + T + '><path d="M10 19.5h13a5 5 0 0 0 .6-9.96A7.5 7.5 0 0 0 9.3 10.6 4.5 4.5 0 0 0 10 19.5z"/><path d="M17 19.5l-3 5h4l-2 4.5"/></svg>',
    alarma: '<svg viewBox="0 0 32 32" ' + T + '><circle cx="16" cy="17.5" r="10"/><path d="M16 12v6l3.5 2.5M5 6.5l4-3M27 6.5l-4-3"/></svg>',
    avion: '<svg viewBox="0 0 32 32" ' + T + '><path d="M4 18l8-1 6-11h3l-2.5 10.5 7-.5 2-3h2l-1 5 1 5h-2l-2-3-7-.5L21 30h-3l-6-11-8-1z" transform="rotate(-30 16 16)"/></svg>',
    calendario: '<svg viewBox="0 0 32 32" ' + T + '><rect x="4.5" y="6.5" width="23" height="21" rx="4"/><path d="M4.5 13h23M10.5 3.5v6M21.5 3.5v6"/></svg>',
    check: '<svg viewBox="0 0 32 32" ' + T + '><circle cx="16" cy="16" r="12"/><path d="M10.5 16.5l3.8 3.8 7.4-8"/></svg>',
    chispa: '<svg viewBox="0 0 32 32" ' + T + '><path d="M16 3.5c.9 6.4 3.3 10.6 12.5 12.5-9.2 1.9-11.6 6.1-12.5 12.5-.9-6.4-3.3-10.6-12.5-12.5C12.7 14.1 15.1 9.9 16 3.5z"/></svg>',
    casa: '<svg viewBox="0 0 32 32" ' + T + '><path d="M4.5 14.5L16 5l11.5 9.5V27a1 1 0 0 1-1 1h-6.5v-8h-8v8H5.5a1 1 0 0 1-1-1z"/></svg>',
    laptop: '<svg viewBox="0 0 32 32" ' + T + '><rect x="6" y="7" width="20" height="13.5" rx="2"/><path d="M3 24.5h26"/></svg>',
    consola: '<svg viewBox="0 0 32 32" ' + T + '><path d="M9 10h14a6 6 0 0 1 5.8 7.5l-1.2 4.8a3 3 0 0 1-5.1 1.3L19.6 21h-7.2l-2.9 2.6a3 3 0 0 1-5.1-1.3l-1.2-4.8A6 6 0 0 1 9 10z"/><path d="M10.5 14v4M8.5 16h4"/></svg>',
    tele: '<svg viewBox="0 0 32 32" ' + T + '><rect x="3.5" y="6" width="25" height="16.5" rx="2"/><path d="M11 27h10"/></svg>',
    tablet: '<svg viewBox="0 0 32 32" ' + T + '><rect x="6.5" y="3.5" width="19" height="25" rx="3"/><path d="M15 24.5h2"/></svg>',
    bocina: '<svg viewBox="0 0 32 32" ' + T + '><rect x="8.5" y="3.5" width="15" height="25" rx="3"/><circle cx="16" cy="18.5" r="5"/><path d="M16 9h.01"/></svg>',
    telefono: '<svg viewBox="0 0 32 32" ' + T + '><rect x="9" y="3.5" width="14" height="25" rx="3.5"/><path d="M14 7h4"/></svg>'
  };
  function icono(nombre) { return '<span class="icono">' + (I[nombre] || '') + '</span>'; }
  Array.prototype.forEach.call(document.querySelectorAll('[data-i]'), function (el) { el.innerHTML = I[el.getAttribute('data-i')] || ''; });

  // ------------------------------------------------------------ Datos de ejemplo
  function hoyA(h, m) { var d = new Date(); d.setHours(h, m || 0, 0, 0); return d; }
  function enDias(n, h, m) { var d = hoyA(h, m); d.setDate(d.getDate() + n); return d; }
  var EJEMPLO = {
    clima: { temp: 17, max: 25, min: 11, texto: 'Casi despejado', icono: 'luna', ciudad: 'La Magdalena Contreras',
      horas: [{ h: 'Ahora', i: 'luna', t: 17 }, { h: '3 a. m.', i: 'luna', t: 15 }, { h: '6 a. m.', i: 'nube', t: 13 },
              { h: '9 a. m.', i: 'parcial', t: 17 }, { h: '12 p. m.', i: 'sol', t: 23 }, { h: '3 p. m.', i: 'sol', t: 25 }] },
    alarma: enDias(1, 7, 0),
    cuenta: { titulo: 'Viajes', madrid: new Date(2027, 0, 12, 0, 5), londres: new Date(2027, 0, 9) },
    eventos: [
      { ini: hoyA(9, 0), fin: hoyA(10, 30), titulo: 'Taller de Algoritmos y Programación', lugar: 'IBERO' },
      { ini: hoyA(13, 0), fin: hoyA(14, 0), titulo: 'Comida con distribuidor', lugar: 'Polanco' },
      { ini: hoyA(19, 0), fin: hoyA(20, 0), titulo: 'Junta Los Primos', lugar: 'Videollamada' }
    ],
    manana: [
      { ini: enDias(1, 8, 0), titulo: 'Negocios Globales' },
      { ini: enDias(1, 17, 0), titulo: 'Entrega de muestras a restaurante' },
      { ini: enDias(3, 0, 0), titulo: 'Último día para pagar IBERO', todoElDia: true, color: '#ff3b30' },
      { ini: enDias(5, 19, 0), titulo: 'Junta Los Primos', color: '#ff9500' }
    ],
    pendientes: [
      { titulo: 'Agendar cita de visa en BLS', vence: 'Hoy', urgente: true },
      { titulo: 'Mandar cotización a Mesa de Noche', vence: 'Mañana 10:00' },
      { titulo: 'Subir ejercicio de Colab', vence: 'Viernes' },
      { titulo: 'Comprar cable USB‑C a HDMI', vence: '' }
    ],
    musica: { titulo: 'Vagabundo', artista: 'Sebastián Yatra, Manuel Turizo, Beéle', pos: 83, dur: 215, leido: Date.now(), sonando: true, portada: '' },
    aparatos: [
      { nombre: 'Laptop', icono: 'laptop', on: true, bateria: 66, carga: true, estado: '' },
      { nombre: 'iPad', icono: 'tablet', on: true, bateria: 54, estado: '' },
      { nombre: 'Sonos Diego', icono: 'bocina', on: true, estado: 'Sonando' },
      { nombre: 'TV', icono: 'tele', on: true, estado: 'Prendida' }
    ],
    divisas: [{ k: 'USD', v: 18.42, cambio: 0.31 }, { k: 'EUR', v: 21.39, cambio: -0.18 }, { k: 'GBP', v: 24.87, cambio: 0.05 }],
    actualizado: new Date()
  };
  var DATOS = EJEMPLO;

  // ------------------------------------------------------------ Formatos
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function dd(n) { return n < 10 ? '0' + n : '' + n; }
  // Colores del calendario: fondo transparente y texto más claro, como en el widget de Apple
  function rgb(hex) {
    hex = String(hex || '').replace('#', '');
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    var n = parseInt(hex, 16); if (isNaN(n)) n = 0x8e8e93;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function tinte(hex, a) { var c = rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function claro(hex) { var c = rgb(hex); return 'rgb(' + c.map(function (v) { return Math.round(v + (255 - v) * .35); }).join(',') + ')'; }
  function hora12(d, conAmPm) {
    var h = d.getHours(), m = d.getMinutes();
    var t = (h % 12 === 0 ? 12 : h % 12) + ':' + dd(m);
    return conAmPm ? t + (h < 12 ? ' a. m.' : ' p. m.') : t;
  }
  function falta(ms) {
    var min = Math.max(0, Math.round(ms / 60000)), h = Math.floor(min / 60), m = min % 60;
    if (h === 0) return 'en ' + m + ' min';
    return 'en ' + h + ' h' + (m ? ' ' + m + ' min' : '');
  }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }

  // ------------------------------------------------------------ Hora de vidrio líquido (con segundos)
  // Sobre fondo negro el vidrio se dibuja directo: relleno blanco translúcido con brillo arriba
  // y un borde de luz. LIQUIDO va de 0 (blanco sólido) a 100 (vidrio). Cada dígito ocupa
  // el mismo ancho para que la hora no "baile" cuando cambian los segundos.
  var LIQUIDO = 100;
  var horaDibujada = '';
  var lienzoTmp = document.createElement('canvas');
  function dibujarHora(txt, forzar) {
    if (!forzar && txt === horaDibujada) return;
    horaDibujada = txt;
    var g = LIQUIDO / 100, dpr = 1.5, fs = 190;
    var fuente = '600 ' + fs + 'px InterVar, "Helvetica Neue", Arial, sans-serif';
    var c = $('hora-texto'), x = c.getContext('2d');
    x.font = fuente;
    var celda = 0;
    for (var d = 0; d <= 9; d++) celda = Math.max(celda, x.measureText(String(d)).width);
    var dosp = x.measureText(':').width;
    var letras = txt.split(''), espacio = -0.02 * fs;
    var anchos = letras.map(function (ch) { return ch === ':' ? dosp : celda; });
    var total = anchos.reduce(function (a, b) { return a + b; }, 0) + espacio * (letras.length - 1);
    // Que quepa en el ancho de la pantalla
    var maxAncho = 900;
    if (total > maxAncho) { var k = maxAncho / total; fs = Math.floor(fs * k); return dibujarConTam(fs); }
    return dibujarConTam(fs);

    function dibujarConTam(fs2) {
      var f2 = '600 ' + fs2 + 'px InterVar, "Helvetica Neue", Arial, sans-serif';
      x.font = f2;
      var cel = 0; for (var d2 = 0; d2 <= 9; d2++) cel = Math.max(cel, x.measureText(String(d2)).width);
      var dp = x.measureText(':').width, esp = -0.02 * fs2;
      var an = letras.map(function (ch) { return ch === ':' ? dp : cel; });
      var tot = an.reduce(function (a, b) { return a + b; }, 0) + esp * (letras.length - 1);
      var pad = Math.round(fs2 * 0.1), alto = Math.round(fs2 * 0.74);
      var W = Math.ceil(tot + pad * 2), H = alto + pad * 2, base = pad + alto;
      function preparar(cv) {
        var w2 = Math.round(W * dpr), h2 = Math.round(H * dpr);
        if (cv.width !== w2 || cv.height !== h2) { cv.width = w2; cv.height = h2; }
        var cx = cv.getContext('2d'); cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
        cx.font = f2; cx.textBaseline = 'alphabetic'; cx.textAlign = 'center'; return cx;
      }
      function escribir(cx, dx, dy) {
        var px = pad;
        for (var i = 0; i < letras.length; i++) { cx.fillText(letras[i], px + an[i] / 2 + (dx || 0), base + (dy || 0)); px += an[i] + esp; }
      }
      var xt = preparar(c);
      if (c.style.width !== W + 'px') { c.style.width = W + 'px'; c.style.height = H + 'px'; }
      // Relleno: de blanco sólido (0 %) a vidrio translúcido con brillo arriba (100 %)
      var rel = xt.createLinearGradient(0, pad, 0, pad + alto);
      rel.addColorStop(0, 'rgba(255,255,255,' + (1 - 0.45 * g).toFixed(3) + ')');
      rel.addColorStop(0.5, 'rgba(255,255,255,' + (1 - 0.78 * g).toFixed(3) + ')');
      rel.addColorStop(1, 'rgba(255,255,255,' + (1 - 0.62 * g).toFixed(3) + ')');
      xt.fillStyle = rel; escribir(xt);
      // Borde de luz: la forma menos la misma forma movida un poco (sin líneas internas)
      var grosor = Math.max(1.2, fs2 * (0.008 + 0.008 * g));
      function filo(dx, dy, alfa) {
        var t = preparar(lienzoTmp);
        t.fillStyle = 'rgba(255,255,255,' + alfa.toFixed(3) + ')'; escribir(t);
        t.globalCompositeOperation = 'destination-out'; t.fillStyle = '#000'; escribir(t, dx, dy);
        t.globalCompositeOperation = 'source-over';
        xt.setTransform(1, 0, 0, 1, 0, 0); xt.drawImage(lienzoTmp, 0, 0); xt.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      var aB = 0.35 + 0.65 * g;
      filo(0, grosor, aB); filo(0, -grosor, aB * 0.6); filo(grosor, 0, aB * 0.45); filo(-grosor, 0, aB * 0.45);
    }
  }
  if (document.fonts && document.fonts.load) document.fonts.load('600 100px InterVar').then(function () { dibujarHora(horaDibujada || '', true); }, function () {});
  function hms(d) { var h = d.getHours(); return (h % 12 === 0 ? 12 : h % 12) + ':' + dd(d.getMinutes()) + (typeof ajustes === 'undefined' || ajustes.segundos ? ':' + dd(d.getSeconds()) : ''); }
  (function tic() { dibujarHora(hms(new Date()), false); setTimeout(tic, 1000 - (Date.now() % 1000) + 5); })();

  // ------------------------------------------------------------ Música: barra suave y tiempos
  var RAYO = '<svg viewBox="0 0 12 18"><path d="M7.2 0L0.8 10.2h4.4L4 18l6.6-10.4H6.1z"/></svg>';
  var ICONO_PAUSA = '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';
  var ICONO_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  function minSeg(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + dd(s % 60); }
  function avanzarMusica() {
    var m = (typeof D !== 'undefined' && D.musica) || (DATOS && DATOS.musica);
    if (!m || !m.titulo || !m.dur) { $('m-avance').style.width = '0'; texto('m-va', ''); texto('m-falta', ''); return; }
    var pos = m.pos + (m.sonando ? (Date.now() - m.leido) / 1000 : 0);
    pos = Math.min(pos, m.dur);
    $('m-avance').style.width = (pos / m.dur * 100).toFixed(2) + '%';
    texto('m-va', minSeg(pos));
    texto('m-falta', '-' + minSeg(m.dur - pos));
  }
  setInterval(avanzarMusica, 250);

  // Control de la Sonos con ⏪ ⏯ ⏩ del control (la app de Android manda estas teclas aquí)
  function iluminar(id) {
    var b = $(id); b.className = 'boton'; void b.offsetWidth; b.className = 'boton activo';
    setTimeout(function () { b.className = 'boton'; }, 600);
    // Gota que sale del botón y se vuelve a juntar (capa con filtro "goo")
    var g = $('gota-' + id); if (g) { g.className = 'gota'; void g.offsetWidth; g.className = 'gota sale'; }
  }
  var esperandoSonos = false;
  function ordenSonos(accion) {
    iluminar(accion === 'pausa' ? 'm-pausa' : accion === 'siguiente' ? 'm-siguiente' : 'm-anterior');
    if (!(window.Android && Android.sonos) || esperandoSonos) return;
    esperandoSonos = true;
    setTimeout(function () { esperandoSonos = false; }, 8000);
    var m = typeof D !== 'undefined' && D.musica;
    if (accion === 'pausa' && m && m.titulo) {   // se ve al instante; la bocina confirma después
      m.pos = m.pos + (m.sonando ? (Date.now() - m.leido) / 1000 : 0); m.leido = Date.now(); m.sonando = !m.sonando;
      pintar(D);
    }
    Android.sonos(accion === 'pausa' ? 'alternar' : accion, CONFIG.cuartoSonos || 'Diego');
  }
  window.alSonos = function () { esperandoSonos = false; setTimeout(actualizarSonos, 400); setTimeout(actualizarSonos, 1500); };
  window.alPausa = function () { ordenSonos('pausa'); };
  window.alSiguiente = function () { ordenSonos('siguiente'); };
  window.alAnterior = function () { ordenSonos('anterior'); };

  // ------------------------------------------------------------ Pintar
  // Cada sección se pinta con lo que haya; si falta un dato, se dice qué falta conectar.
  // Solo se toca la pantalla cuando algo cambió: así no parpadea.
  var cache = {};
  function poner(id, html) { if (cache['h' + id] === html) return; cache['h' + id] = html; $(id).innerHTML = html; }
  function texto(id, t) { t = String(t); if (cache['t' + id] === t) return; cache['t' + id] = t; $(id).textContent = t; }
  function vacio(id, t) { poner(id, '<li class="vacio">' + esc(t) + '</li>'); }

  var datosPintados = null;
  function pintar(D) {
    datosPintados = D;
    var ahora = new Date();
    texto('fecha', DIAS[ahora.getDay()] + ', ' + ahora.getDate() + ' de ' + MESES[ahora.getMonth()]);

    var c = D.clima;
    if (c) {
      poner('clima-icono', I[c.icono] || '');
      texto('clima-temp', c.temp + '°');
      texto('clima-texto', c.texto + ' · ' + c.ciudad);
      texto('clima-rango', c.max != null ? 'Máx. ' + c.max + '°  ·  Mín. ' + c.min + '°' : '');
      poner('horas', c.horas.map(function (x) { return '<li>' + esc(x.h) + icono(x.i) + '<b>' + x.t + '°</b></li>'; }).join(''));
    }

    if (D.alarma) {
      texto('alarma-hora', hora12(D.alarma, true));
      var manana = new Date(ahora); manana.setDate(manana.getDate() + 1);
      var dia = D.alarma.toDateString() === ahora.toDateString() ? 'Hoy' : D.alarma.toDateString() === manana.toDateString() ? 'Mañana' : DIAS[D.alarma.getDay()];
      texto('alarma-falta', dia + ' · ' + falta(D.alarma - ahora));
    } else {
      texto('alarma-hora', '—');
      texto('alarma-falta', D.iphone ? 'Sin alarmas activas' : 'Falta el Atajo del iPhone');
    }

    if (D.cuenta && D.cuenta.madrid) {
      var hoy0 = new Date(ahora); hoy0.setHours(0, 0, 0, 0);
      var diasA = function (f) { return Math.max(0, Math.round((f - hoy0) / 86400000)); };
      var corta = function (f) { return f.getDate() + ' de ' + MESES[f.getMonth()]; };
      texto('cuenta-titulo', D.cuenta.titulo);
      texto('cuenta-dias', diasA(D.cuenta.madrid));
      texto('cuenta-nota', corta(D.cuenta.madrid) + ' · 12:05 a. m.');
      if (D.cuenta.londres) {
        texto('londres-dias', diasA(D.cuenta.londres));
        texto('londres-nota', corta(D.cuenta.londres));
      }
    }

    // Calendario estilo widget de Apple: fecha en rojo, bloques de color con hora de inicio y fin, agrupados por día
    if (D.eventos) {
      var MESES_C = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
      var DIAS_L = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'];
      texto('cal-fecha', DIAS_L[ahora.getDay()] + ' ' + ahora.getDate() + ' DE ' + MESES_C[ahora.getMonth()]);
      var MAX = 4, usados = 0, html = '', resto = [];
      var bloque = function (e) {
        var c = e.color && e.color !== 'transparent' ? e.color : '#8e8e93';
        var horas = e.todoElDia ? '' : '<span class="ev-horas"><span>' + hora12(e.ini, true) + '</span>' + (e.fin ? '<span>' + hora12(e.fin, true) + '</span>' : '') + '</span>';
        var ahoraCls = !e.todoElDia && e.ini <= ahora && e.fin > ahora ? ' ev-ahora' : '';
        return '<li class="ev' + ahoraCls + '" style="background:' + tinte(c, .22) + '"><span class="ev-barra" style="background:' + c + '"></span>' +
          '<span class="ev-titulo" style="color:' + claro(c) + '">' + esc(e.titulo) + '</span>' + horas.replace(/<span>/g, '<span style="color:' + claro(c) + '">') + '</li>';
      };
      var siguen = D.eventos.filter(function (e) { return e.fin >= ahora; });
      if (siguen.length) siguen.forEach(function (e) { if (usados < MAX) { html += bloque(e); usados++; } else resto.push(e); });
      else html += '<li class="ev-vacio">' + (D.eventos.length ? 'Sin más eventos hoy' : 'Sin eventos hoy') + '</li>';
      var man0 = new Date(ahora); man0.setHours(0, 0, 0, 0); man0.setDate(man0.getDate() + 1);
      var ultimoDia = '';
      (D.manana || []).forEach(function (e) {
        if (usados >= MAX) { resto.push(e); return; }
        var d0 = new Date(e.ini); d0.setHours(0, 0, 0, 0);
        var dia = d0.getTime() === man0.getTime() ? 'MAÑANA' : DIAS_L[e.ini.getDay()] + ' ' + e.ini.getDate() + ' DE ' + MESES_C[e.ini.getMonth()];
        if (dia !== ultimoDia) { html += '<li class="ev-dia">' + dia + '</li>'; ultimoDia = dia; }
        html += bloque(e); usados++;
      });
      if (resto.length) html += '<li class="ev-mas"><span class="ev-barra" style="background:' + (resto[0].color || '#8e8e93') + '"></span>' + resto.length + (resto.length === 1 ? ' evento más' : ' eventos más') + '</li>';
      poner('eventos', html);
    } else {
      var links = CONFIG.calendarios || (CONFIG.calendario ? [CONFIG.calendario] : []);
      vacio('eventos', !links.length ? 'Conecta tu calendario de iCloud' : D.errorCalendario ? 'No pude leer el calendario (' + D.errorCalendario + ')' : 'Cargando calendario…');
      texto('cal-fecha', '');
    }

    if (D.pendientes) {
      var vis = pendVisibles();
      if (modoPend) selPend = Math.max(0, Math.min(selPend, vis.length - 1));
      if (vis.length) {
        var ini = modoPend ? Math.max(0, Math.min(selPend - 1, vis.length - 3)) : 0;
        poner('pendientes', vis.slice(ini, ini + 3).map(function (p, j) {
          var i = ini + j, sel = modoPend && i === selPend;
          return '<li class="' + (sel ? 'sel' : '') + (p.titulo === tachando ? ' hecho' : '') + '"><span class="punto-lista' + (p.urgente ? ' urgente' : '') + '"></span><span class="que">' + esc(p.titulo) +
            (p.vence ? '<span class="vence' + (p.urgente ? ' urgente' : '') + '">' + esc(p.vence) + '</span>' : '') + '</span></li>';
        }).join(''));
      } else vacio('pendientes', 'Sin pendientes');
      texto('pend-resumen', modoPend ? 'OK marca hecho · Atrás sale' : (vis.length ? vis.length + ' en total' : ''));
      $('t-pendientes').classList.toggle('modo', modoPend);
    } else {
      vacio('pendientes', 'Falta el Atajo del iPhone');
      texto('pend-resumen', '');
    }

    var m = D.musica;
    if (m && m.titulo) {
      if ($('t-musica').className !== 'tarjeta' + (m.sonando ? '' : ' pausa')) $('t-musica').className = 'tarjeta' + (m.sonando ? '' : ' pausa');
      texto('m-lugar', 'Sonos · ' + (m.cuarto || 'Diego') + (m.sonando ? '' : ' · En pausa'));
      texto('m-titulo', m.titulo);
      texto('m-artista', m.artista);
      if (m.portada && $('m-portada').getAttribute('src') !== m.portada) $('m-portada').src = m.portada;
      if ($('m-portada').style.visibility !== (m.portada ? 'visible' : 'hidden')) $('m-portada').style.visibility = m.portada ? 'visible' : 'hidden';
      poner('m-pausa', m.sonando ? ICONO_PAUSA : ICONO_PLAY);
    } else {
      if ($('t-musica').className !== 'tarjeta pausa') $('t-musica').className = 'tarjeta pausa';
      texto('m-lugar', 'Sonos · ' + ((m && m.cuarto) || 'Diego'));
      texto('m-titulo', 'Nada sonando');
      texto('m-artista', '');
      if ($('m-portada').style.visibility !== 'hidden') $('m-portada').style.visibility = 'hidden';
      poner('m-pausa', ICONO_PLAY);
    }
    avanzarMusica();

    poner('aparatos', (D.aparatos || []).map(function (a) {
      var pila = '';
      if (a.on && a.bateria != null) {
        pila = '<span class="pila' + (a.carga ? ' cargando' : '') + (a.bateria <= 20 && !a.carga ? ' baja' : '') + '"><i style="width:' + Math.max(4, Math.min(100, a.bateria)) + '%"></i></span>' +
          '<span class="texto">' + a.bateria + ' %</span>' + (a.carga ? '<span class="rayo">' + RAYO + '</span>' : '');
      }
      return '<li class="' + (a.on ? 'on' : 'off') + '">' + icono(a.icono) +
        '<div><div class="nombre">' + esc(a.nombre) + '</div><div class="estado"><span class="punto"></span>' +
        (pila || '<span class="texto">' + esc(a.estado) + '</span>') + '</div></div></li>';
    }).join(''));

    var SIM = { USD: '$', EUR: '€', GBP: '£' };
    poner('pie-cambio', (D.divisas || []).map(function (d) {
      var sube = d.cambio > 0.005, baja = d.cambio < -0.005;
      var flecha = sube ? '<svg viewBox="0 0 10 10"><path d="M5 1.5L9 7.5H1z"/></svg>' : baja ? '<svg viewBox="0 0 10 10"><path d="M5 8.5L9 2.5H1z"/></svg>' : '<svg viewBox="0 0 10 10"><rect x="1.5" y="4.2" width="7" height="1.6" rx=".8"/></svg>';
      return '<span class="divisa ' + (sube ? 'sube' : baja ? 'baja' : 'igual') + '"><span class="sigla">' + d.k + '</span><span class="sim">' + SIM[d.k] + '</span><b>' + d.v.toFixed(2) + '</b>' +
        '<span class="flecha">' + flecha + Math.abs(d.cambio).toFixed(2) + ' %</span></span>';
    }).join(''));
    texto('pie-actualizado', D.actualizado ? 'Actualizado ' + hora12(D.actualizado, true) : '');
  }

  // ------------------------------------------------------------ Ajustes (☰): brillo y vidrio líquido
  var ajustes = { brillo: 100, liquido: 100, tamano: 94, segundos: true, fondo: false, v: 2 };
  try {
    var g = JSON.parse(localStorage.getItem('centro.ajustes') || '{}');
    if (g.brillo != null) ajustes.brillo = g.brillo;
    if (g.liquido != null && g.v === 2) ajustes.liquido = g.liquido;
    if (g.tamano != null) ajustes.tamano = g.tamano;
    if (typeof g.segundos === 'boolean') ajustes.segundos = g.segundos;
    if (typeof g.fondo === 'boolean') ajustes.fondo = g.fondo;
    if (typeof g.ocultarPend === 'boolean') ajustes.ocultarPend = g.ocultarPend;
    if (typeof g.ocultarCal === 'boolean') ajustes.ocultarCal = g.ocultarCal;
  } catch (e) {}
  function guardar() { try { localStorage.setItem('centro.ajustes', JSON.stringify(ajustes)); } catch (e) {} }

  var FILAS = [
    { clave: 'brillo', etiqueta: 'Brillo', min: 10, max: 100 },
    { clave: 'liquido', etiqueta: 'Vidrio líquido', min: 0, max: 100 },
    { clave: 'tamano', etiqueta: 'Tamaño de pantalla', min: 70, max: 100, paso: 2 },
    { clave: 'segundos', etiqueta: 'Segundos en el reloj', sino: true }
  ];
  var panelAbierto = false, filaActiva = 0, ultimoCambio = null;

  function aplicarAjustes() {
    $('velo').style.opacity = (Math.min(0.9, 1 - ajustes.brillo / 100)).toFixed(2);
    LIQUIDO = ajustes.liquido;
    // El mismo ajuste mueve el vidrio de todas las tarjetas, botones y burbujas (0 = plano, 100 = Liquid Glass completo)
    $('lienzo').style.setProperty('--v', (ajustes.liquido / 100).toFixed(2));
    $('lienzo').classList.toggle('con-fondo', !!ajustes.fondo);
    acomodar();
    dibujarHora(hms(new Date()), true);
  }

  function pintarPanel() {
    $('ajustes-lista').innerHTML = FILAS.map(function (f, i) {
      if (f.sino) {
        return '<li class="' + (i === filaActiva ? 'activo' : '') + '"><div class="fila-ajuste"><span>' + f.etiqueta + '</span>' +
          '<span class="interruptor' + (ajustes[f.clave] ? ' on' : '') + (f.clave === ultimoCambio ? ' cambio' : '') + '"><i></i></span></div></li>';
      }
      var v = ajustes[f.clave], pct = (v - f.min) / (f.max - f.min) * 100;
      return '<li class="' + (i === filaActiva ? 'activo' : '') + '"><div class="fila-ajuste"><span>' + f.etiqueta + '</span><b>' + v + ' %</b></div>' +
        '<div class="barra"><i style="width:' + pct + '%"></i><b style="left:' + pct + '%"></b></div></li>';
    }).join('');
    ultimoCambio = null;
    var ip = '';
    try { ip = (window.Android && Android.ip && Android.ip()) || ''; } catch (e) {}
    $('ajustes-lista').innerHTML += '<li class="info"><div class="fila-ajuste"><span>Buzón de esta tele</span><b>' + (ip ? 'http://' + ip + ':8765' : 'Sin Wi‑Fi') + '</b></div>' +
      '<div class="fila-ajuste"><span>Pantalla</span><b>' + medida().W + ' × ' + medida().H + '</b></div></li>';
  }
  function abrirPanel() { panelAbierto = true; filaActiva = 0; $('ajustes').hidden = false; pintarPanel(); }
  function cerrarPanel() { panelAbierto = false; $('ajustes').hidden = true; }
  function mover(dir) {
    var f = FILAS[filaActiva];
    if (f.sino) { ajustes[f.clave] = !ajustes[f.clave]; ultimoCambio = f.clave; guardar(); aplicarAjustes(); pintarPanel(); return; }
    ajustes[f.clave] = Math.max(f.min, Math.min(f.max, ajustes[f.clave] + dir * (f.paso || 10)));
    guardar(); aplicarAjustes(); pintarPanel();
  }

  // Botones del control. La app de Android manda ☰ como window.alMenu() y Atrás como window.alAtras().
  // Privacidad: ◀ hace borrosos los pendientes, ▶ el calendario (se queda así aunque se apague la tele)
  var tAviso;
  function avisar(t) {
    var a = $('aviso'); if (!a) return;
    a.textContent = t; a.classList.add('visible');
    clearTimeout(tAviso); tAviso = setTimeout(function () { a.classList.remove('visible'); }, 1800);
  }
  function aplicarPrivacidad() {
    $('t-pendientes').classList.toggle('oculto', !!ajustes.ocultarPend);
    $('t-hoy').classList.toggle('oculto', !!ajustes.ocultarCal);
  }
  function alternar(clave, oculto, visible) {
    ajustes[clave] = !ajustes[clave]; guardar(); aplicarPrivacidad();
    avisar(ajustes[clave] ? oculto : visible);
  }
  aplicarPrivacidad();

  // Volumen del Sonos Diego: ▲ sube 1, ▼ baja 1
  function volumen(cambio) {
    if (window.Android && Android.sonosVolumen) Android.sonosVolumen(CONFIG.cuartoSonos || 'Diego', cambio);
    else window.alVolumen((D.volumen || 20) + cambio);
  }
  window.alVolumen = function (v) {
    if (v < 0) { avisar('No encontré el Sonos ' + (CONFIG.cuartoSonos || 'Diego')); return; }
    D.volumen = v;
    avisar('Volumen ' + v);
  };

  // ------------------------------------------------------------ Pendientes con el control
  // OK entra; ▲ ▼ se mueven; OK marca hecho (se tacha y se quita); Atrás sale.
  // Lo que marcas se guarda aquí y en hechos.txt; el Atajo del iPhone lo lee en /hechos y lo completa en Recordatorios.
  var hechos = [], modoPend = false, selPend = 0, tachando = null, relojPend = null;
  try { hechos = JSON.parse(localStorage.getItem('centro.hechos') || '[]') || []; } catch (e) { hechos = []; }
  function guardarHechos() {
    try { localStorage.setItem('centro.hechos', JSON.stringify(hechos)); } catch (e) {}
    try { if (window.Android && Android.guardarHechos) Android.guardarHechos(hechos.join('\n')); } catch (e) {}
  }
  guardarHechos();
  function pendVisibles() { return ((datosPintados || D).pendientes || []).filter(function (p) { return hechos.indexOf(p.titulo) < 0; }); }
  function tocarPend() { clearTimeout(relojPend); relojPend = setTimeout(salirPend, 30000); }
  function entrarPend() {
    if (!pendVisibles().length) { avisar('No hay pendientes'); return; }
    if (ajustes.ocultarPend) { ajustes.ocultarPend = false; guardar(); aplicarPrivacidad(); }
    modoPend = true; selPend = 0; tocarPend(); repintar();
  }
  function salirPend() { modoPend = false; clearTimeout(relojPend); repintar(); }
  function marcarHecho() {
    var vis = pendVisibles(), p = vis[selPend];
    if (!p || tachando) return;
    tachando = p.titulo; repintar(); tocarPend();
    setTimeout(function () {
      if (hechos.indexOf(p.titulo) < 0) hechos.push(p.titulo);
      guardarHechos(); tachando = null;
      avisar('Hecho: ' + p.titulo);
      if (!pendVisibles().length) salirPend(); else repintar();
    }, 700);
  }

  window.alMenu = function () { if (panelAbierto) cerrarPanel(); else abrirPanel(); };
  window.alAtras = function () {
    if (alertaActual) { cerrarAlerta(); return true; }
    if (panelAbierto) { cerrarPanel(); return true; }
    if (modoPend) { salirPend(); return true; }
    return false;
  };
  document.addEventListener('keydown', function (e) {
    var k = e.key, c = e.keyCode;
    if (k === 'ContextMenu' || c === 93 || c === 82) { e.preventDefault(); window.alMenu(); return; }
    if (alertaActual && (k === 'Escape' || k === 'Backspace' || c === 27 || c === 8)) { e.preventDefault(); cerrarAlerta(); return; }
    if (!panelAbierto) {
      if (alertaActual) return;
      if (modoPend) {
        e.preventDefault(); tocarPend();
        var n = pendVisibles().length;
        if (k === 'ArrowUp' || c === 38) { selPend = Math.max(0, selPend - 1); repintar(); }
        else if (k === 'ArrowDown' || c === 40) { selPend = Math.min(n - 1, selPend + 1); repintar(); }
        else if (k === 'Enter' || c === 13 || c === 23) marcarHecho();
        else if (k === 'Escape' || c === 27) salirPend();
        return;
      }
      if (k === 'Enter' || c === 13 || c === 23) { e.preventDefault(); entrarPend(); return; }
      if (k === 'ArrowLeft' || c === 37) { e.preventDefault(); alternar('ocultarPend', 'Pendientes ocultos', 'Pendientes visibles'); }
      else if (k === 'ArrowRight' || c === 39) { e.preventDefault(); alternar('ocultarCal', 'Calendario oculto', 'Calendario visible'); }
      else if (k === 'ArrowUp' || c === 38) { e.preventDefault(); volumen(1); }
      else if (k === 'ArrowDown' || c === 40) { e.preventDefault(); volumen(-1); }
      return;
    }
    e.preventDefault();
    if (k === 'ArrowUp' || c === 38) { filaActiva = (filaActiva + FILAS.length - 1) % FILAS.length; pintarPanel(); }
    else if (k === 'ArrowDown' || c === 40) { filaActiva = (filaActiva + 1) % FILAS.length; pintarPanel(); }
    else if (k === 'ArrowLeft' || c === 37) mover(-1);
    else if (k === 'ArrowRight' || c === 39) mover(1);
    else if (k === 'Enter' || c === 13) { if (FILAS[filaActiva].sino) mover(1); else cerrarPanel(); }
    else if (k === 'Escape' || c === 27) cerrarPanel();
  });

  // ------------------------------------------------------------ Tamaño y giro
  // Con la orilla de abajo a la derecha, la imagen se gira 90° a la derecha.
  // En una pantalla que ya es vertical (vista previa) no se gira.
  function medida() {
    var de = document.documentElement;
    return { W: Math.round(de.clientWidth || window.innerWidth), H: Math.round(de.clientHeight || window.innerHeight) };
  }
  function acomodar() {
    var m = medida(), W = m.W, H = m.H, L = $('lienzo');
    var t = (typeof ajustes !== 'undefined' && ajustes.tamano ? ajustes.tamano : 94) / 100;
    var tr;
    if (W > H) {
      var e = Math.min(W / 1920, H / 1080) * t;
      tr = 'translate(' + (W / 2 + 960 * e) + 'px,' + (H / 2 - 540 * e) + 'px) rotate(90deg) scale(' + e + ')';
    } else {
      var s2 = Math.min(W / 1080, H / 1920) * t;
      tr = 'translate(' + ((W - 1080 * s2) / 2) + 'px,' + ((H - 1920 * s2) / 2) + 'px) scale(' + s2 + ')';
    }
    if (L.getAttribute('data-tr') === tr) return;
    L.setAttribute('data-tr', tr);
    L.style.webkitTransform = tr; L.style.transform = tr;
  }
  window.addEventListener('load', acomodar);
  [300, 1000, 3000, 8000].forEach(function (ms) { setTimeout(acomodar, ms); });
  setInterval(acomodar, 60000);
  window.addEventListener('resize', acomodar);
  acomodar();

  // ------------------------------------------------------------ Datos reales
  // En la tele (window.Android existe) se usan datos reales; en una vista previa, los de ejemplo.
  var REAL = !!window.Android;
  var CONFIG = { ciudad: { nombre: 'La Magdalena Contreras', lat: 19.3075, lon: -99.2425 }, cuartoSonos: 'Diego', aparatos: [] };
  function leerJSON(nombre) {
    try { var t = window.Android && Android.leer(nombre); return t ? JSON.parse(t) : null; } catch (e) { return null; }
  }
  function pedir(url, ms) {
    return new Promise(function (ok, falla) {
      var x = new XMLHttpRequest();
      x.open('GET', url, true); x.timeout = ms || 20000;
      x.onload = function () { if (x.status >= 200 && x.status < 300) ok(x.responseText); else falla(new Error('HTTP ' + x.status)); };
      x.onerror = x.ontimeout = function () { falla(new Error('red')); };
      x.send();
    });
  }
  // Descargas largas (calendarios) las hace la parte de Android, que no tiene límites del navegador.
  var descargas = {}, nDesc = 0;
  window.alDescarga = function (id, texto, error) {
    var f = descargas[id]; delete descargas[id];
    if (f) f(texto, error);
  };
  function descargar(url) {
    if (!(window.Android && Android.descargar)) return pedir(url.replace(/^webcal:/i, 'https:'), 30000);
    return new Promise(function (ok, falla) {
      var id = 'd' + (++nDesc);
      descargas[id] = function (t, e) {
        if (!t) { falla(new Error(e || 'vacío')); return; }
        if (t.indexOf('ok:') === 0) {
          var contenido = '';
          try { contenido = Android.leer('desc-' + id); } catch (er) {}
          if (contenido) ok(contenido); else falla(new Error('no se pudo leer'));
        } else ok(t);
      };
      setTimeout(function () { if (descargas[id]) { delete descargas[id]; falla(new Error('tiempo')); } }, 60000);
      Android.descargar(id, url);
    });
  }

  function haceCuanto(d) {
    var min = Math.round((Date.now() - d) / 60000);
    if (min < 1) return 'ahora';
    if (min < 60) return 'hace ' + min + ' min';
    var h = Math.round(min / 60);
    return h < 24 ? 'hace ' + h + ' h' : 'hace ' + Math.round(h / 24) + ' d';
  }

  var D = { actualizado: new Date(), aparatos: [] };

  // Clima (Open-Meteo, gratis y sin cuenta)
  var CLIMA = { 0: 'Despejado', 1: 'Casi despejado', 2: 'Parcialmente nublado', 3: 'Nublado', 45: 'Neblina', 48: 'Neblina' };
  function textoClima(c) {
    if (CLIMA[c]) return CLIMA[c];
    if (c >= 51 && c <= 57) return 'Llovizna';
    if (c >= 61 && c <= 67) return 'Lluvia';
    if (c >= 71 && c <= 77) return 'Nieve';
    if (c >= 80 && c <= 82) return 'Chubascos';
    if (c >= 95) return 'Tormenta';
    return '';
  }
  function iconoClima(c, dia) {
    if (c >= 95) return 'tormenta';
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return 'lluvia';
    if (c === 3 || c === 45 || c === 48) return 'nube';
    if (c === 2) return dia ? 'parcial' : 'nube';
    return dia ? 'sol' : 'luna';
  }
  function horaCorta(d) { var h = d.getHours(); return (h % 12 === 0 ? 12 : h % 12) + (h < 12 ? ' a. m.' : ' p. m.'); }
  function actualizarClima() {
    var c = CONFIG.ciudad;
    pedir('https://api.open-meteo.com/v1/forecast?latitude=' + c.lat + '&longitude=' + c.lon +
      '&current=temperature_2m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=2').then(function (t) {
      var r = JSON.parse(t), ahora = new Date(), horas = [];
      horas.push({ h: 'Ahora', i: iconoClima(r.current.weather_code, r.current.is_day), t: Math.round(r.current.temperature_2m) });
      for (var k = 0; k < r.hourly.time.length && horas.length < 6; k++) {
        var d = new Date(r.hourly.time[k]);
        if (d <= ahora || d.getHours() % 3 !== 0) continue;
        if (horas.length > 1 && (d - horas[horas.length - 1].d) < 3 * 3600000) continue;
        horas.push({ h: horaCorta(d), i: iconoClima(r.hourly.weather_code[k], r.hourly.is_day[k]), t: Math.round(r.hourly.temperature_2m[k]), d: d });
      }
      D.clima = { max: Math.round(r.daily.temperature_2m_max[0]), min: Math.round(r.daily.temperature_2m_min[0]), temp: Math.round(r.current.temperature_2m), texto: textoClima(r.current.weather_code), icono: iconoClima(r.current.weather_code, r.current.is_day), ciudad: c.nombre, horas: horas };
      repintar();
    }).catch(function () {});
  }

  // Tipo de cambio: euro, libra y dólar en pesos, comparado con el día hábil anterior
  // (Frankfurter, datos del Banco Central Europeo, sin cuenta)
  function actualizarCambio() {
    var desde = new Date(Date.now() - 12 * 86400000);
    var f = desde.getFullYear() + '-' + dd(desde.getMonth() + 1) + '-' + dd(desde.getDate());
    pedir('https://api.frankfurter.app/' + f + '..?from=MXN&to=EUR,GBP,USD').then(function (t) {
      var r = JSON.parse(t), dias = Object.keys(r.rates || {}).sort();
      if (dias.length < 1) return;
      var hoyR = r.rates[dias[dias.length - 1]], ayerR = r.rates[dias[Math.max(0, dias.length - 2)]];
      D.divisas = ['USD', 'EUR', 'GBP'].map(function (k) {
        var hoyV = 1 / hoyR[k], ayerV = 1 / ayerR[k];
        return { k: k, v: hoyV, cambio: (hoyV - ayerV) / ayerV * 100 };
      });
      repintar();
    }).catch(function () {});
  }

  // Calendarios de iCloud (links públicos, webcal:// → https://). Cada link trae su nombre;
  // el color sigue al de tu iPhone.
  // Colores iguales a los de tu iPhone. Se compara sin acentos ni ñ, por si el nombre llega "roto".
  var COLORES = [
    ['cumple', '#ffcc00'], ['primos', '#ff9500'], ['ibero', '#ff3b30'], ['trabajo', '#cc4de8'],
    ['casa', '#1badf8'], ['europa', '#ffffff']
  ];
  function limpiar(t) {
    return String(t || '').toLowerCase().normalize ? String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, '') : String(t || '').toLowerCase();
  }
  function colorDe(nombre) {
    var n = limpiar(nombre);
    for (var i = 0; i < COLORES.length; i++) if (n.indexOf(COLORES[i][0]) >= 0) return COLORES[i][1];
    return '#ffffff';
  }
  function actualizarCalendario() {
    var links = CONFIG.calendarios || (CONFIG.calendario ? [CONFIG.calendario] : []);
    links = links.filter(Boolean).map(function (x) { return typeof x === 'string' ? { url: x } : x; });
    if (!links.length) return;
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    var manana = new Date(hoy); manana.setDate(hoy.getDate() + 1);
    var pasado = new Date(hoy); pasado.setDate(hoy.getDate() + 8);
    var pendientes = links.length, todos = [], alguno = false, errores = [];
    links.forEach(function (link) {
      descargar(link.url).then(function (t) {
        var evs;
        try { evs = window.leerICS(t, hoy, pasado); } catch (er) { throw new Error('formato'); }
        alguno = true;
        if (link.nombre) evs.forEach(function (e) { e.calendario = link.nombre; });
        todos = todos.concat(evs);
      }).catch(function (e) { errores.push((link.nombre || 'calendario') + ': ' + e.message); }).then(function () {
        if (--pendientes > 0) return;
        if (!alguno) { D.errorCalendario = errores[0] || 'sin respuesta'; repintar(); return; }
        D.errorCalendario = '';
        todos.forEach(function (e) { e.color = colorDe(e.calendario); });
        todos.sort(function (a, b) { return (a.todoElDia ? 0 : 1) - (b.todoElDia ? 0 : 1) || a.ini - b.ini; });
        D.eventos = todos.filter(function (e) { return e.ini < manana && e.fin > hoy; });
        D.manana = todos.filter(function (e) { return e.ini >= manana && e.ini < pasado; });
        repintar();
      });
    });
  }

  // iPhone: el Atajo manda recordatorios y alarmas al buzón de la tele
  // Formato: {"recordatorios": "Título | vence\n…", "alarmas": "7:00 a.m.\n…"}
  // Días en que se repite una alarma: "lun. y mié.", "Lunes, Miércoles", "Todos los días", "Entre semana", "Mon, Wed"...
  function diasDeAlarma(t) {
    t = String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (!t.trim() || /nunca|never|una vez/.test(t)) return null;
    if (/todos|diari|cada dia|every ?day|daily/.test(t)) return [0,1,2,3,4,5,6];
    if (/entre semana|weekday|laborable/.test(t)) return [1,2,3,4,5];
    if (/fin(es)? de semana|weekend/.test(t)) return [0,6];
    var claves = [['dom','sun'],['lun','mon'],['mar','tue'],['mie','wed'],['jue','thu'],['vie','fri'],['sab','sat']];
    var dias = [];
    claves.forEach(function (c, i) { if (c.some(function (k) { return new RegExp('\\b' + k).test(t); })) dias.push(i); });
    return dias.length ? dias : null;
  }
  // Cada alarma: "HH:mm | días | activada", separadas por "##" o por renglón.
  // Las que dicen No / Falso / 0 en "activada" se ignoran.
  function proximaAlarma(texto) {
    var ahora = new Date(), mejor = null;
    texto = String(texto || '');
    var lineas = texto.indexOf('##') >= 0 ? texto.split('##') : texto.split('\n');
    if (lineas.length === 1 && lineas[0].indexOf('|') < 0) lineas = lineas[0].split(',');
    lineas.forEach(function (l) {
      var partes = l.replace(/[\r\n]+/g, ' ').split('|').map(function (x) { return x.trim(); });
      if (partes.slice(1).some(function (x) { return /^(no|false|falso|0|desactivad[ao])$/i.test(x); })) return;
      var m = /(\d{1,2})\s*[:.]\s*(\d{1,2})\s*([ap])?\.?\s*m?\.?/i.exec(partes[0]);
      if (!m) return;
      var h = +m[1], min = +m[2], ap = (m[3] || '').toLowerCase();
      if (ap === 'p' && h < 12) h += 12;
      if (ap === 'a' && h === 12) h = 0;
      var dias = diasDeAlarma(partes.slice(1).filter(function (x) { return !/^(si|sí|yes|true|verdadero|1|activad[ao])$/i.test(x); }).join(' '));
      for (var k = 0; k < 8; k++) {
        var d = new Date(); d.setDate(d.getDate() + k); d.setHours(h, min, 0, 0);
        if (d <= ahora) continue;
        if (dias && dias.indexOf(d.getDay()) < 0) continue;
        if (!mejor || d < mejor) mejor = d;
        break;
      }
    });
    return mejor;
  }
  function leerIphone() {
    var j = leerJSON('iphone');
    if (!j) return;
    D.iphone = j;
    var lista = Array.isArray(j.recordatorios) ? j.recordatorios : String(j.recordatorios || '').split('\n');
    var ahora = new Date(), hoy0 = new Date(); hoy0.setHours(0, 0, 0, 0);
    var DIAS_C = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
    D.pendientes = lista.map(function (x) {
      if (typeof x === 'object') return x;
      var p = String(x).split('|');
      var titulo = (p[0] || '').trim(), vence = (p.slice(1).join('|') || '').trim();
      var m = /(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?/.exec(vence);
      if (!m) return { titulo: titulo, vence: vence, urgente: /hoy|vencid|ayer/i.test(vence), orden: 9e15 };
      var conHora = m[4] != null && !(m[4] === '00' && m[5] === '00');
      var f = new Date(+m[1], +m[2] - 1, +m[3], conHora ? +m[4] : 23, conHora ? +m[5] : 59);
      var dia = new Date(+m[1], +m[2] - 1, +m[3]);
      var dif = Math.round((dia - hoy0) / 86400000);
      var hora = conHora ? ' ' + hora12(f, true) : '';
      var txt = f < ahora ? 'Vencido' : dif === 0 ? 'Hoy' + hora : dif === 1 ? 'Mañana' + hora :
        dif < 7 ? DIAS_C[dia.getDay()] + ' ' + dia.getDate() + hora : dia.getDate() + ' de ' + MESES[dia.getMonth()];
      return { titulo: titulo, vence: txt, urgente: f < ahora || dif === 0, orden: f.getTime() };
    }).filter(function (x) { return x.titulo; }).sort(function (a, b) { return (a.orden || 9e15) - (b.orden || 9e15); });
    // Si el iPhone ya no manda un pendiente que marcaste, ya se completó allá: se quita de la lista de hechos
    var titulos = D.pendientes.map(function (x) { return x.titulo; });
    var antes = hechos.length;
    hechos = hechos.filter(function (t) { return titulos.indexOf(t) >= 0; });
    if (hechos.length !== antes) guardarHechos();
    D.alarma = proximaAlarma(j.alarmas);
    D.iphoneVisto = new Date(j.enviado || Date.now());
    repintar();
  }

  // Sonos: qué suena en el cuarto, leído directo de la bocina
  var sonosPidiendo = false;
  window.alSonosInfo = function (t) {
    sonosPidiendo = false;
    var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
    D.sonosVisto = true;
    if (!j || !j.titulo) { D.musica = { cuarto: CONFIG.cuartoSonos, titulo: '' }; D.sonosEstado = j ? (j.estado || 'STOPPED') : ''; }
    else {
      D.sonosEstado = j.estado;
      D.musica = { cuarto: CONFIG.cuartoSonos, titulo: j.titulo, artista: j.artista, portada: j.portada,
        sonando: j.estado === 'PLAYING' || j.estado === 'TRANSITIONING', pos: j.pos || 0, dur: j.dur || 0, leido: Date.now() };
    }
    repintar();
  };
  function actualizarSonos() {
    if (sonosPidiendo || !(window.Android && Android.sonosInfo)) return;
    sonosPidiendo = true;
    setTimeout(function () { sonosPidiendo = false; }, 15000);
    Android.sonosInfo(CONFIG.cuartoSonos || 'Diego');
  }

  // Aparatos del cuarto
  var vivos = {};
  window.alPresencia = function (r) { for (var k in r) vivos[k] = r[k]; armarAparatos(); repintar(); };
  function actualizarPresencia() {
    var ips = (CONFIG.aparatos || []).map(function (a) { return a.ip; }).filter(Boolean);
    if (ips.length && window.Android && Android.presencia) Android.presencia(JSON.stringify(ips));
  }
  function armarAparatos() {
    var lista = [], ahora = Date.now();
    function pct(v) { return v == null || v === '' ? null : Math.round(+v > 1 ? +v : +v * 100); }
    function siCarga(v) { return v === true || v === 'true' || v === 1 || v === 'Sí' || v === 'Si' || v === 'Yes'; }
    var lap = leerJSON('laptop');
    var lapOn = !!lap && ahora - new Date(lap.enviado || 0) < 3 * 60000;
    lista.push({ nombre: 'Laptop', icono: 'laptop', on: lapOn, bateria: lapOn ? pct(lap.bateria) : null, carga: lapOn && siCarga(lap.cargando),
      estado: lapOn ? '' : 'Sin conexión' });
    var ipadDatos = leerJSON('ipad');
    var tele = leerJSON('tele');
    (CONFIG.aparatos || []).forEach(function (a) {
      var on = vivos[a.ip];
      var estado = on === undefined ? 'Revisando…' : on ? 'En línea' : 'Sin conexión';
      var item = { nombre: a.nombre, icono: a.icono || 'tele', on: on !== false, estado: estado };
      if ((a.icono || 'tele') === 'tele') {
        // La Sharp avisa al prenderse/apagarse y cada 2 min mientras se ve
        var t = tele && tele.enviado ? new Date(tele.enviado).getTime() : 0;
        var prendida = !!tele && tele.prendida !== false && ahora - t < 3 * 60000 && on !== false;
        item.nombre = 'TV';
        item.on = prendida;
        item.estado = prendida ? 'Prendida' : 'Apagada';
      }
      if (a.icono === 'tablet' && ipadDatos) {
        var reciente = ahora - new Date(ipadDatos.enviado || 0) < 45 * 60000;
        if (reciente) item.on = true;
        if (item.on) { item.bateria = pct(ipadDatos.bateria); item.carga = siCarga(ipadDatos.cargando); item.estado = ''; }
      }
      lista.push(item);
    });
    var sOn = D.sonosEstado !== '' && D.sonosEstado != null;
    lista.push({ nombre: 'Sonos ' + (CONFIG.cuartoSonos || 'Diego'), icono: 'bocina', on: !D.sonosVisto || D.sonosEstado === 'PLAYING' || D.sonosEstado === 'TRANSITIONING',
      estado: !D.sonosVisto ? 'Buscando…' : !sOn ? 'Sin conexión' : D.sonosEstado === 'PLAYING' ? 'Sonando' : 'En pausa' });
    // Orden: arriba Laptop y iPad; abajo Sonos y TV
    var ORDEN = { laptop: 0, tablet: 1, telefono: 2, bocina: 3, tele: 4 };
    lista.sort(function (x, y) { return (ORDEN[x.icono] != null ? ORDEN[x.icono] : 9) - (ORDEN[y.icono] != null ? ORDEN[y.icono] : 9); });
    D.aparatos = lista.slice(0, 6);
    revisarPilas(D.aparatos);
  }

  // ------------------------------------------------------------ Alerta de pila baja
  // Al 20 % (y otra vez al 10 %) sale un triángulo rojo grande. Se quita con Atrás o al conectarlo.
  var avisadas = {};   // nombre -> nivel ya avisado (20 o 10)
  var alertaActual = null;
  function revisarPilas(lista) {
    lista.forEach(function (a) {
      if (a.bateria == null || !a.on) return;
      if (a.carga || a.bateria > 20) { delete avisadas[a.nombre]; if (alertaActual === a.nombre) cerrarAlerta(); return; }
      var nivel = a.bateria <= 10 ? 10 : 20;
      if (avisadas[a.nombre] && avisadas[a.nombre] <= nivel) { if (alertaActual === a.nombre) mostrarAlerta(a); return; }
      avisadas[a.nombre] = nivel;
      mostrarAlerta(a);
    });
  }
  function mostrarAlerta(a) {
    alertaActual = a.nombre;
    texto('alerta-aparato', a.nombre);
    texto('alerta-pila', a.bateria + ' %');
    if ($('alerta').hidden) $('alerta').hidden = false;
  }
  function cerrarAlerta() { alertaActual = null; $('alerta').hidden = true; }

  var repintarPendiente = false;
  function repintar() {
    if (repintarPendiente) return;
    repintarPendiente = true;
    setTimeout(function () { repintarPendiente = false; D.actualizado = new Date(); armarAparatos(); pintar(D); }, 50);
  }

  // Cuando llega algo al buzón (iPhone, laptop o Sharp), se vuelve a leer al momento
  window.alDatos = function (nombre) {
    if (nombre === 'iphone') leerIphone();
    else repintar();
  };

  function arrancar() {
    var cfg = leerJSON('config');
    if (cfg) for (var k in cfg) CONFIG[k] = cfg[k];
    function fechaISO(t) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(t || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
    // Dos cuentas: el vuelo de Diego a Madrid y el de Chuy a Londres. (No usar CONFIG.madrid: el instalador manda ahí una fecha vieja)
    var madrid = fechaISO(CONFIG.vueloMadrid) || new Date(2027, 0, 12, 0, 5);
    var londres = fechaISO(CONFIG.chuyLondres) || new Date(2027, 0, 9);
    D.cuenta = { titulo: 'Viajes', madrid: madrid, londres: londres };
    leerIphone();
    actualizarClima(); setInterval(actualizarClima, 20 * 60000);
    actualizarCambio(); setInterval(actualizarCambio, 2 * 3600000);
    actualizarCalendario(); setInterval(actualizarCalendario, 10 * 60000);
    actualizarSonos(); setInterval(actualizarSonos, 5000);
    actualizarPresencia(); setInterval(actualizarPresencia, 20000);
    setInterval(function () { leerIphone(); repintar(); }, 30000);
    repintar();
  }

  aplicarAjustes();
  if (REAL) arrancar();
  else { pintar(EJEMPLO); setInterval(function () { pintar(EJEMPLO); }, 20000); }
  window.centroEjemplo = EJEMPLO;
})();

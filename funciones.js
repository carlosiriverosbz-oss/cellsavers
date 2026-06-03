const buscar = (selector, contexto = document) => contexto.querySelector(selector);
const buscarTodos = (selector, contexto = document) => Array.from(contexto.querySelectorAll(selector));

const numeroWhatsApp = '595993514779';
const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}`;

window.addEventListener('load', () => {
  const capaPrecarga = buscar('#precarga');
  if (capaPrecarga) {
    setTimeout(() => capaPrecarga.classList.add('oculta'), 350);
  }
});

const barraProgreso = buscar('.barra-progreso span');
function actualizarBarraProgreso() {
  if (!barraProgreso) return;
  const desplazamientoActual = window.scrollY || document.documentElement.scrollTop;
  const alturaDisponible = document.documentElement.scrollHeight - window.innerHeight;
  const porcentaje = alturaDisponible > 0 ? (desplazamientoActual / alturaDisponible) * 100 : 0;
  barraProgreso.style.width = `${Math.min(porcentaje, 100)}%`;
}
window.addEventListener('scroll', actualizarBarraProgreso, { passive: true });
actualizarBarraProgreso();

const botonMenu = buscar('#botonMenu');
const menuPrincipal = buscar('#menuPrincipal');
if (botonMenu && menuPrincipal) {
  botonMenu.addEventListener('click', () => {
    const menuAbierto = menuPrincipal.classList.toggle('abierto');
    botonMenu.classList.toggle('abierto', menuAbierto);
    botonMenu.setAttribute('aria-expanded', String(menuAbierto));
  });

  buscarTodos('#menuPrincipal a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      menuPrincipal.classList.remove('abierto');
      botonMenu.classList.remove('abierto');
      botonMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

const seccionesPagina = buscarTodos('main section[id], header[id]');
const enlacesMenu = buscarTodos('.menu-principal a');
function marcarSeccionActiva() {
  const posicionLectura = window.scrollY + 170;
  let seccionActiva = seccionesPagina[0]?.id;

  seccionesPagina.forEach((seccion) => {
    if (seccion.offsetTop <= posicionLectura) {
      seccionActiva = seccion.id;
    }
  });

  enlacesMenu.forEach((enlace) => {
    const destino = enlace.getAttribute('href')?.replace('#', '');
    enlace.classList.toggle('activo', destino === seccionActiva);
  });
}
window.addEventListener('scroll', marcarSeccionActiva, { passive: true });
marcarSeccionActiva();

const observadorRevelado = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observadorRevelado.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
buscarTodos('.revelar').forEach((elemento) => observadorRevelado.observe(elemento));

buscarTodos('.tarjeta-inclinable').forEach((tarjeta) => {
  tarjeta.addEventListener('mousemove', (evento) => {
    if (window.matchMedia('(max-width: 840px)').matches) return;
    const medidas = tarjeta.getBoundingClientRect();
    const puntoX = evento.clientX - medidas.left;
    const puntoY = evento.clientY - medidas.top;
    const rotacionY = ((puntoX / medidas.width) - 0.5) * 6;
    const rotacionX = -((puntoY / medidas.height) - 0.5) * 6;
    tarjeta.style.transform = `perspective(900px) rotateX(${rotacionX}deg) rotateY(${rotacionY}deg)`;
  });

  tarjeta.addEventListener('mouseleave', () => {
    tarjeta.style.transform = '';
  });
});

buscarTodos('.efecto-magnetico').forEach((boton) => {
  boton.addEventListener('mousemove', (evento) => {
    if (window.matchMedia('(max-width: 840px)').matches) return;
    const medidas = boton.getBoundingClientRect();
    const puntoX = evento.clientX - medidas.left - medidas.width / 2;
    const puntoY = evento.clientY - medidas.top - medidas.height / 2;
    boton.style.transform = `translate(${puntoX * 0.08}px, ${puntoY * 0.12}px)`;
  });

  boton.addEventListener('mouseleave', () => {
    boton.style.transform = '';
  });
});

const formularioDiagnostico = buscar('#formularioDiagnostico');
if (formularioDiagnostico) {
  formularioDiagnostico.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const datosCaso = {
      nombre: buscar('#nombreCliente').value.trim(),
      marca: buscar('#marcaEquipo').value.trim(),
      modelo: buscar('#modeloEquipo').value.trim(),
      zona: buscar('#zonaCliente').value.trim(),
      servicio: buscar('#servicioSolicitado').value.trim(),
      problema: buscar('#problemaEquipo').value.trim(),
      multimedia: buscar('#multimediaCliente').value.trim(),
      comentario: buscar('#comentarioAdicional').value.trim() || 'Sin comentario adicional'
    };

    const camposVacios = Object.entries(datosCaso)
      .filter(([campo, valor]) => campo !== 'comentario' && !valor)
      .map(([campo]) => campo);

    if (camposVacios.length) {
      alert('Completá todos los campos obligatorios antes de enviar.');
      return;
    }

    if (!buscar('#aceptaCondiciones').checked) {
      alert('Marcá la casilla de confirmación para continuar.');
      return;
    }

    const mensajeWhatsApp = [
      'Hola Cellsavers, quiero enviar mi caso para diagnóstico.',
      '',
      '📌 DATOS DEL EQUIPO',
      `Nombre: ${datosCaso.nombre}`,
      `Marca: ${datosCaso.marca}`,
      `Modelo: ${datosCaso.modelo}`,
      `Zona: ${datosCaso.zona}`,
      `Servicio solicitado: ${datosCaso.servicio}`,
      '',
      '⚠️ PROBLEMA',
      datosCaso.problema,
      '',
      '📷 FOTOS / VIDEOS',
      datosCaso.multimedia,
      '',
      '📝 COMENTARIO ADICIONAL',
      datosCaso.comentario,
      '',
      'Entiendo que la cotización final depende del diagnóstico real, el modelo y la disponibilidad del repuesto.'
    ].join('\n');

    window.open(`${enlaceWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`, '_blank', 'noopener');
  });
}

const anioActual = buscar('#anioActual');
if (anioActual) {
  anioActual.textContent = new Date().getFullYear();
}

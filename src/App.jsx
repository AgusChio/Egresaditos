import { useEffect, useMemo, useState } from "react";
import { egresaditos, evento } from "./data.js";
import { Arcoiris, Banderines, Birrete, Corazon, Estrella, Globo, NubeSuelta, Sol } from "./Doodles.jsx";

const COLORES_LETRAS = ["#1f5fd6", "#ffc61a", "#e8262b", "#3aa22b"];

function LetrasColores({ texto, as: Tag = "span", className = "" }) {
  let i = 0;
  return (
    <Tag className={`letras ${className}`}>
      <span className="sr-only">{texto}</span>
      {texto.split(" ").map((palabra, w) => (
        <span key={w} className="palabra" aria-hidden="true">
          {[...palabra].map((c, idx) => (
            <span key={idx} style={{ color: COLORES_LETRAS[i++ % COLORES_LETRAS.length] }}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

function useCuentaRegresiva(destino) {
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, destino.getTime() - ahora);
  return {
    terminado: diff === 0,
    dias: Math.floor(diff / 86400000),
    horas: Math.floor((diff / 3600000) % 24),
    minutos: Math.floor((diff / 60000) % 60),
    segundos: Math.floor((diff / 1000) % 60),
  };
}

function CuentaRegresiva() {
  const t = useCuentaRegresiva(evento.fecha);
  if (t.terminado) return <p className="cuenta-fin">¡Hoy es el gran día! 🥳</p>;
  const items = [
    ["días", t.dias, "#ffd6e0"],
    ["horas", t.horas, "#d6ecff"],
    ["min", t.minutos, "#fff3c4"],
    ["seg", t.segundos, "#d9f7d6"],
  ];
  return (
    <div className="cuenta">
      {items.map(([label, valor, bg], i) => (
        <div key={label} className="cuenta-item caja-dibujo" style={{ background: bg, "--giro": `${i % 2 ? 2 : -2}deg` }}>
          <span className="cuenta-num">{String(valor).padStart(2, "0")}</span>
          <span className="cuenta-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Confeti() {
  const piezas = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 8,
        dur: 7 + Math.random() * 6,
        color: ["#ef4444", "#facc15", "#3b82f6", "#22c55e", "#ec4899", "#f97316"][i % 6],
        forma: i % 3,
      })),
    []
  );
  return (
    <div className="confeti" aria-hidden="true">
      {piezas.map((p, i) => (
        <span
          key={i}
          className={`confeti-pieza forma-${p.forma}`}
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, background: p.color }}
        />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <header className="hero">
      <Banderines className="banderines" />
      <Sol className="hero-sol" />
      <NubeSuelta className="nube nube-1" />
      <NubeSuelta className="nube nube-2" />
      <Globo className="globo globo-1" color="#ef4444" />
      <Globo className="globo globo-2" color="#3b82f6" />
      <Globo className="globo globo-3" color="#facc15" />
      <Globo className="globo globo-4" color="#22c55e" />

      <div className="hero-contenido">
        <Arcoiris className="hero-arcoiris" />
        <Birrete className="hero-birrete" />
        <p className="hero-pre">¡Fiesta de despedida de nuestros</p>
        <LetrasColores as="h1" texto="EGRESADITOS!" className="hero-titulo" />
        <p className="hero-jardin">☀️ Rayito de Sol ☀️</p>

        <CuentaRegresiva />
        <a href="#info" className="boton boton-amarillo">
          ¡Ver la invitación! 👇
        </a>
      </div>
    </header>
  );
}

function Intro() {
  return (
    <section className="seccion">
      <div className="papel caja-dibujo intro">
        <Estrella className="deco deco-tl" color="#facc15" />
        <Corazon className="deco deco-br" />
        <h2 className="titulo-seccion">🎉 ¡Se viene un día muy especial!</h2>
        <p>
          Queremos compartir una hermosa tarde de <b className="resalta-amarillo">juegos</b>,{" "}
          <b className="resalta-rosa">risas</b> y <b className="resalta-celeste">diversión</b> para que nuestros pequeños
          disfruten de un último encuentro con sus compañeritos antes de comenzar las vacaciones. 💕
        </p>
      </div>
    </section>
  );
}

function Info() {
  const tarjetas = [
    { icono: "📅", titulo: "¿Cuándo?", texto: evento.fechaTexto, color: "#ffd6e0", giro: -2 },
    { icono: "🕕", titulo: "¿A qué hora?", texto: evento.horaTexto, color: "#d6ecff", giro: 1.5 },
    { icono: "📍", titulo: "¿Dónde?", texto: evento.lugar, color: "#d9f7d6", giro: -1 },
  ];
  return (
    <section id="info" className="seccion">
      <div className="info-grid">
        {tarjetas.map((t) => (
          <div key={t.titulo} className="info-card caja-dibujo" style={{ background: t.color, "--giro": `${t.giro}deg` }}>
            <span className="cinta" />
            <div className="info-icono">{t.icono}</div>
            <h3>{t.titulo}</h3>
            <p>{t.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Actividades() {
  const items = [
    { icono: "🏊‍♀️", texto: "Pileta", color: "#bfe3ff" },
    { icono: "🎈", texto: "Pelotero", color: "#ffd6e0" },
    { icono: "⚽", texto: "Cancha de fútbol", color: "#d9f7d6" },
    { icono: "🎁", texto: "¡Y muchas sorpresitas más!", color: "#fff3c4" },
  ];
  return (
    <section className="seccion">
      <h2 className="titulo-seccion centrado">
        <LetrasColores texto="¡CONTAREMOS CON!" />
      </h2>
      <div className="actividades">
        {items.map((it, i) => (
          <div key={it.texto} className="actividad" style={{ "--delay": `${i * 0.15}s` }}>
            <div className="actividad-icono caja-dibujo" style={{ background: it.color }}>
              {it.icono}
            </div>
            <p>{it.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pautas() {
  const pautas = [
    {
      color: "#fff3c4",
      contenido: (
        <>
          Cada egresadito podrá asistir acompañado por <b className="subrayado">DOS familiares</b>, a elección de cada
          familia. 👨‍👩‍👧
        </>
      ),
    },
    {
      color: "#ffd6e0",
      contenido: (
        <>
          Por cada niño invitado adicional se deberá abonar <b className="subrayado">$10.000</b>. 💵
        </>
      ),
    },
    {
      color: "#d6ecff",
      contenido: (
        <>
          Lo más importante: traer muchas ganas de <b>compartir, disfrutar y pasarla lindo</b>, con buena predisposición,
          respeto y buena onda. ❤️
        </>
      ),
    },
  ];
  return (
    <section className="seccion">
      <h2 className="titulo-seccion centrado">📌 Algunas pautas importantes</h2>
      <p className="centrado subtitulo">Para organizarnos entre todos y evitar malos entendidos, tengamos en cuenta:</p>
      <div className="pautas">
        {pautas.map((p, i) => (
          <div key={i} className="pauta caja-dibujo" style={{ background: p.color, "--giro": `${[-2, 1.5, -1][i]}deg` }}>
            <span className="chinche" />
            <span className="pauta-num">{i + 1}</span>
            <p>{p.contenido}</p>
          </div>
        ))}
      </div>
      <div className="papel caja-dibujo mensaje">
        <p>
          ✨ La idea es que nuestros niños sean los <b className="resalta-amarillo">verdaderos protagonistas</b> y puedan
          despedir esta hermosa etapa rodeados de sus amiguitos, con muchas sonrisas y recuerdos felices.
        </p>
      </div>
    </section>
  );
}

function Egresaditos() {
  return (
    <section className="seccion">
      <h2 className="titulo-seccion centrado">
        <LetrasColores texto="NUESTROS EGRESADITOS" />
      </h2>
      <p className="centrado subtitulo">🎓 ¡Los protagonistas de la fiesta! 🎓</p>
      <div className="galeria">
        {egresaditos.map((e, i) => (
          <figure
            key={e.slug}
            className={`polaroid ${e.tipo}`}
            style={{ "--giro": `${[-3, 2, -1.5, 3, -2, 1][i % 6]}deg` }}
          >
            <span className="cinta" />
            <img src={e.foto} alt={e.nombre} loading="lazy" />
            <figcaption>
              <LetrasColores texto={e.nombre.toUpperCase()} />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Ubicacion() {
  return (
    <section className="seccion">
      <h2 className="titulo-seccion centrado">📍 ¿Cómo llegar a OCTACAMP?</h2>
      <div className="mapa caja-dibujo">
        <iframe
          title="Ubicación OCTACAMP"
          src={evento.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="centrado">
        <a className="boton boton-verde" href={evento.mapsUrl} target="_blank" rel="noreferrer">
          🗺️ Abrir en Google Maps
        </a>
      </div>
    </section>
  );
}

function Final() {
  return (
    <footer className="final">
      <Arcoiris className="final-arcoiris" />
      <p className="final-frase">¡Entre todos hagamos que sea una tarde inolvidable! 🥳🎈</p>
      <h2 className="final-titulo">
        <Corazon className="final-corazon" />
        <LetrasColores texto="¡LOS ESPERAMOS!" />
        <Corazon className="final-corazon" color="#60a5fa" />
      </h2>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Confeti />
      <Hero />
      <main>
        <Intro />
        <Info />
        <Actividades />
        <Pautas />
        <Egresaditos />
        <Ubicacion />
      </main>
      <Final />
    </>
  );
}

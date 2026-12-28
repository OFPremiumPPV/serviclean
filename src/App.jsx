import { useEffect, useState } from 'react'
import { negocio, navLinks, servicios, pilares, pasos, whatsappUrl } from './data'
import { useReveal } from './hooks'

function Logo({ light = false, stacked = false }) {
  return (
    <a href="#inicio" className={`logo ${light ? 'logo--light' : ''} ${stacked ? 'logo--stacked' : ''}`}>
      <img className="logo__mark" src="/brand/logo-mark.svg" alt="" />
      <span className="logo__text">
        <span className="logo__word">
          Servi<strong>clean</strong>
        </span>
        {stacked && <small>Limpieza profesional</small>}
      </span>
    </a>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <Logo light={!scrolled} />
      <nav className={open ? 'open' : ''} aria-label="Principal">
        {navLinks.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="btn btn--solid btn--sm" href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          WhatsApp
        </a>
      </nav>
      <button
        className="burger"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <img className="hero__photo" src="/img/hero.jpg" alt="Sala luminosa y ordenada después de una limpieza profesional" />
      <div className="hero__veil" />
      <div className="hero__content">
        <p className="eyebrow eyebrow--light">Servicios de limpieza</p>
        <h1>
          Espacios limpios,
          <br />
          <em>bienestar</em> en cada rincón
        </h1>
        <p className="hero__lead">
          En Serviclean nos ocupamos de la limpieza de tu hogar, oficina y áreas comunes, con insumos
          certificados y supervisión constante.
        </p>
        <div className="hero__cta">
          <a className="btn btn--solid" href="#cotizar">
            Solicitar cotización
          </a>
          <a className="btn btn--ghost" href="#servicios">
            Ver servicios
          </a>
        </div>
        <ul className="hero__chips">
          <li>Hogar</li>
          <li>Oficina</li>
          <li>Áreas comunes</li>
          <li>Post obra</li>
          <li>Limpieza fina</li>
          <li>Jardinería</li>
        </ul>
      </div>
    </section>
  )
}

function Nosotros() {
  return (
    <section id="nosotros" className="section about">
      <div className="about__grid">
        <div className="about__media reveal">
          <img src="/img/cocina.jpg" alt="Cocina limpia y ordenada" />
          <div className="about__badge">
            <strong>Calidad</strong>
            <span>Insumos certificados y supervisión constante</span>
          </div>
        </div>
        <div className="about__copy">
          <div className="section__head section__head--left reveal">
            <p className="eyebrow">Quiénes somos</p>
            <h2>Limpieza profesional para vivir y trabajar con tranquilidad</h2>
          </div>
          <p className="reveal">
            Serviclean es una empresa de servicios de limpieza. Atendemos hogares, oficinas y áreas
            comunes, además de limpieza post obra, limpieza fina y jardinería.
          </p>
          <p className="reveal">
            Nuestro trabajo se sostiene en dos compromisos: usar insumos certificados y de calidad, y
            mantener supervisión constante en cada servicio. Así el espacio no solo se ve limpio: queda
            cuidado de principio a fin.
          </p>
          <ul className="about__list reveal">
            <li>Servicio para casa, oficina y espacios compartidos</li>
            <li>Productos certificados y de calidad</li>
            <li>Supervisión constante durante el trabajo</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Servicios() {
  return (
    <section id="servicios" className="section section--soft">
      <div className="section__head reveal">
        <p className="eyebrow">Nuestros servicios</p>
        <h2>Lo que hacemos por tu espacio</h2>
        <p>Seis servicios pensados para cubrir el interior, el detalle y el exterior.</p>
      </div>
      <div className="cards">
        {servicios.map((servicio, i) => (
          <article key={servicio.id} className="card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="card__img">
              <img src={servicio.img} alt={servicio.titulo} loading="lazy" />
            </div>
            <div className="card__body">
              <h3>{servicio.titulo}</h3>
              <p>{servicio.texto}</p>
              <ul>
                {servicio.puntos.map((punto) => (
                  <li key={punto}>{punto}</li>
                ))}
              </ul>
              <a href="#cotizar" className="card__link">
                Cotizar este servicio
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Calidad() {
  return (
    <section id="calidad" className="section">
      <div className="section__head reveal">
        <p className="eyebrow">Cómo cuidamos el resultado</p>
        <h2>Insumos de calidad y supervisión constante</h2>
        <p>Dos bases que acompañan todos nuestros servicios de limpieza.</p>
      </div>
      <div className="pillars">
        {pilares.map((pilar, i) => (
          <article key={pilar.titulo} className="pillar reveal" style={{ transitionDelay: `${i * 90}ms` }}>
            <img src={pilar.img} alt="" loading="lazy" />
            <div>
              <h3>{pilar.titulo}</h3>
              <p>{pilar.texto}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Proceso() {
  return (
    <section id="proceso" className="section section--dark">
      <div className="section__head reveal">
        <p className="eyebrow eyebrow--light">Cómo trabajamos</p>
        <h2>Un proceso claro, de la solicitud a la revisión</h2>
      </div>
      <ol className="steps">
        {pasos.map((paso, i) => (
          <li key={paso.n} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <span>{paso.n}</span>
            <h3>{paso.titulo}</h3>
            <p>{paso.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Cotizar() {
  const [enviado, setEnviado] = useState(false)
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    servicio: 'Hogar',
    mensaje: '',
  })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const texto = [
      'Hola, quiero cotizar un servicio de Serviclean.',
      `Nombre: ${form.nombre}`,
      `Teléfono: ${form.telefono}`,
      `Servicio: ${form.servicio}`,
      form.mensaje ? `Mensaje: ${form.mensaje}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappUrl(texto), '_blank', 'noopener,noreferrer')
    setEnviado(true)
  }

  return (
    <section id="cotizar" className="section quote">
      <div className="quote__grid">
        <div className="quote__copy reveal">
          <p className="eyebrow">Cotiza tu servicio</p>
          <h2>Cuéntanos qué espacio quieres dejar impecable</h2>
          <p>
            Completa el formulario con el servicio que necesitas. Te responderemos para afinar el
            alcance y la cotización.
          </p>
          <ul className="quote__notes">
            <li>Hogar, oficina, áreas comunes, post obra, limpieza fina o jardinería</li>
            <li>Insumos certificados y de calidad</li>
            <li>Supervisión constante en cada servicio</li>
          </ul>
          <p className="quote__phone">
            Teléfono / WhatsApp:{' '}
            <a href={`tel:+${negocio.telefonoIntl}`}>{negocio.telefono}</a>
          </p>
          <a className="btn btn--solid" href={whatsappUrl()} target="_blank" rel="noreferrer">
            Escribir por WhatsApp
          </a>
        </div>
        <form className="quote__form reveal" onSubmit={onSubmit}>
          {enviado ? (
            <div className="quote__ok" role="status">
              <strong>Solicitud recibida</strong>
              <p>
                Gracias, {form.nombre}. Abrimos WhatsApp con tu solicitud de {form.servicio.toLowerCase()}.
                Si no se abrió, escríbenos al {negocio.telefono}.
              </p>
              <button type="button" className="btn btn--solid" onClick={() => setEnviado(false)}>
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <>
              <label>
                Nombre
                <input name="nombre" value={form.nombre} onChange={onChange} required autoComplete="name" />
              </label>
              <label>
                Teléfono
                <input
                  name="telefono"
                  value={form.telefono}
                  onChange={onChange}
                  required
                  inputMode="tel"
                  autoComplete="tel"
                />
              </label>
              <label>
                Servicio
                <select name="servicio" value={form.servicio} onChange={onChange}>
                  {servicios.map((s) => (
                    <option key={s.id}>{s.titulo}</option>
                  ))}
                </select>
              </label>
              <label>
                Mensaje
                <textarea
                  name="mensaje"
                  value={form.mensaje}
                  onChange={onChange}
                  rows="4"
                  placeholder="Tipo de espacio, tamaño aproximado o cualquier detalle útil."
                />
              </label>
              <button className="btn btn--solid btn--block" type="submit">
                Enviar solicitud
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <Logo light stacked />
      <p>{negocio.lema}</p>
      <p>
        Teléfono / WhatsApp:{' '}
        <a href={`tel:+${negocio.telefonoIntl}`}>{negocio.telefono}</a>
      </p>
      <nav>
        {navLinks.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <a href="#cotizar">Cotizar</a>
      </nav>
      <small>© 2026 Serviclean. Todos los derechos reservados.</small>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Nosotros />
        <Servicios />
        <Calidad />
        <Proceso />
        <Cotizar />
      </main>
      <Footer />
      <a className="wa-float" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        WhatsApp
      </a>
    </>
  )
}

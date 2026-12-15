import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const STACK = [
  'Playwright',
  'Selenium',
  'JavaScript',
  'React',
  'HTML/CSS',
  'Java',
  'API testing',
  'GitHub Actions',
  'Git',
  'Allure',
  'IA generativa',
  'QA manual',
];

// Cada proyecto enlaza a su repo; repo: null = todavía no está publicado.
const PROYECTOS = [
  {
    nombre: 'AI Test Generator',
    descripcion: 'Agente de IA que genera tests E2E con Playwright a partir del código fuente de la app.',
    tags: ['IA', 'Playwright', 'TypeScript'],
    estado: 'En construcción',
    repo: null,
  },
  {
    nombre: 'Inventario del Hogar',
    descripcion: 'App web con autenticación y base de datos en la nube. Próximo paso: suite E2E con Playwright y CI.',
    tags: ['JavaScript', 'GitHub Pages'],
    repo: 'https://github.com/dbquiroga/inventario-hogar',
  },
  {
    nombre: 'Playwright + JavaScript',
    descripcion: 'Framework de automatización con Page Object Model y reportes en Allure.',
    tags: ['Playwright', 'POM', 'Allure'],
    estado: 'Colaboración',
    repo: 'https://github.com/MET-Testing/plawyright-javascript',
  },
  {
    nombre: 'WebdriverIO Test Suite',
    descripcion: 'Suite de pruebas web con WebdriverIO y JavaScript, con guía paso a paso.',
    tags: ['WebdriverIO', 'JavaScript'],
    repo: 'https://github.com/dbquiroga/wdio_testSuite',
  },
  {
    nombre: 'Selenium Boilerplate',
    descripcion: 'Plantilla base de Selenium con Python para arrancar automatizaciones.',
    tags: ['Selenium', 'Python'],
    repo: 'https://github.com/dbquiroga/selenium_boilerplate',
  },
  {
    nombre: 'turnoVital',
    descripcion: 'App interna construida con Appsmith.',
    tags: ['Appsmith', 'JavaScript'],
    estado: 'Colaboración',
    repo: 'https://github.com/turnoVitalOrg/turnoVital',
  },
];

const CONTACTO = [
  {label: 'LinkedIn', href: 'https://www.linkedin.com/in/dbquiroga/'},
  {label: 'GitHub', href: 'https://github.com/dbquiroga'},
  {label: 'Email', href: 'mailto:dbquiroga.day@gmail.com'},
];

// Foto real (no el avatar): reemplazar por /img/day-real.jpg cuando esté.
const FOTO_REAL = '/img/me.png';

export default function PerfilProfesional({abierto}) {
  const foto = useBaseUrl(FOTO_REAL);
  return (
    <section
      id="perfil"
      className={styles.perfil}
      hidden={!abierto}
      aria-labelledby="perfil-titulo">
      <div className="container">
        <div className={styles.encabezado}>
          <div>
            <h2 id="perfil-titulo" className={styles.titulo}>
              QA Automation que convierte cada release en{' '}
              <span className={styles.degrade}>una entrega confiable</span>
            </h2>
            <p className={styles.bajada}>
              QA con manos de dev: me encargo del proceso E2E completo, arreglo
              bugs y meto código productivo. Y uso IA para hacerlo más rápido
              sin perder criterio de calidad.
            </p>
          </div>
          <figure className={styles.polaroid}>
            <img src={foto} alt="Foto de Day Quiroga" loading="lazy" />
            <figcaption>Hay una persona real detrás 🙂</figcaption>
          </figure>
        </div>

        <div className={styles.bento}>
          <article className={styles.card}>
            <span className={styles.icono} aria-hidden="true">🧪</span>
            <h3>E2E de punta a punta</h3>
            <p>
              Me encargo de todo el proceso: qué flujos probar, la automatización,
              la integración al pipeline de CI/CD y reportes que entienden tanto
              el equipo técnico como el de negocio.
            </p>
          </article>

          <article className={styles.card}>
            <span className={styles.icono} aria-hidden="true">💻</span>
            <h3>También codeo</h3>
            <p>
              Leo y entiendo el código de la app, resuelvo bugs sencillos de
              front y del producto en general, y subo código productivo con mis
              propios PRs.
            </p>
          </article>

          <article className={styles.card}>
            <span className={styles.icono} aria-hidden="true">🏢</span>
            <h3>Para empresas</h3>
            <p>Automatización E2E para pymes y startups, con diagnóstico inicial gratuito.</p>
            <Link className={styles.enlace} to="/docs/servicios/automatizacion-e2e">
              Ver el servicio →
            </Link>
          </article>

          <article className={`${styles.card} ${styles.cardCompleta}`}>
            <span className={styles.icono} aria-hidden="true">🧰</span>
            <h3>Stack</h3>
            <ul className={styles.chips}>
              {STACK.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className={styles.proyectosEncabezado}>
          <h3 className={styles.subtitulo}>Proyectos</h3>
          <a className={styles.enlace} href="https://github.com/dbquiroga?tab=repositories" target="_blank" rel="noopener noreferrer">
            Ver todos en GitHub →
          </a>
        </div>
        <ul className={styles.proyectos}>
          {PROYECTOS.map((p) => {
            const contenido = (
              <>
                <div className={styles.proyectoCabecera}>
                  <h4>{p.nombre}</h4>
                  {p.estado && <span className={styles.estado}>{p.estado}</span>}
                </div>
                <p>{p.descripcion}</p>
                <ul className={styles.chips}>
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <span className={styles.repo}>
                  {p.repo ? 'Ver repo →' : 'Repo próximamente'}
                </span>
              </>
            );
            return (
              <li key={p.nombre}>
                {p.repo ? (
                  <a className={styles.proyecto} href={p.repo} target="_blank" rel="noopener noreferrer">
                    {contenido}
                  </a>
                ) : (
                  <div className={`${styles.proyecto} ${styles.proyectoPendiente}`}>{contenido}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className={styles.contacto}>
          <span>¿Hablamos?</span>
          {CONTACTO.map((c) => (
            <a key={c.label} className={styles.boton} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              {c.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

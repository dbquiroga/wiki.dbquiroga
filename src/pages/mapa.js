import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Ficha, {ETIQUETA_CATEGORIA} from '../components/Ficha';
import Glifo from '../components/Glifo';
import styles from '../components/diagnostico.module.css';
import {competencias as datos, anclaCelda, nombreNivel} from '../lib/competencias';

const NIVELES = datos.niveles.map((n) => n.id);

function MatrizArea({area}) {
  return (
    <li className={styles.matrizFila}>
      <Link className={styles.matrizArea} to={`#${area.id.replace(/_/g, '-')}`}>
        {area.nombre}
      </Link>
      <ul className={styles.matrizCeldas}>
        {NIVELES.map((n) => {
          const celda = area.celdas.find((c) => c.nivel === n);
          const categoria = celda?.respaldo.mercado[0]?.categoria;
          return (
            <li key={n}>
              <Link
                className={styles.matrizCelda}
                to={`#${anclaCelda(area.id, n)}`}
                aria-label={`${area.nombre}, ${nombreNivel(n)}${categoria ? `, ${ETIQUETA_CATEGORIA[categoria]}` : ''}`}>
                <Glifo nivel={n} />
                <span className={styles.matrizNivel}>{nombreNivel(n)}</span>
                {categoria ? <span className={styles.matrizMercado}>{ETIQUETA_CATEGORIA[categoria]}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

function SeccionArea({area}) {
  const id = area.id.replace(/_/g, '-');
  return (
    <section className={styles.mapaArea} aria-labelledby={id}>
      <h2 id={id}>{area.nombre}</h2>
      <p className={styles.bajada}>{area.resumen}</p>
      <div className={styles.mapaCeldas}>
        {NIVELES.map((n) => (
          <Ficha key={n} area={area.id} nivel={n} />
        ))}
      </div>
      <p>
        <Link to="#matriz">Volver a la matriz</Link>
      </p>
    </section>
  );
}

export default function Mapa() {
  return (
    <Layout
      title="Mapa de competencias"
      description="12 áreas por 5 niveles: comportamientos observables, señal de evidencia, respaldo del mercado y recursos para cada celda.">
      <main className={styles.raiz}>
        <header className={styles.cabecera}>
          <span className={styles.rotulo}>Mapa de competencias</span>
          <h1>12 áreas, 5 niveles, una celda para cada paso</h1>
          <p className={styles.bajada}>
            Cada celda dice qué hace alguien en ese nivel, qué evidencia lo demuestra, cuánto lo pide el mercado y con qué
            practicarlo. Las áreas están ordenadas por lo que más piden los avisos de LATAM hispano.
          </p>
          <p>
            <Link className={`button button--primary ${styles.boton}`} to="/diagnostico">
              Hacer el diagnóstico
            </Link>
          </p>
        </header>

        <section id="matriz" aria-labelledby="matriz-titulo">
          <h2 id="matriz-titulo" className={styles.srOnly}>
            Matriz de competencias
          </h2>
          <ul className={styles.matrizLista}>
            {datos.areas.map((a) => (
              <MatrizArea key={a.id} area={a} />
            ))}
          </ul>
          <p className={`${styles.meta} ${styles.matrizLeyenda}`}>
            Cada palote es un nivel. El check cierra el grupo: Lead. Debajo de cada glifo, cuánto lo piden los avisos del
            nivel.
          </p>
        </section>

        {datos.areas.map((a) => (
          <SeccionArea key={a.id} area={a} />
        ))}
      </main>
    </Layout>
  );
}

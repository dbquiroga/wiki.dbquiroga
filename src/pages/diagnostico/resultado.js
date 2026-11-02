import React, {useEffect, useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import ResultadoDiagnostico from '../../components/ResultadoDiagnostico';
import styles from '../../components/diagnostico.module.css';
import {competencias} from '../../lib/competencias';
import {leerQuery} from '../../lib/compartir';
import {diagnosticar} from '../../lib/diagnostico';

/** Resultado compartido: solo lectura, sin formulario y sin tocar el localStorage de quien lo abre. */
export default function ResultadoCompartido() {
  // La query se lee después de montar: el HTML estático se genera sin ella y no debe diferir del primer render.
  const [lectura, setLectura] = useState('pendiente');
  useEffect(() => {
    setLectura(leerQuery(competencias, window.location.search));
  }, []);
  const diagnostico = useMemo(
    () => (lectura !== 'pendiente' && lectura.ok ? diagnosticar(competencias, lectura.respuestas, lectura.objetivo) : null),
    [lectura],
  );

  return (
    <Layout title="Resultado compartido" description="Un resultado del diagnóstico de nivel QA, en solo lectura.">
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className={styles.raiz} data-listo={lectura !== 'pendiente' ? 'true' : undefined}>
        <header className={styles.cabecera}>
          <span className={styles.rotulo}>Resultado compartido</span>
          <h1>Un diagnóstico, en solo lectura</h1>
          <p className={styles.bajada}>
            Alguien compartió este resultado con vos. Muestra a qué se parecen sus hábitos en cada área y no dice nada
            más sobre la persona. No se puede modificar desde acá.
          </p>
          <p>
            <Link className={`button button--primary ${styles.boton}`} to="/diagnostico">
              Hacer mi propio diagnóstico
            </Link>
          </p>
        </header>
        {diagnostico ? (
          <section aria-labelledby="resultado-compartido">
            <h2 id="resultado-compartido">Resultado</h2>
            <ResultadoDiagnostico diagnostico={diagnostico} compartido />
          </section>
        ) : lectura === 'pendiente' ? (
          <p className={styles.vacio} role="status">
            Cargando el resultado...
          </p>
        ) : lectura.motivo === 'version' ? (
          <p className={styles.vacio} role="alert">
            Este link es de una versión anterior del cuestionario y las respuestas ya no coinciden con las preguntas
            actuales, así que no se puede mostrar. Quien lo compartió puede generar uno nuevo.
          </p>
        ) : (
          <p className={styles.vacio} role="alert">
            Este link no tiene un resultado válido. Puede estar cortado.
          </p>
        )}
      </main>
    </Layout>
  );
}

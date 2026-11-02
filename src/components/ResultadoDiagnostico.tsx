import React from 'react';
import styles from './diagnostico.module.css';
import ResultadoArea from './ResultadoArea';
import {buscarArea, nombreNivel} from '../lib/competencias';
import type {Diagnostico} from '../lib/diagnostico';

interface Props {
  diagnostico: Diagnostico;
  /** Vista de un resultado compartido: el texto le habla a quien mira, no a quien respondió. */
  compartido?: boolean;
}

/** Resultado completo: recomendaciones en orden, mantenimiento y áreas sin datos. */
export default function ResultadoDiagnostico({diagnostico, compartido = false}: Props) {
  const {recomendaciones, mantenimiento, sinDatos, objetivo, objetivoElegido} = diagnostico;
  const evaluadas = recomendaciones.length + mantenimiento.length;
  if (evaluadas === 0) {
    return (
      <p className={styles.vacio}>
        {compartido
          ? 'Este resultado no trae respuestas suficientes en ninguna área para mostrar un nivel.'
          : 'Todavía no hay áreas con respuestas suficientes. Respondé al menos 2 preguntas de un área para ver tu resultado.'}
      </p>
    );
  }
  return (
    <div>
      <p className={styles.resumenObjetivo}>
        {compartido ? 'Orden de prioridad, apuntando a ' : 'Orden por prioridad, apuntando a '}
        <strong>{nombreNivel(objetivo)}</strong>
        {objetivoElegido
          ? compartido
            ? ' (el objetivo que eligió quien respondió)'
            : ' (el objetivo que elegiste)'
          : compartido
            ? ' (un nivel por encima de la mediana de sus áreas)'
            : ' (un nivel por encima de la mediana de tus áreas)'}
        . Primero lo que más pide el mercado, después la distancia al objetivo.
      </p>

      {recomendaciones.length > 0 && (
        <section aria-labelledby="por-donde-empezar">
          <h3 id="por-donde-empezar" className={styles.subtitulo}>
            Por dónde empezar
          </h3>
          <ol className={styles.listaResultados}>
            {recomendaciones.map((r, i) => (
              <li key={r.areaId}>
                <ResultadoArea resultado={r.resultado} orden={i + 1} encabezadoNivel="h4" />
              </li>
            ))}
          </ol>
        </section>
      )}

      {mantenimiento.length > 0 && (
        <section aria-labelledby="mantenimiento">
          <h3 id="mantenimiento" className={styles.subtitulo}>
            Para mantener
          </h3>
          <p className={styles.meta}>Áreas donde ya estás en el nivel objetivo o por encima.</p>
          <ul className={styles.listaResultados}>
            {mantenimiento.map((r) => (
              <li key={r.areaId}>
                <ResultadoArea resultado={r} encabezadoNivel="h4" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {sinDatos.length > 0 && (
        <p className={styles.meta}>
          Sin datos suficientes todavía: {sinDatos.map((r) => buscarArea(r.areaId)?.nombre).join(', ')}.
        </p>
      )}
    </div>
  );
}

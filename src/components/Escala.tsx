import React from 'react';
import Glifo from './Glifo';
import styles from './diagnostico.module.css';
import {nombreNivel} from '../lib/competencias';
import {NIVELES} from '../lib/diagnostico';
import type {NivelId} from '../lib/tipos';

/** Cinco celdas con su glifo: la alcanzada dice "hoy", la siguiente "próximo". */
export default function Escala({actual, siguiente}: {actual: NivelId | null; siguiente: NivelId | null}) {
  return (
    <ol className={styles.escala} aria-label="Escala de niveles">
      {NIVELES.map((n) => {
        const esActual = n === actual;
        const esSiguiente = !esActual && n === siguiente;
        return (
          <li key={n} className={esActual ? styles.actual : esSiguiente ? styles.siguiente : undefined} aria-current={esActual ? 'step' : undefined}>
            <Glifo nivel={n} />
            <span className={styles.escNombre}>{nombreNivel(n)}</span>
            <span className={styles.escEstado}>{esActual ? 'hoy' : esSiguiente ? 'próximo' : ''}</span>
          </li>
        );
      })}
    </ol>
  );
}

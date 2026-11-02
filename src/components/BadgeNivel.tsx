import React from 'react';
import Glifo from './Glifo';
import styles from './diagnostico.module.css';
import {nombreNivel} from '../lib/competencias';
import type {NivelId} from '../lib/tipos';

/** Etiqueta con el glifo de palotes y el nombre del nivel. */
export default function BadgeNivel({nivel}: {nivel: NivelId}) {
  return (
    <span className={styles.badge}>
      <span className={styles.badgeGlifo}>
        <Glifo nivel={nivel} />
      </span>
      <span className={styles.badgeTxt}>{nombreNivel(nivel)}</span>
    </span>
  );
}

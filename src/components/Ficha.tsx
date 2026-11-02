import React from 'react';
import BadgeNivel from './BadgeNivel';
import styles from './diagnostico.module.css';
import {anclaCelda, buscarArea, buscarCelda, buscarRecurso, nombreNivel} from '../lib/competencias';
import type {ItemMercado, NivelId, UbicacionRecurso} from '../lib/tipos';

export const ETIQUETA_CATEGORIA: Record<string, string> = {
  requerido: 'requerido',
  diferencial: 'diferencial',
  marginal: 'marginal',
  no_aplica: 'sin avisos',
  evidencia_insuficiente: 'evidencia insuficiente',
  sin_tema: 'sin dato de mercado',
};

/** "requerido (13 / 19 de 21)": categoría y conteo. */
export function textoMercado(item: ItemMercado): string {
  const categoria = ETIQUETA_CATEGORIA[item.categoria] ?? item.categoria;
  return item.conteo ? `${categoria} (${item.conteo})` : categoria;
}

export function claseMercado(categoria: string): string | undefined {
  return categoria === 'requerido' ? styles.mercado_requerido : undefined;
}

function Recursos({recursos}: {recursos: UbicacionRecurso[]}) {
  if (!recursos.length) return null;
  return (
    <ul className={styles.recursos} aria-label="Recursos">
      {recursos.map((r, i) => {
        const recurso = buscarRecurso(r.recurso);
        if (!recurso) return null;
        return (
          <li key={`${r.recurso}-${i}`}>
            <a href={recurso.url} target="_blank" rel="noopener noreferrer">
              {recurso.titulo}
            </a>
            {r.ubicacion ? <span className={styles.meta}> · {r.ubicacion}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 13l6 6L21 5" />
    </svg>
  );
}

/** Celda de la matriz: comportamientos observables, señal de evidencia, respaldo y recursos. Lleva id="<area>-<nivel>". */
export default function Ficha({area, nivel}: {area: string; nivel: NivelId}) {
  const datosArea = buscarArea(area);
  const celda = buscarCelda(area, nivel);
  if (!datosArea || !celda) return null;
  const id = anclaCelda(area, nivel);
  const variantes = celda.comportamientos_variante ?? [];
  const evidenciaVariante = celda.evidencia_variante ?? [];

  return (
    <article className={styles.celda} id={id} aria-labelledby={`${id}-titulo`}>
      <div className={styles.celdaCab}>
        <span className={styles.meta}>
          {datosArea.nombre} / {nombreNivel(nivel)}
        </span>
        <BadgeNivel nivel={nivel} />
      </div>
      <div className={styles.celdaCuerpo}>
        <h3 id={`${id}-titulo`} className={styles.celdaTitulo}>
          {nombreNivel(nivel)}
        </h3>
        <ul className={styles.comportamientos} aria-label="Comportamientos observables">
          {celda.comportamientos.map((c) => (
            <li key={c.id}>
              <Check />
              <span>{c.texto}</span>
            </li>
          ))}
        </ul>

        {variantes.length > 0 && (
          <details className={styles.variante}>
            <summary>Variante mobile</summary>
            <ul className={styles.comportamientos} aria-label="Comportamientos de la variante mobile">
              {variantes.map((c) => (
                <li key={c.id}>
                  <Check />
                  <span>{c.texto}</span>
                </li>
              ))}
            </ul>
            {evidenciaVariante.map((e) => (
              <p className={styles.evidenciaCelda} key={e.variante}>
                <b>Señal de evidencia (mobile)</b>
                {e.texto}
              </p>
            ))}
          </details>
        )}

        <p className={styles.evidenciaCelda}>
          <b>Señal de evidencia</b>
          {celda.evidencia}
        </p>

        <div className={styles.respaldo}>
          {celda.respaldo.mercado.map((m) => (
            <span key={m.tema}>
              {m.tema}: <strong className={claseMercado(m.categoria)}>{textoMercado(m)}</strong>
            </span>
          ))}
        </div>
        <Recursos recursos={celda.recursos} />
      </div>
    </article>
  );
}

import React from 'react';
import Layout from '@theme/Layout';
import Cuestionario from '../components/Cuestionario';
import styles from '../components/diagnostico.module.css';

export default function Diagnostico() {
  return (
    <Layout
      title="Diagnóstico"
      description="46 situaciones reales de QA en 12 áreas. Mirá en qué nivel se parecen tus hábitos y cuál es el paso siguiente.">
      <main className={styles.raiz}>
        <header className={styles.cabecera}>
          <span className={styles.rotulo}>Diagnóstico</span>
          <h1>Contá qué hacés, no lo que sabés</h1>
          <p className={styles.bajada}>
            Cada pregunta es una situación del trabajo. Las opciones describen hábitos de niveles distintos y no hay
            respuesta correcta: elegí la que más se parece a lo que hacés habitualmente. Siempre podés decir «Todavía
            no hice algo así» o «No aplica».
          </p>
        </header>
        <Cuestionario />
      </main>
    </Layout>
  );
}

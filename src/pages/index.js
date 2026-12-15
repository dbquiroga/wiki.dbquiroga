import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import PerfilProfesional from '@site/src/components/PerfilProfesional';

import styles from './index.module.css';

function HomepageHeader({perfilAbierto, onTogglePerfil}) {
  const {siteConfig} = useDocusaurusContext();
  const [girando, setGirando] = useState(false);
  return (
    <header className={clsx('heroBanner', styles.heroBanner)} style={{flex:1, backgroundSize:'100%'}}> 
      <div className="container">
        <div className='heroTextContainer'>
          <div className={clsx('avatarArea', styles.avatarArea)}>
            <button
              type="button"
              className={clsx(styles.avatarBoton, !perfilAbierto && styles.invita, girando && styles.girando)}
              aria-expanded={perfilAbierto}
              aria-controls="perfil"
              aria-label={perfilAbierto ? 'Ocultar quién soy' : 'Conocer quién soy'}
              onClick={() => { setGirando(true); onTogglePerfil(); }}
              onAnimationEnd={() => setGirando(false)}>
              <img src={require("/img/me.png").default} alt="Day Quiroga" />
            </button>
            <span className={styles.globo} aria-hidden="true">
              {perfilAbierto ? '¡Acá abajo! 👇' : '¡Tocame! 👋'}
            </span>
          </div>
          <div className='heroTextArea'>
          <p className="heroTextTitle">{siteConfig.title}</p>
          <p className="heroTextSubTitle">{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--md"
              to="/docs/intro">
              Ir a la documentación✨
            </Link>
            <Link
              className="button button--secondary button--md"
              to="/diagnostico">
              Hacer el diagnóstico
            </Link>
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const [perfilAbierto, setPerfilAbierto] = useState(false);

  // Se abre solo a pedido; con #perfil en la URL llega abierto (para compartir).
  useEffect(() => {
    if (window.location.hash === '#perfil') setPerfilAbierto(true);
  }, []);

  useEffect(() => {
    if (perfilAbierto) {
      document.getElementById('perfil')?.scrollIntoView({behavior: 'smooth'});
    }
  }, [perfilAbierto]);

  return (
    <Layout
      id="wrapper-home"
      title={`Home | ${siteConfig.title}`}
      description="Data base Quiroga">
      <HomepageHeader
        perfilAbierto={perfilAbierto}
        onTogglePerfil={() => setPerfilAbierto((a) => !a)}
      />
      <PerfilProfesional abierto={perfilAbierto} />
    </Layout>
  );
}

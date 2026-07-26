import React, {type ReactNode} from 'react';
import Layout from '@theme/Layout';
import styles from './sobre.module.css';

export default function AboutPage(): ReactNode {
  return (
    <Layout title="Sobre" description="Sobre Anniely Mariah">
      <div className={styles.page}>
        <header className={styles.hero}>
          <h1 className={styles.title}>Sobre</h1>
          <p className={styles.subtitle}>
            Desenvolvedora júnior, escritora e aspirante a baixista.
          </p>
        </header>

        <main className={styles.content}>
          <p>
            Bem-vindo! Eu sou Anniely Mariah, uma desenvolvedora júnior e
            aspirante a baixista. Este é um blog técnico que desenvolvi com o
            objetivo de registrar meu caminhar em meio à tecnologia e
            disseminar o aprendizado que obtenho durante este percurso.
          </p>

          <p>
            Atualmente, estou cursando{' '}
            <strong>
              Ciência da Computação na Universidade Estadual da Paraíba —
              campus VII
            </strong>
            . Desenvolvi aplicações como o sistema de gerenciamento de mesas
            de RPG para o projeto de extensão Interfaces Narrativas. Também
            fui diretora de projetos da empresa júnior Knex Consultoria.
          </p>

          <p>
            Fora da minha área técnica, também tenho alguns gostos e hobbies.
            Sempre fui imaginativa; por isso, sempre gostei de desenhar e
            escrever. Durante a pandemia, desenvolvi uma certa aptidão para a
            música e aprendi vários instrumentos de lá para cá — até o momento
            da escrita deste Sobre, tenho o meu favorito: o baixo.
          </p>

          <p>
            Esses são alguns dos meus pequenos feitos, mas, no geral, me sinto
            distante do entendimento que desejo ter na minha área — e é por
            esse motivo que construí este blog. Por meio dele, quero registrar
            minhas notas para que as pessoas consigam visualizar meu
            aprimoramento como programadora. Até porque eu mesma quero ver o
            meu próprio potencial.
          </p>

          <p>
            Além disso, quero vincular o meu lado criativo a este espaço.
            Acredito que, diversas vezes, vou sair do tema geral das
            postagens para acrescentar um pouco do meu pessoal. Talvez até
            tenham desenhos anexados — quem sabe?
          </p>

          <p>
            No geral, é isso. Mesmo sendo uma produção técnica, não desejo
            fazer algo monótono e &quot;profissional&quot;, e sim deixar minha
            marca do jeito que <strong>eu</strong> sou.
          </p>

          <p>
            Caso gostem do que tenho a expor e desejem entrar em contato, é
            possível falar comigo pelo meu{' '}
            <a href="mailto:annielyms.contato@gmail.com">e-mail comercial</a>.
            Mas entendam que, a depender do assunto, talvez eu não retorne o
            contato.
          </p>
        </main>
      </div>
    </Layout>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { clientesApi } from '../../api/clientesApi';
import styles from './Dashboard.module.css';

export function Dashboard() {
  const { usuario } = useAuth();
  const [totalClientes, setTotalClientes] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    clientesApi
      .listar('', 1, 1)
      .then((result) => setTotalClientes(result.total))
      .catch(() => setErro('Não foi possível carregar o total de clientes.'));
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div>
          <span className={styles.badge}>Bem-vindo</span>
          <h1 className={styles.title}>Olá, {usuario?.nome}</h1>
          <p className={styles.subtitle}>
            Aqui você gerencia todos os clientes cadastrados no seu CRM.
          </p>
        </div>
      </header>

      <section className={styles.cards}>
        <article className={styles.card}>
          <span className={styles.cardLabel}>Total de clientes</span>
          <strong className={styles.cardValue}>
            {totalClientes ?? (erro ? '—' : '...')}
          </strong>
          <span className={styles.cardHint}>
            {erro ?? 'Inclui clientes ativos e inativos'}
          </span>
        </article>

        <article className={styles.card}>
          <span className={styles.cardLabel}>Seu papel no CRM</span>
          <strong className={styles.cardValue}>{usuario?.role}</strong>
          <span className={styles.cardHint}>Acesso total ao sistema</span>
        </article>

        <article className={styles.card}>
          <span className={styles.cardLabel}>E-mail da conta</span>
          <strong className={styles.cardValue}>{usuario?.email}</strong>
          <span className={styles.cardHint}>Identificador único de login</span>
        </article>
      </section>

      <section className={styles.actions}>
        <h2 className={styles.actionsTitle}>Atalhos</h2>
        <div className={styles.actionsList}>
          <Link to="/clientes" className={styles.action}>
            <span className={styles.actionTitle}>Ver clientes</span>
            <span className={styles.actionDesc}>Lista, busca, edição e exclusão</span>
          </Link>
          <Link to="/clientes/novo" className={styles.actionPrimary}>
            <span className={styles.actionTitle}>+ Novo cliente</span>
            <span className={styles.actionDesc}>Cadastrar um cliente agora</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

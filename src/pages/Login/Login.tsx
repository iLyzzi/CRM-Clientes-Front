import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../hooks/useAuth';
import styles from './Login.module.css';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErro(null);
    setEnviando(true);
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (e) {
      const apiMessage = axios.isAxiosError(e) ? (e.response?.data as { error?: string })?.error : null;
      setErro(apiMessage ?? 'Não foi possível entrar. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className={styles.page}>
      <aside className={styles.brandSide}>
        <div className={styles.brandContent}>
          <div className={styles.brand}>
            <span className={styles.brandMark}>CRM</span>
            <h1 className={styles.brandName}>Clientes</h1>
          </div>
          <h2 className={styles.brandHeadline}>Gerencie seus clientes em um só lugar.</h2>
          <p className={styles.brandText}>
            Cadastro, busca, edição e histórico — tudo organizado com autenticação JWT e
            arquitetura limpa.
          </p>
          <ul className={styles.brandFeatures}>
            <li>Login seguro com JWT</li>
            <li>CRUD completo de clientes</li>
            <li>Busca instantânea</li>
          </ul>
        </div>
      </aside>

      <section className={styles.formSide}>
        <div className={styles.formContainer}>
          <h2 className={styles.title}>Entrar</h2>
          <p className={styles.subtitle}>Acesse sua conta para gerenciar seus clientes.</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <label className={styles.field}>
              <span className={styles.label}>E-mail</span>
              <input
                type="email"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                autoFocus
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Senha</span>
              <input
                type="password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </label>

            {erro && <div className={styles.error}>{erro}</div>}

            <button type="submit" className={styles.submit} disabled={enviando}>
              {enviando ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className={styles.footer}>
            Não tem conta? <Link to="/register">Cadastre-se</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

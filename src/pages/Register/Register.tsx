import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../hooks/useAuth';
import styles from './Register.module.css';

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErro(null);
    setEnviando(true);
    try {
      await register({ nome, email, password });
      navigate('/dashboard');
    } catch (e) {
      const apiMessage = axios.isAxiosError(e) ? (e.response?.data as { error?: string })?.error : null;
      setErro(apiMessage ?? 'Não foi possível concluir o cadastro.');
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
          <h2 className={styles.brandHeadline}>Crie sua conta de administrador.</h2>
          <p className={styles.brandText}>
            O primeiro acesso ao CRM. Depois disso você poderá cadastrar e gerenciar todos os
            clientes do sistema.
          </p>
          <ul className={styles.brandFeatures}>
            <li>Acesso completo ao sistema</li>
            <li>Senha protegida com BCrypt</li>
            <li>Sessão via JWT</li>
          </ul>
        </div>
      </aside>

      <section className={styles.formSide}>
        <div className={styles.formContainer}>
          <h2 className={styles.title}>Criar conta</h2>
          <p className={styles.subtitle}>Cadastre o usuário administrador do CRM.</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <label className={styles.field}>
              <span className={styles.label}>Nome</span>
              <input
                type="text"
                className={styles.input}
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Como devemos te chamar"
                required
                autoFocus
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>E-mail</span>
              <input
                type="email"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Senha</span>
              <input
                type="password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                minLength={6}
                required
              />
            </label>

            {erro && <div className={styles.error}>{erro}</div>}

            <button type="submit" className={styles.submit} disabled={enviando}>
              {enviando ? 'Cadastrando...' : 'Criar conta'}
            </button>
          </form>

          <div className={styles.footer}>
            Já tem conta? <Link to="/login">Entrar</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

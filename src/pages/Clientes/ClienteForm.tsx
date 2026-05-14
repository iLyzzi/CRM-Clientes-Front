import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { clientesApi } from '../../api/clientesApi';
import { ClienteFormData } from '../../types/cliente';
import styles from './Clientes.module.css';

const VAZIO: ClienteFormData = {
  nome: '',
  email: '',
  telefone: '',
  documento: '',
  endereco: '',
  observacoes: '',
};

export function ClienteForm() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const editando = Boolean(id);

  const [form, setForm] = useState<ClienteFormData>(VAZIO);
  const [carregando, setCarregando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setCarregando(true);
    clientesApi
      .obter(id)
      .then((cliente) =>
        setForm({
          nome: cliente.nome,
          email: cliente.email,
          telefone: cliente.telefone,
          documento: cliente.documento,
          endereco: cliente.endereco ?? '',
          observacoes: cliente.observacoes ?? '',
        })
      )
      .catch(() => setErro('Não foi possível carregar este cliente.'))
      .finally(() => setCarregando(false));
  }, [id]);

  const handleChange = (campo: keyof ClienteFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((atual) => ({ ...atual, [campo]: e.target.value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErro(null);
    setEnviando(true);
    try {
      const payload: ClienteFormData = {
        ...form,
        endereco: form.endereco?.trim() ? form.endereco : null,
        observacoes: form.observacoes?.trim() ? form.observacoes : null,
      };
      if (editando && id) {
        await clientesApi.atualizar(id, payload);
      } else {
        await clientesApi.criar(payload);
      }
      navigate('/clientes');
    } catch (e) {
      const apiMessage = axios.isAxiosError(e) ? (e.response?.data as { error?: string })?.error : null;
      setErro(apiMessage ?? 'Erro ao salvar cliente.');
    } finally {
      setEnviando(false);
    }
  };

  if (carregando) {
    return <div className={styles.loading}>Carregando...</div>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{editando ? 'Editar cliente' : 'Novo cliente'}</h1>
          <p className={styles.subtitle}>
            {editando
              ? 'Atualize os dados deste cliente.'
              : 'Preencha os dados para cadastrar um novo cliente.'}
          </p>
        </div>
        <Link to="/clientes" className={styles.linkBack}>← Voltar</Link>
      </header>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.grid}>
          <label className={styles.field}>
            <span className={styles.label}>Nome *</span>
            <input
              type="text"
              className={styles.input}
              value={form.nome}
              onChange={handleChange('nome')}
              required
              autoFocus
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>E-mail *</span>
            <input
              type="email"
              className={styles.input}
              value={form.email}
              onChange={handleChange('email')}
              required
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Telefone *</span>
            <input
              type="tel"
              className={styles.input}
              value={form.telefone}
              onChange={handleChange('telefone')}
              placeholder="(11) 99999-9999"
              required
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Documento (CPF/CNPJ) *</span>
            <input
              type="text"
              className={styles.input}
              value={form.documento}
              onChange={handleChange('documento')}
              required
            />
          </label>

          <label className={`${styles.field} ${styles.fieldFull}`}>
            <span className={styles.label}>Endereço</span>
            <input
              type="text"
              className={styles.input}
              value={form.endereco ?? ''}
              onChange={handleChange('endereco')}
              placeholder="Opcional"
            />
          </label>

          <label className={`${styles.field} ${styles.fieldFull}`}>
            <span className={styles.label}>Observações</span>
            <textarea
              className={styles.textarea}
              value={form.observacoes ?? ''}
              onChange={handleChange('observacoes')}
              rows={3}
              placeholder="Informações adicionais sobre o cliente"
            />
          </label>
        </div>

        {erro && <div className={styles.error}>{erro}</div>}

        <div className={styles.formActions}>
          <Link to="/clientes" className={styles.cancelButton}>Cancelar</Link>
          <button type="submit" className={styles.primaryButton} disabled={enviando}>
            {enviando ? 'Salvando...' : editando ? 'Salvar alterações' : 'Cadastrar cliente'}
          </button>
        </div>
      </form>
    </div>
  );
}

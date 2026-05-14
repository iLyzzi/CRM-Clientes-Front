import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { clientesApi } from '../../api/clientesApi';
import { Cliente } from '../../types/cliente';
import styles from './Clientes.module.css';

const TAMANHO_PAGINA = 10;

export function ClientesList() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [busca, setBusca] = useState('');
  const [pagina, setPagina] = useState(1);
  const [total, setTotal] = useState(0);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const result = await clientesApi.listar(busca, pagina, TAMANHO_PAGINA);
      setClientes(result.itens);
      setTotal(result.total);
    } catch {
      setErro('Erro ao carregar clientes.');
    } finally {
      setCarregando(false);
    }
  }, [busca, pagina]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const handleBuscar = (valor: string) => {
    setBusca(valor);
    setPagina(1);
  };

  const handleRemover = async (cliente: Cliente) => {
    if (!window.confirm(`Inativar o cliente "${cliente.nome}"?`)) return;
    await clientesApi.remover(cliente.id);
    carregar();
  };

  const totalPaginas = Math.max(1, Math.ceil(total / TAMANHO_PAGINA));

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Clientes</h1>
          <p className={styles.subtitle}>{total} cliente(s) cadastrado(s)</p>
        </div>
        <Link to="/clientes/novo" className={styles.primaryButton}>+ Novo cliente</Link>
      </header>

      <div className={styles.toolbar}>
        <input
          type="search"
          value={busca}
          onChange={(e) => handleBuscar(e.target.value)}
          placeholder="Buscar por nome, e-mail ou documento..."
          className={styles.search}
        />
      </div>

      {erro && <div className={styles.error}>{erro}</div>}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Documento</th>
              <th>Status</th>
              <th aria-label="Ações" />
            </tr>
          </thead>
          <tbody>
            {carregando && (
              <tr>
                <td colSpan={6} className={styles.loading}>Carregando...</td>
              </tr>
            )}
            {!carregando && clientes.length === 0 && (
              <tr>
                <td colSpan={6} className={styles.empty}>
                  Nenhum cliente encontrado.{' '}
                  <Link to="/clientes/novo">Cadastrar o primeiro</Link>
                </td>
              </tr>
            )}
            {!carregando &&
              clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td className={styles.cellNome}>{cliente.nome}</td>
                  <td>{cliente.email}</td>
                  <td>{cliente.telefone}</td>
                  <td>{cliente.documento}</td>
                  <td>
                    <span className={cliente.ativo ? styles.badgeAtivo : styles.badgeInativo}>
                      {cliente.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    <Link to={`/clientes/${cliente.id}/editar`} className={styles.actionLink}>
                      Editar
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRemover(cliente)}
                      className={styles.actionDanger}
                    >
                      Inativar
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <button
          type="button"
          onClick={() => setPagina((p) => Math.max(1, p - 1))}
          disabled={pagina === 1}
          className={styles.pageButton}
        >
          Anterior
        </button>
        <span className={styles.pageInfo}>
          Página {pagina} de {totalPaginas}
        </span>
        <button
          type="button"
          onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
          disabled={pagina >= totalPaginas}
          className={styles.pageButton}
        >
          Próxima
        </button>
      </div>
    </div>
  );
}

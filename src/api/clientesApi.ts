import { axiosClient } from './axiosClient';
import { Cliente, ClienteFormData, PagedResult } from '../types/cliente';

export const clientesApi = {
  async listar(busca: string, pagina: number, tamanhoPagina: number): Promise<PagedResult<Cliente>> {
    const { data } = await axiosClient.get<PagedResult<Cliente>>('/api/clientes', {
      params: { busca: busca || undefined, pagina, tamanhoPagina },
    });
    return data;
  },
  async obter(id: string): Promise<Cliente> {
    const { data } = await axiosClient.get<Cliente>(`/api/clientes/${id}`);
    return data;
  },
  async criar(payload: ClienteFormData): Promise<Cliente> {
    const { data } = await axiosClient.post<Cliente>('/api/clientes', payload);
    return data;
  },
  async atualizar(id: string, payload: ClienteFormData): Promise<Cliente> {
    const { data } = await axiosClient.put<Cliente>(`/api/clientes/${id}`, payload);
    return data;
  },
  async remover(id: string): Promise<void> {
    await axiosClient.delete(`/api/clientes/${id}`);
  },
};

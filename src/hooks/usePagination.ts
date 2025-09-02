/**
 * Hook para busca paginada de registros
 *
 * Dependências:
 * - redux toolkit -> assume estar em um projeto que usa o redux toolkit
 * - useAppDispatch -> dispatch do redux toolkit do projeto que está utilizando o hook
 * - @tanstack/react-query -> utiliza o react-query para guardar os valores e fazer todo o processo de paginação
 *
 * Funcionalidade:
 * O hook recebe um objeto com:
 * initialData -> dados iniciais opcionais que é um array de qualquer tipo de objeto para paginação.
 * fetchData -> função opcional para busca assíncrona de dados
 * limit -> número máximo de registros por página, padrão é 10
 * key -> chave de identificação daqueles registros, necessário para o react query
 *
 * O hook vai devolver uma série de objetos e funções para gerenciar a paginação dos dados que ele receber. Funciona tanto
 * com dados síncronos pré prontos quanto com busca de dados assíncronos em api
 */

import { useEffect, useState } from "react";
import { type AsyncThunk } from "@reduxjs/toolkit";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAppDispatch } from "@/stores";

type PaginationProps = {
  /**
   * Função para busca de dados em api
   * Essa função deve ser um async thunk do redux toolkit
   */
  fetchData?: AsyncThunk<PaginationFetchResponse, PaginationFetchProps, any>;
  /**
   * Limite de registros por página
   * Padrão é 10
   */
  limit?: number;
  /**
   * Dados iniciais
   * É opicional enviar esse parâmetro. Caso presente, o hook vai fazer uma paginação síncrona dos
   * dados do array passado
   */
  initialData?: any[];
  /**
   * Chave que identifica a paginação. Obrigatório para o react query
   */
  key: string;
};

/**
 * Hook para gerenciar paginação de dados e busca de dados assíncronos paginados
 */
export const usePagination = (props: PaginationProps) => {
  const { fetchData, key, limit = 10, initialData } = props;

  const dispatch = useAppDispatch();

  const [data, setData] = useState<any[]>([]);
  const [pageData, setPageData] = useState<any[]>([]);
  const [page, setInternalPage] = useState(1);
  const [total, setTotal] = useState<undefined | number>(undefined);
  const [filters, setFilters] = useState<undefined | { [key: string]: any }>(undefined);
  const queryKey = [key, page, limit, filters];

  const [isLoading, setIsLoading] = useState(true);
  const [loadedPages, setLoadedPages] = useState<Set<string>>(new Set());
  const [waitingData, setWaitingData] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const getPageKey = (page: number, filters: any) => JSON.stringify({ page, filters });

  const {
    data: queryReturn,
    isError,
    error,
  } = useQuery({
    queryKey: queryKey,
    queryFn: async () => {
      setWaitingData(true);

      if (!fetchData) {
        setIsLoading(false);
        setWaitingData(false);
        setTotal(0);
        return { data: [], total: 0 };
      }

      const query = await dispatch(fetchData({ page, limit, filters })).unwrap();
      setTotal(query.total);

      return { data: query.data, total: query.total };
    },
    enabled: !!fetchData,
    initialData: { data: [], total: -1 },
    placeholderData: keepPreviousData,
  });

  // Effect principal para gerenciar loading e atualizações de página
  useEffect(() => {
    const pageKey = getPageKey(page, filters);

    // Se não fetchData (dados locais)
    if (!fetchData) {
      if (initialData || data.length > 0) {
        const arr = initialData && initialData.length ? initialData : data;
        const start = (page - 1) * limit;
        const newPageData = arr.slice(start, start + limit);

        // Para dados locais, atualiza imediatamente
        setPageData(newPageData);
        setTotal(arr.length);
        setLoadedPages((prev) => {
          const newSet = new Set(prev);
          newSet.add(pageKey);
          return newSet;
        });

        // Só mostra loading se ainda não inicializou
        if (!hasInitialized) {
          setHasInitialized(true);
        }
        setIsLoading(false);
      }
      return;
    }

    // Para dados remotos - verifica se precisa fazer loading
    if (!loadedPages.has(pageKey)) {
      setIsLoading(true);
    }
  }, [page, filters, initialData, fetchData, limit]);

  // Effect para processar dados assíncronos quando chegam
  useEffect(() => {
    if (!fetchData || !queryReturn || queryReturn.data === undefined) return;

    const pageKey = getPageKey(page, filters);

    // Só atualiza pageData se não for o primeiro load OU se for o primeiro load e tiver dados
    if (
      (!isFirstLoad && queryReturn.total !== -1) ||
      (isFirstLoad && queryReturn.data.length > 0)
    ) {
      setPageData(queryReturn.data);
      setIsLoading(false);
    }

    setLoadedPages((prev) => {
      const newSet = new Set(prev);
      newSet.add(pageKey);
      return newSet;
    });

    // Desliga loading quando dados chegam e são processados
    if (waitingData) {
      setWaitingData(false);
      setHasInitialized(true);

      // Só será verdade quando vir algo da api
      if (queryReturn.total !== -1) {
        setIsLoading(false);
      }

      if (isFirstLoad) {
        setIsFirstLoad(false);
      }
    }
  }, [fetchData, queryReturn]);

  // Erro desativa loading
  useEffect(() => {
    if (isError) setIsLoading(false);
  }, [isError]);

  const nextPage = async () => {
    const next = page + 1;
    setInternalPage(next);
  };

  const previousPage = async () => {
    const prev = page - 1;
    setInternalPage(prev);
  };

  const setPage = async (newPage: number) => {
    setInternalPage(newPage);
  };

  // Inicializa dados locais se fornecidos
  useEffect(() => {
    if (initialData && initialData.length > 0) {
      setData(initialData);
    }
  }, [initialData]);

  // Mudança de filtros deve resetar loadedPages e acionar loading
  const updateFilters = async (newFilters: { [key: string]: any }) => {
    setIsLoading(true);
    setFilters(newFilters);
    setInternalPage(1);
    setLoadedPages(new Set());
    setHasInitialized(false);
    setIsFirstLoad(true);
  };

  const totalPages = Math.ceil((total ?? 0) / limit);

  const queryClient = useQueryClient();

  const updatePaginatedData = (newData: any) => {
    if (fetchData) {
      queryClient.setQueryData(queryKey, {
        ...queryReturn,
        data: [newData, ...queryReturn.data],
      });

      return;
    }

    setData([newData, ...data]);
  };

  const updateItem = (newData: any, finder: (data: any) => boolean) => {
    if (fetchData) {
      const registerIndex = pageData.findIndex((data) => finder(data));
      if (registerIndex === -1) return;
      const newPageData = [...pageData];
      newPageData[registerIndex] = newData;

      queryClient.setQueryData(queryKey, {
        ...queryReturn,
        data: newPageData,
      });

      return;
    }

    const registerIndex = data.findIndex((data) => finder(data));
    if (registerIndex === -1) return;
    const newFullData = [...data];
    newFullData[registerIndex] = newData;

    setData(newFullData);
  };

  const deleteItems = (finder: (data: any) => boolean) => {
    if (fetchData) {
      const newPageData = pageData.filter((data) => !finder(data));

      queryClient.setQueryData(queryKey, {
        ...queryReturn,
        data: newPageData,
      });

      return;
    }

    const newFullData = data.filter((data) => !finder(data));
    setData(newFullData);
  };

  return {
    nextPage,
    previousPage,
    pageData,
    isLoading,
    page,
    total: total && total > 0 ? total : 0,
    updateFilters,
    isError,
    error,
    setPage,
    totalPages,
    updatePaginatedData,
    updateItem,
    deleteItems,
    filters,
  } as PaginationReturn;
};

type PaginationReturn = {
  /**
   * Passar para a próxima página
   * Dispara busca na api se for assíncrono
   */
  nextPage: () => Promise<void>;
  /**
   * Passar para a página anterior
   * Dispara busca na api se for assíncrono
   */
  previousPage: () => Promise<void>;
  /**
   * Conteúdo da página atual
   */
  pageData: any[];
  /**
   * Indica se a paginação está carregando dados
   */
  isLoading: boolean;
  /**
   * Número da página atual
   */
  page: number;
  /**
   * Total de registros na busca
   */
  total: number;
  /**
   * Atualiza os filtros
   * Dispara busca na api se for assíncrono
   */
  updateFilters: (filters: { [key: string]: any }) => Promise<void>;
  /**
   * Filtros atuais aplicados
   */
  filters: { [key: string]: any };
  /**
   * Indica se houve erro na busca
   */
  isError: boolean;
  /**
   * Objeto de erro da busca
   */
  error: any;
  /**
   * Alterar a página atual para o número passado
   * Dispara busca na api se for assíncrono
   */
  setPage: (page: number) => Promise<void>;
  /**
   * Total de páginas na busca
   */
  totalPages: number;
  /**
   * Adiciona um registro na página atual
   * Adição apenas local sem chamada de api
   */
  updatePaginatedData: (newData: any) => Promise<void>;
  /**
   * Atualiza um item da página atual
   * Utilizado para caso de edição de um item da paginação
   * Atualização apenas local sem chamada de api
   */
  updateItem: (newData: any, finder: (data: any) => boolean) => Promise<void>;
  /**
   * Deletar um item da página atual
   * Deletação apenas local sem chamada de api
   */
  deleteItems: (finder: (data: any) => boolean) => Promise<void>;
};

/**
 * Props passados para a função de buscar os dados paginados
 */
export type PaginationFetchProps = {
  /**
   * Página atual
   */
  page: number;
  /**
   * Limite de registros por página
   */
  limit: number;
  /**
   * Objeto com filtros para envio para a api
   * Qualquer filtro enviado pela função updateFilters será passado aqui
   */
  filters?: { [key: string]: any };
};

/**
 * Formato da resposta da função de buscar os dados paginados
 */
export type PaginationFetchResponse = {
  /**
   * Array de dados quaisquer
   */
  data: any[];
  /**
   * Total de registros da busca
   */
  total: number;
  /**
   * Contagem adicional opcional
   */
  unread_count?: number;
};

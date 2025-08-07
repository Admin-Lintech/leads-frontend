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
	 *
	 * Qualquer filtro enviado pela função updateFilters será passado aqui
	 */
	filters?: { [key: string]: any };
};

/**
 * Formato da resposta da função de buscar os dados paginados
 */
export type PaginationFetchResponse<T = any> = {
	/**
	 * Array de dados quaisquer
	 */
	data: T[];
	/**
	 * Total de registros da busca
	 */
	total: number;
};

type PaginationProps<T = any> = {
	/**
	 * Função para busca de dados em api
	 *
	 * Essa função deve ser um async thunk do redux toolkit
	 */
	fetchData?: AsyncThunk<PaginationFetchResponse<T>, PaginationFetchProps, any>;
	/**
	 * Limite de registros por página
	 *
	 * Padrão é 10
	 */
	limit?: number;
	/**
	 * Dados iniciais
	 *
	 * É opicional enviar esse parâmetro. Caso presente, o hook vai fazer uma paginação síncrona dos
	 * dados do array passado
	 */
	initialData?: T[];
	/**
	 * Chave que identifica a paginação. Obrigatório para o react query
	 */
	key: string;
};

/**
 * Hook para gerenciar paginação de dados e busca de dados assíncronos paginados
 */
export const usePagination = <T = any>(props: PaginationProps<T>) => {
	const { fetchData, key, limit = 10, initialData } = props;

	const [data, setData] = useState<T[]>([]);
	const [pageData, setPageData] = useState<T[]>([]);
	const [page, setInternalPage] = useState(1);
	const [total, setTotal] = useState(0);
	const [filters, setFilters] = useState<null | { [key: string]: any }>(null);
	const queryKey = [key, page, limit, filters];
	const {
		isLoading,
		data: queryReturn,
		isError,
		error,
	} = useQuery({
		queryKey: queryKey,
		queryFn: async () => {
			if (!fetchData) return { data: [], total: 0 };
			const query = await dispatch(fetchData({ page, limit, filters })).unwrap();

			return { data: query.data, total: query.total };
		},
		enabled: !!fetchData,
		initialData: { data: [], total: 0 },
		placeholderData: keepPreviousData,
	});

	const dispatch = useAppDispatch();

	useEffect(() => {
		if (fetchData) {
			setPageData(queryReturn.data);
			setTotal(queryReturn.total);
		}
	}, [queryReturn]);

	useEffect(() => {
		if (initialData && initialData.length) {
			setPageData(initialData.slice(0, limit));
			setData(initialData);
			setTotal(initialData.length);
		}
	}, [initialData]);

	const processPagination = () => {
		if (fetchData) return;

		if (initialData && initialData.length) {
			setPageData(data.slice((page - 1) * limit, page * limit));
		}
	};

	const nextPage = async () => {
		setInternalPage(page + 1);
		processPagination();
	};

	const previousPage = async () => {
		setInternalPage(page - 1);
		processPagination();
	};

	const setPage = async (page: number) => {
		setInternalPage(page);
		processPagination();
	};

	useEffect(() => {
		if (fetchData) {
			return;
		}

		if (initialData) {
			setTotal(initialData.length);
			setPageData(initialData.slice(0, limit));
			setData(initialData);
		}
	}, []);

	const updateFilters = async (filters: { [key: string]: any }) => {
		setFilters(filters);
		setInternalPage(1);
	};

	useEffect(() => {
		if (filters) processPagination();
	}, [filters]);

	const totalPages = Math.ceil((total ?? 0) / limit);

	const queryClient = useQueryClient();

	const updatePaginatedData = (newData: T) => {
		if (fetchData) {
			queryClient.setQueryData<PaginationFetchResponse<T>>(queryKey, (oldData) => {
				const data = oldData ?? { data: [], total: 0 };
				return {
					...data,
					data: [newData, ...data.data],
				};
			});

			return;
		}

		setData([newData, ...data]);
	};

	const updateItem = (newData: T, finder: (data: T) => boolean) => {
		if (fetchData) {
			const registerIndex = pageData.findIndex((data) => finder(data));
			if (registerIndex === -1) return;
			const newPageData = [...pageData];
			newPageData[registerIndex] = newData;

			queryClient.setQueryData<PaginationFetchResponse<T>>(queryKey, (oldData) => {
				const data = oldData ?? { data: [], total: 0 };
				return {
					...data,
					data: newPageData,
				};
			});

			return;
		}

		const registerIndex = data.findIndex((data) => finder(data));
		if (registerIndex === -1) return;
		const newFullData = [...data];
		newFullData[registerIndex] = newData;

		setData(newFullData);
	};

	const deleteItems = (finder: (data: T) => boolean) => {
		if (fetchData) {
			const newPageData = pageData.filter((data) => !finder(data));

			queryClient.setQueryData<PaginationFetchResponse<T>>(queryKey, (oldData) => {
				const data = oldData ?? { data: [], total: 0 };
				return {
					...data,
					data: newPageData,
				};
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
		total,
		updateFilters,
		isError,
		error,
		setPage,
		totalPages,
		updatePaginatedData,
		updateItem,
		deleteItems,
	} as PaginationReturn<T>;
};

type PaginationReturn<T = any> = {
	/**
	 * Passar para a próxima página
	 *
	 * Dispara busca na api se for assíncrono
	 */
	nextPage: () => Promise<void>;
	/**
	 * Passar para a página anterior
	 *
	 * Dispara busca na api se for assíncrono
	 */
	previousPage: () => Promise<void>;
	/**
	 * Conteúdo da página atual
	 */
	pageData: T[];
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
	 *
	 * Dispara busca na api se for assíncrono
	 */
	updateFilters: (filters: { [key: string]: any }) => Promise<void>;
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
	 *
	 * Dispara busca na api se for assíncrono
	 */
	setPage: (page: number) => Promise<void>;
	/**
	 * Total de páginas na busca
	 */
	totalPages: number;
	/**
	 * Adiciona um registro na página atual
	 *
	 * Adição apenas local sem chamada de api
	 */
	updatePaginatedData: (newData: T) => void;
	/**
	 * Atualiza um item da página atual
	 *
	 * Utilizado para caso de edição de um item da paginação
	 *
	 * Atualização apenas local sem chamada de api
	 */
	updateItem: (newData: T, finder: (data: T) => boolean) => void;
	/**
	 * Deletar um item da página atual
	 *
	 * Deletação apenas local sem chamada de api
	 */
	deleteItems: (finder: (data: T) => boolean) => void;
};
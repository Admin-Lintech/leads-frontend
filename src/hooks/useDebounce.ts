/**
 * Hook para criar um debounce em funções
 * @param callback - Função que será executada após o delay
 * @param delay - Tempo em millisegundos para aguardar antes de executar a função
 * @returns Função com debounce aplicado
 */
import { useCallback, useRef, useState, useEffect } from 'react'

export const useDebounce = <T extends (...args: any[]) => void>(
  callback: T,
  delay: number
) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args)
      }, delay)
    },
    [callback, delay]
  )

  return debouncedCallback
}

/**
 * Hook para debouncing de valores (ideal para inputs)
 * @param value - Valor a ser debounced
 * @param delay - Tempo em millisegundos para aguardar
 * @returns Valor debounced
 */
export function useDebounceValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

//? Exemplo de uso:
//? const handleSearch = useDebounce((searchTerm: string) => {
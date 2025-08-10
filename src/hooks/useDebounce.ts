/**
 * Hook para criar um debounce em funções
 * @param callback - Função que será executada após o delay
 * @param delay - Tempo em millisegundos para aguardar antes de executar a função
 * @returns Função com debounce aplicado
 */
import { useCallback, useRef } from 'react'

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

//? Exemplo de uso:
//? const handleSearch = useDebounce((searchTerm: string) => {
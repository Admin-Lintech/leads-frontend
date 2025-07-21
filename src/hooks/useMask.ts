import { useCallback, useState } from "react";

/**
 * Padrões de máscara de entrada para campos de formulário.
 */
const MASK_CHARS = {
  "#": /\d/, // Dígito (0-9)
  "9": /\d/, // Dígito (0-9) - compatibilidade
  A: /[A-Za-z]/, // Letra (A-Z, a-z)
  S: /[A-Za-z0-9]/, // Alfanumérico
  "*": /./, // Qualquer caractere
} as const;

/**
 * Configuração de máscara para campos de formulário.
 */
interface MaskConfig {
  /**
   * Máscara a ser aplicada ao campo de entrada
   * Pode conter caracteres especiais como `#`, `9`, `A`, `S`
   */
  pattern: string;
  /**
   * Tipo de máscara a ser aplicada
   */
  placeholder?: string;
  /**
   * Se deve manter a máscara no valor final
   * Se `true`, o valor retornado incluirá a máscara aplicada
   */
  keepMask?: boolean;
}

/**
 * Hook para gerenciar máscaras de entrada em campos de formulário.
 * Permite aplicar máscaras, extrair valores originais e verificar se o campo está completo.
 */
export const useMask = (config: MaskConfig) => {
  const [maskedValue, setMaskedValue] = useState("");
  const [originalValue, setOriginalValue] = useState("");

  // Função para aplicar a máscara baseada no padrão
  const applyMask = useCallback((value: string, pattern: string): string => {
    if (!pattern) return value;

    let maskedValue = "";
    let valueIndex = 0;

    for (
      let patternIndex = 0;
      patternIndex < pattern.length && valueIndex < value.length;
      patternIndex++
    ) {
      const patternChar = pattern[patternIndex];
      const valueChar = value[valueIndex];

      // Se é um caractere de máscara (definido em MASK_CHARS)
      if (patternChar in MASK_CHARS) {
        const regex = MASK_CHARS[patternChar as keyof typeof MASK_CHARS];

        // Verifica se o caractere atual corresponde ao padrão
        if (regex.test(valueChar)) {
          maskedValue += valueChar;
          valueIndex++;
        } else {
          // Se não corresponde, pula este caractere do valor
          valueIndex++;
          patternIndex--; // Tenta novamente com o mesmo caractere do padrão
        }
      } else {
        // É um caractere literal (ponto, traço, parênteses, etc.)
        maskedValue += patternChar;

        // Se o próximo caractere do valor já é o literal, pula ele
        if (valueChar === patternChar) {
          valueIndex++;
        }
      }
    }

    return maskedValue;
  }, []);

  // Extrai apenas os caracteres válidos do valor
  const extractValue = useCallback((value: string, pattern: string): string => {
    let extractedValue = "";

    for (let i = 0; i < value.length; i++) {
      const char = value[i];

      // Verifica se é um caractere válido (não é literal da máscara)
      let isValidChar = false;
      for (const maskChar in MASK_CHARS) {
        if (MASK_CHARS[maskChar as keyof typeof MASK_CHARS].test(char)) {
          isValidChar = true;
          break;
        }
      }

      if (isValidChar) {
        extractedValue += char;
      }
    }

    return extractedValue;
  }, []);

  // Handler para mudança de valor
  const handleChange = useCallback(
    (inputValue: string) => {
      // Extrai apenas caracteres válidos
      const cleanValue = extractValue(inputValue, config.pattern);
      setOriginalValue(cleanValue);

      // Aplica máscara
      const masked = applyMask(cleanValue, config.pattern);
      setMaskedValue(masked);

      return {
        masked,
        original: cleanValue,
        complete: masked.length === config.pattern.length,
      };
    },
    [applyMask, extractValue, config.pattern]
  );

  // Reset values
  const reset = useCallback(() => {
    setMaskedValue("");
    setOriginalValue("");
  }, []);

  // Set values externally
  const setValue = useCallback(
    (value: string) => {
      const result = handleChange(value);
      return result;
    },
    [handleChange]
  );

  // Gera placeholder baseado no padrão
  const generatePlaceholder = useCallback((pattern: string): string => {
    return pattern
      .replace(/#/g, "_")
      .replace(/9/g, "_")
      .replace(/A/g, "_")
      .replace(/S/g, "_")
      .replace(/\*/g, "_");
  }, []);

  return {
    maskedValue,
    originalValue,
    handleChange,
    reset,
    setValue,
    placeholder: config.placeholder || generatePlaceholder(config.pattern),
    isComplete: maskedValue.length === config.pattern.length,
  };
};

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
}

/**
 * Hook para gerenciar máscaras de entrada em campos de formulário.
 * Permite aplicar máscaras, extrair valores originais e verificar se o campo está completo.
 */
export const useMask = (config: MaskConfig) => {
  const [maskedValue, setMaskedValue] = useState("");
  const [originalValue, setOriginalValue] = useState("");

  // Calcula o número máximo de caracteres que a máscara permite
  const getMaxInputLength = useCallback(
    (pattern: string): number => {
      let count = 0;
      for (let i = 0; i < pattern.length; i++) {
        const char = pattern[i];
        if (char in MASK_CHARS) {
          count++;
        }
      }
      return count;
    },
    [config.pattern]
  );

  const maxInputLength = getMaxInputLength(config.pattern);

  // Função para aplicar a máscara baseada no padrão
  const applyMask = useCallback(
    (value: string, pattern: string): string => {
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
    },
    [config.pattern]
  );

  // Extrai apenas os caracteres válidos do valor
  const extractValue = useCallback(
    (value: string, pattern: string): string => {
      let extractedValue = "";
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
            extractedValue += valueChar;
            valueIndex++;
          } else {
            // Se não corresponde, pula este caractere do valor
            valueIndex++;
            patternIndex--; // Tenta novamente com o mesmo caractere do padrão
          }
        } else {
          // É um caractere literal (espaço, traço, parênteses, etc.)
          // Se o próximo caractere do valor é o literal, pula ele
          if (valueChar === patternChar) {
            valueIndex++;
          }
          // Não adiciona literais ao valor extraído
        }
      }

      return extractedValue;
    },
    [config.pattern]
  );

  // Handler para mudança de valor
  const handleChange = useCallback(
    (inputValue: string) => {
      // Extrai apenas caracteres válidos
      const cleanValue = extractValue(inputValue, config.pattern);

      // Aplica validação ANTES de aplicar a máscara
      // Limita ao número máximo de caracteres que a máscara permite
      const limitedValue = cleanValue.slice(0, maxInputLength);

      // Aplica máscara no valor já limitado
      const masked = applyMask(limitedValue, config.pattern);

      setOriginalValue(limitedValue);
      setMaskedValue(masked);

      return {
        masked,
        original: limitedValue,
        complete: masked.length === config.pattern.length,
      };
    },
    [applyMask, extractValue, config.pattern, maxInputLength]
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

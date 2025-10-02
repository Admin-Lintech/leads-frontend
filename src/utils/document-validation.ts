/**
 * Remove caracteres não numéricos de uma string
 */
export function removeNonNumeric(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * Valida se um CPF é válido usando o algoritmo de validação
 */
export function isValidCPF(cpf: string): boolean {
  const cleanCPF = removeNonNumeric(cpf);
  
  // Verifica se tem 11 dígitos
  if (cleanCPF.length !== 11) {
    return false;
  }
  
  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1+$/.test(cleanCPF)) {
    return false;
  }
  
  // Calcula o primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) {
    remainder = 0;
  }
  if (remainder !== parseInt(cleanCPF.charAt(9))) {
    return false;
  }
  
  // Calcula o segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) {
    remainder = 0;
  }
  
  return remainder === parseInt(cleanCPF.charAt(10));
}

/**
 * Valida se um CNPJ é válido usando o algoritmo de validação
 */
export function isValidCNPJ(cnpj: string): boolean {
  const cleanCNPJ = removeNonNumeric(cnpj);
  
  // Verifica se tem 14 dígitos
  if (cleanCNPJ.length !== 14) {
    return false;
  }
  
  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1+$/.test(cleanCNPJ)) {
    return false;
  }
  
  // Calcula o primeiro dígito verificador
  let sum = 0;
  const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  for (let i = 0; i < 12; i++) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weights1[i];
  }
  let remainder = sum % 11;
  const digit1 = remainder < 2 ? 0 : 11 - remainder;
  
  if (digit1 !== parseInt(cleanCNPJ.charAt(12))) {
    return false;
  }
  
  // Calcula o segundo dígito verificador
  sum = 0;
  const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  for (let i = 0; i < 13; i++) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weights2[i];
  }
  remainder = sum % 11;
  const digit2 = remainder < 2 ? 0 : 11 - remainder;
  
  return digit2 === parseInt(cleanCNPJ.charAt(13));
}

/**
 * Valida um documento baseado no tipo (CPF ou CNPJ)
 */
export function validateDocument(document: string, type: 'fisica' | 'juridica'): boolean {
  if (type === 'fisica') {
    return isValidCPF(document);
  } else {
    return isValidCNPJ(document);
  }
}

// um tanto desnecessario se usar react-mask
/**
 * Formata um CPF com pontos e traço
 */
export function formatCPF(value: string): string {
  const cleanValue = removeNonNumeric(value);
  const match = cleanValue.match(/^(\d{0,3})(\d{0,3})(\d{0,3})(\d{0,2})$/);
  if (!match) return value;
  
  return [match[1], match[2], match[3], match[4]]
    .filter(Boolean)
    .join('.')
    .replace(/\.(?=\d{2}$)/, '-');
}

/**
 * Formata um CNPJ com pontos, barra e traço
 */
export function formatCNPJ(value: string): string {
  const cleanValue = removeNonNumeric(value);
  const match = cleanValue.match(/^(\d{0,2})(\d{0,3})(\d{0,3})(\d{0,4})(\d{0,2})$/);
  if (!match) return value;
  
  return [match[1], match[2], match[3], match[4], match[5]]
    .filter(Boolean)
    .join('.')
    .replace(/\.(\d{4})\./, '/$1-');
}

/**
 * Formata um número de telefone conforme o usuário digita
 * Formato: (XX) X XXXX-XXXX para celular ou (XX) XXXX-XXXX para fixo
 */
export function formatPhoneInput(value: string): string {
  const cleanValue = removeNonNumeric(value);
  if (cleanValue.length <= 2) return cleanValue;
  if (cleanValue.length <= 3) return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2)}`;
  if (cleanValue.length <= 7)
    return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(3)}`;
  return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(
    3,
    7
  )}-${cleanValue.slice(7, 11)}`;
}

/**
 * Formata um número de telefone para exibição
 * Formato: (XX) XXXXX-XXXX para celular ou (XX) XXXX-XXXX para fixo
 */
export function formatPhoneDisplay(phone: string | null | undefined): string {
  if (!phone) return "Não informado";
  const clean = removeNonNumeric(phone);
  if (clean.length === 11) {
    // Celular: (00) 90000-0000
    return clean.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  } else if (clean.length === 10) {
    // Telefone fixo: (00) 0000-0000
    return clean.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  }
  return phone;
}

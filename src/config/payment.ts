// Configurações de polling de pagamento
export const PAYMENT_POLLING_CONFIG = {
  // Intervalo entre verificações em milissegundos
  intervalMs: parseInt(import.meta.env.VITE_PAYMENT_POLLING_INTERVAL || '4000'),
  
  // Número máximo de tentativas (padrão: 15 minutos)
  maxAttempts: parseInt(import.meta.env.VITE_PAYMENT_POLLING_MAX_ATTEMPTS || '225'),
  
  // Timeout para expiração do QR code em segundos
  qrCodeExpirationSeconds: parseInt(import.meta.env.VITE_QR_CODE_EXPIRATION || '600'), // 10 minutos
} as const;

// Validação dos valores
if (PAYMENT_POLLING_CONFIG.intervalMs < 4000) {
  console.warn('Intervalo de polling muito baixo, usando 4 segundos como padrão');
}

if (PAYMENT_POLLING_CONFIG.maxAttempts < 10) {
  console.warn('Máximo de tentativas muito baixo, usando 225 como padrão');
}

export const PAYMENT_POLLING_CONFIG = {
  intervalMs: parseInt(import.meta.env.VITE_PAYMENT_POLLING_INTERVAL || '4000'),
  
  maxAttempts: parseInt(import.meta.env.VITE_PAYMENT_POLLING_MAX_ATTEMPTS || '225'),
  
  qrCodeExpirationSeconds: parseInt(import.meta.env.VITE_QR_CODE_EXPIRATION || '600'), // 10 minutos
} as const;

if (PAYMENT_POLLING_CONFIG.intervalMs < 4000) {
  console.warn('Intervalo de polling muito baixo, usando 4 segundos como padrão');
}

if (PAYMENT_POLLING_CONFIG.maxAttempts < 10) {
  console.warn('Máximo de tentativas muito baixo, usando 225 como padrão');
}

# Etapa 1: build da aplicação
FROM node:20 as build

WORKDIR /app

# Copiar package files primeiro para melhor cache
COPY package*.json ./

# Limpar cache e instalar dependências
RUN rm -rf node_modules package-lock.json && \
    npm cache clean --force && \
    npm install

# Copiar o resto do código
COPY . .

# Copiar .env.prod como .env
COPY .env.prod .env

# Build da aplicação
RUN npm run build

# Etapa 2: servidor Nginx
FROM nginx:stable-alpine

# Remove config padrão
RUN rm /etc/nginx/conf.d/default.conf

# Copia a nossa configuração personalizada
COPY ./docker/nginx-cloudrun.conf /etc/nginx/conf.d

# Copia os arquivos estáticos da build Vue
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]

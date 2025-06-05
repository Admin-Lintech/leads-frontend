#!/bin/bash
set -e

PROJECT_ID="lintechdigitaldev"
REGION="southamerica-east1"
REPOSITORY="leads-frontend-repo"
SERVICE_NAME="leads-frontend"
IMAGE_NAME="leads-frontend"
IMAGE_TAG="latest"
IMAGE_URI="$REGION-docker.pkg.dev/$PROJECT_ID/$REPOSITORY/$IMAGE_NAME:$IMAGE_TAG"
CONTEXT_DIR="."

# Autenticação: garanta que gcloud já está autenticado antes de rodar ou use na pipeline
gcloud config set project $PROJECT_ID

echo "🔧 Buildando a imagem Docker..."
gcloud builds submit --tag $IMAGE_URI --project=$PROJECT_ID --region=$REGION

echo "🚀 Fazendo deploy no Cloud Run..."
gcloud run deploy "$SERVICE_NAME" \
  --image="$IMAGE_URI" \
  --region="$REGION" \
  --platform=managed \
  --port=8080 \
  --allow-unauthenticated \
  --min-instances=0 \
  --max-instances=5 \
  --memory=4Gi \
  --cpu=2 \
  --concurrency=100

echo "✅ Deploy concluído com sucesso!"
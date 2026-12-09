# GlowUp – Skincare Companion

A simple responsive skincare routine web app built with HTML, CSS and vanilla JavaScript.

## Features
- Morning and evening routine checklist
- Skin type selection
- Progress indicator
- Saves choices in browser LocalStorage
- Responsive layout
- Static site served with Nginx in Docker

## Run locally
Open `index.html` in your browser.

## Build and run with Docker
Replace `YOUR_DOCKERHUB_USERNAME` with your Docker Hub username.

```bash
docker build -t YOUR_DOCKERHUB_USERNAME/glowup-skincare:1.0 .
docker run --name glowup-container -d -p 8080:80 YOUR_DOCKERHUB_USERNAME/glowup-skincare:1.0
```
Open http://localhost:8080

## Push to Docker Hub
```bash
docker login
docker push YOUR_DOCKERHUB_USERNAME/glowup-skincare:1.0
```

## Kubernetes
1. Replace `YOUR_DOCKERHUB_USERNAME` in `deployment.yaml`.
2. Apply the Deployment and Service:

```bash
kubectl apply -f deployment.yaml
kubectl get deployments
kubectl get pods
kubectl get services
```

The Deployment requests 3 replicas.

## Note
The app provides general routine organization only; it does not diagnose skin conditions or recommend specific treatments.

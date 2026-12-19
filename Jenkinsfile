pipeline {
    agent any

    environment {
        IMAGE_NAME = 'react-cart-app-vite'
        CONTAINER_NAME = 'react-cart-app-vite-container'
        HOST_PORT = '80'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${IMAGE_NAME}:latest ."
            }
        }

        stage('Deploy Container') {
            steps {
                sh """
                    docker stop ${CONTAINER_NAME} || true
                    docker rm ${CONTAINER_NAME} || true
                    docker run -d --name ${CONTAINER_NAME} --restart unless-stopped -p ${HOST_PORT}:80 ${IMAGE_NAME}:latest
                    docker image prune -f
                """
            }
        }
    }
}

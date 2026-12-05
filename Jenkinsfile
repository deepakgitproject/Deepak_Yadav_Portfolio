pipeline {
    agent any

    environment {
        DEPLOY_DIR = '/var/www/portfolio'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
                checkout scm
            }
        }

        stage('Install & Build') {
            steps {
                echo 'Installing dependencies and building Vite app...'
                sh '''
                    npm install
                    npm run build
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying to Nginx web root...'
                sh '''
                    rm -rf ${DEPLOY_DIR}/*
                    cp -r dist/* ${DEPLOY_DIR}/
                '''
            }
        }

        stage('Health Check') {
            steps {
                echo 'Checking live site...'
                sh '''
                    curl -f http://localhost/health || curl -f http://localhost/ || (echo "Health check failed" && exit 1)
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment completed successfully!'
        }
        failure {
            echo 'Deployment failed!'
        }
        always {
            cleanWs()
        }
    }
}
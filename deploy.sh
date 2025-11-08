#!/bin/bash

# ePrijava.hr Production Deployment Script
# This script automates the deployment process for production environment

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="eprijava-hr"
BACKUP_DIR="./backups"
LOG_FILE="./logs/deployment.log"

# Functions
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

success() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

warning() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

# Create necessary directories
create_directories() {
    log "Creating necessary directories..."
    mkdir -p logs uploads temp backups ssl
    success "Directories created successfully"
}

# Check prerequisites
check_prerequisites() {
    log "Checking prerequisites..."
    
    # Check if Docker is installed
    if ! command -v docker &> /dev/null; then
        error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    # Check if Docker Compose is installed
    if ! command -v docker-compose &> /dev/null; then
        error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    # Check if .env file exists
    if [ ! -f ".env" ]; then
        warning ".env file not found. Copying .env.example to .env"
        cp .env.example .env
        error "Please edit .env file with your actual configuration before continuing."
        exit 1
    fi
    
    success "Prerequisites check passed"
}

# Backup existing data
backup_data() {
    log "Creating backup of existing data..."
    
    if [ -d "postgres_data" ]; then
        mkdir -p "$BACKUP_DIR/$(date +%Y%m%d_%H%M%S)"
        cp -r postgres_data "$BACKUP_DIR/$(date +%Y%m%d_%H%M%S)/"
        success "Database backup created"
    fi
    
    if [ -d "uploads" ]; then
        mkdir -p "$BACKUP_DIR/$(date +%Y%m%d_%H%M%S)"
        cp -r uploads "$BACKUP_DIR/$(date +%Y%m%d_%H%M%S)/"
        success "Uploads backup created"
    fi
}

# Build and start services
deploy_services() {
    log "Building and starting services..."
    
    # Pull latest images
    docker-compose pull
    
    # Build the application
    docker-compose build --no-cache
    
    # Start services
    docker-compose up -d
    
    success "Services started successfully"
}

# Wait for services to be ready
wait_for_services() {
    log "Waiting for services to be ready..."
    
    # Wait for PostgreSQL
    while ! docker-compose exec postgres pg_isready -U eprijava &> /dev/null; do
        echo -n "."
        sleep 2
    done
    success "PostgreSQL is ready"
    
    # Wait for Redis
    while ! docker-compose exec redis redis-cli ping &> /dev/null; do
        echo -n "."
        sleep 2
    done
    success "Redis is ready"
    
    # Wait for application
    while ! curl -f http://localhost:3000/health &> /dev/null; do
        echo -n "."
        sleep 5
    done
    success "Application is ready"
}

# Run database migrations
run_migrations() {
    log "Running database migrations..."
    
    # Run migrations inside the container
    docker-compose exec app npm run migrate
    
    success "Database migrations completed"
}

# Setup SSL certificates (self-signed for development)
setup_ssl() {
    log "Setting up SSL certificates..."
    
    if [ ! -f "ssl/eprijava.crt" ]; then
        openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
            -keyout ssl/eprijava.key \
            -out ssl/eprijava.crt \
            -subj "/C=HR/ST=Croatia/L=Zagreb/O=ePrijava.hr/CN=eprijava.hr"
        success "Self-signed SSL certificates created"
    else
        success "SSL certificates already exist"
    fi
}

# Display service status
show_status() {
    log "Deployment completed. Service status:"
    docker-compose ps
    
    echo ""
    success "ePrijava.hr has been successfully deployed!"
    echo ""
    echo "Services are available at:"
    echo "  - Main Application: https://localhost"
    echo "  - API Endpoint: https://localhost/api"
    echo "  - Health Check: https://localhost/health"
    echo ""
    echo "To view logs, run: docker-compose logs -f"
    echo "To stop services, run: docker-compose down"
    echo ""
    warning "Remember to configure your SSL certificates for production use!"
}

# Health check
health_check() {
    log "Performing health check..."
    
    # Check application health
    if curl -f http://localhost:3000/health &> /dev/null; then
        success "Application health check passed"
    else
        error "Application health check failed"
        exit 1
    fi
    
    # Check database connection
    if docker-compose exec app node -e "
        const db = require('./src/config/database');
        db.raw('SELECT 1').then(() => {
            console.log('Database connection successful');
            process.exit(0);
        }).catch(err => {
            console.error('Database connection failed:', err);
            process.exit(1);
        });
    " &> /dev/null; then
        success "Database health check passed"
    else
        error "Database health check failed"
        exit 1
    fi
}

# Main deployment function
main() {
    echo ""
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║                    ePrijava.hr Deployment                    ║"
    echo "║                    Version 1.0.0 - Production               ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo ""
    
    # Initialize log file
    mkdir -p logs
    touch "$LOG_FILE"
    
    log "Starting deployment process..."
    
    # Execute deployment steps
    create_directories
    check_prerequisites
    backup_data
    setup_ssl
    deploy_services
    wait_for_services
    run_migrations
    health_check
    show_status
    
    success "Deployment completed successfully!"
    log "Deployment log saved to: $LOG_FILE"
}

# Handle script arguments
case "${1:-deploy}" in
    deploy)
        main
        ;;
    update)
        log "Updating existing deployment..."
        docker-compose pull
        docker-compose build
        docker-compose up -d
        success "Update completed"
        ;;
    backup)
        backup_data
        ;;
    logs)
        docker-compose logs -f
        ;;
    stop)
        docker-compose down
        ;;
    restart)
        docker-compose restart
        ;;
    status)
        docker-compose ps
        ;;
    *)
        echo "Usage: $0 {deploy|update|backup|logs|stop|restart|status}"
        echo "  deploy  - Full deployment (default)"
        echo "  update  - Update existing deployment"
        echo "  backup  - Backup data"
        echo "  logs    - View logs"
        echo "  stop    - Stop services"
        echo "  restart - Restart services"
        echo "  status  - Show service status"
        exit 1
        ;;
esac
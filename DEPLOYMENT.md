# ePrijava.hr Production Deployment Guide

## Overview
This guide provides comprehensive instructions for deploying the ePrijava.hr system to production. The system is designed to be deployed using Docker containers with PostgreSQL, Redis, and Nginx.

## Prerequisites

### System Requirements
- **Operating System**: Ubuntu 20.04 LTS or later (recommended)
- **Memory**: Minimum 4GB RAM (8GB recommended)
- **Storage**: Minimum 20GB free space
- **Network**: Stable internet connection for API integrations

### Software Requirements
- **Docker**: Version 20.10 or later
- **Docker Compose**: Version 2.0 or later
- **Git**: For cloning the repository
- **OpenSSL**: For SSL certificate generation

## Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/eprijava-hr.git
cd eprijava-hr
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
# Edit .env with your actual configuration values
nano .env
```

### 3. Deploy the Application
```bash
# Make the deployment script executable
chmod +x deploy.sh

# Run the deployment
./deploy.sh
```

## Detailed Deployment Steps

### Step 1: Server Preparation

#### Update System Packages
```bash
sudo apt update && sudo apt upgrade -y
```

#### Install Docker
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker
```

#### Install Docker Compose
```bash
# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### Step 2: Environment Configuration

#### Required Environment Variables
Copy `.env.example` to `.env` and configure the following:

**Database Configuration:**
- `DB_HOST`: Database host (usually `postgres` in Docker)
- `DB_NAME`: Database name
- `DB_USER`: Database username
- `DB_PASSWORD`: Strong database password

**Security Keys:**
- `JWT_SECRET`: 32+ character random string for JWT tokens
- `ENCRYPTION_KEY`: 32 character encryption key for sensitive data
- `SESSION_SECRET`: Session encryption key

**API Keys:**
- `GOOGLE_CLOUD_VISION_KEY`: Google Cloud Vision API key for OCR
- `STRIPE_SECRET_KEY`: Stripe payment processing key
- `EVISITOR_USERNAME`, `EVISITOR_PASSWORD`: eVisitor API credentials

**Admin Configuration:**
- `ADMIN_EMAIL`: Default admin email
- `ADMIN_PASSWORD`: Strong admin password

#### Generate Secure Keys
```bash
# Generate JWT secret
openssl rand -base64 32

# Generate encryption key
openssl rand -hex 16

# Generate session secret
openssl rand -base64 24
```

### Step 3: SSL Certificate Setup

#### Production SSL Certificates
For production, obtain SSL certificates from a trusted CA:

1. **Let's Encrypt (Free)**
```bash
sudo apt install certbot
sudo certbot certonly --standalone -d yourdomain.com
# Certificates will be in /etc/letsencrypt/live/yourdomain.com/
```

2. **Commercial SSL Provider**
   - Purchase SSL certificate
   - Upload certificate files to `./ssl/` directory
   - Update `nginx.conf` with your certificate paths

#### Self-Signed Certificates (Development Only)
```bash
mkdir -p ssl
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout ssl/eprijava.key \
    -out ssl/eprijava.crt \
    -subj "/C=HR/ST=Croatia/L=Zagreb/O=ePrijava.hr/CN=yourdomain.com"
```

### Step 4: Deployment Execution

#### Initial Deployment
```bash
# Run full deployment
./deploy.sh
```

#### Deployment Options
```bash
# Update existing deployment
./deploy.sh update

# Backup data
./deploy.sh backup

# View logs
./deploy.sh logs

# Stop services
./deploy.sh stop

# Restart services
./deploy.sh restart

# Check status
./deploy.sh status
```

### Step 5: Post-Deployment Configuration

#### Initial Admin Setup
1. Access the application at `https://yourdomain.com`
2. Login with admin credentials from `.env`
3. Change default admin password immediately
4. Configure system settings in admin dashboard

#### eVisitor Integration Setup
1. Navigate to Admin Dashboard → Integrations
2. Enter eVisitor API credentials
3. Test connection to eVisitor system
4. Configure property mappings

#### Stripe Payment Setup
1. Create Stripe account at https://stripe.com
2. Get API keys from Stripe Dashboard
3. Configure webhook endpoint: `https://yourdomain.com/api/webhooks/stripe`
4. Test payment processing

#### Email Configuration
1. Configure SMTP settings in admin dashboard
2. Test email sending functionality
3. Set up notification templates

## Service Architecture

### Container Services
- **app**: Main application server (Node.js/Express)
- **postgres**: PostgreSQL database
- **redis**: Redis cache and session store
- **worker**: Background job processor
- **nginx**: Reverse proxy and load balancer

### Port Mapping
- **80**: HTTP (redirects to HTTPS)
- **443**: HTTPS (main application)
- **3000**: Application direct access (development)
- **5432**: PostgreSQL (internal)
- **6379**: Redis (internal)

### Volume Mapping
- `postgres_data`: Database persistent storage
- `redis_data`: Redis persistent storage
- `uploads`: File uploads directory
- `logs`: Application logs
- `ssl`: SSL certificates

## Monitoring and Maintenance

### Health Checks
- Application: `https://yourdomain.com/health`
- Database: `docker-compose exec postgres pg_isready -U eprijava`
- Redis: `docker-compose exec redis redis-cli ping`

### Log Management
```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f app
docker-compose logs -f postgres
docker-compose logs -f redis

# Clear logs
docker-compose logs --tail 0 > /dev/null
```

### Backup Strategy
```bash
# Database backup
docker-compose exec postgres pg_dump -U eprijava eprijava_db > backup_$(date +%Y%m%d).sql

# File backup
tar -czf uploads_backup_$(date +%Y%m%d).tar.gz uploads/

# Automated backup script
./deploy.sh backup
```

### Updates and Maintenance
```bash
# Update images
docker-compose pull

# Rebuild and restart
docker-compose up -d --build

# Clean up old images
docker system prune -f

# Update application
docker-compose exec app npm update
```

## Security Considerations

### Network Security
- Configure firewall (UFW) to allow only necessary ports
- Use fail2ban for intrusion prevention
- Regularly update system packages

### Application Security
- Keep environment variables secure
- Regularly rotate API keys and secrets
- Monitor audit logs for suspicious activity
- Enable rate limiting

### Data Security
- Regular database backups
- Encrypt sensitive data at rest
- Use secure communication protocols
- Implement proper access controls

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Check what's using the port
sudo lsof -i :80
sudo lsof -i :443

# Stop conflicting services
sudo systemctl stop apache2
sudo systemctl stop nginx
```

#### Database Connection Issues
```bash
# Check database status
docker-compose exec postgres pg_isready -U eprijava

# Reset database if needed
docker-compose down
docker volume rm eprijava_postgres_data
docker-compose up -d
```

#### SSL Certificate Issues
```bash
# Check certificate validity
openssl x509 -in ssl/eprijava.crt -text -noout

# Regenerate self-signed certificate
rm ssl/eprijava.*
./deploy.sh
```

### Performance Optimization

#### Database Optimization
```bash
# Optimize PostgreSQL configuration
docker-compose exec postgres bash
echo "shared_buffers = 256MB" >> /var/lib/postgresql/data/postgresql.conf
echo "effective_cache_size = 1GB" >> /var/lib/postgresql/data/postgresql.conf
```

#### Application Optimization
- Enable Redis caching
- Configure CDN for static assets
- Optimize database queries
- Use connection pooling

## Support and Maintenance

### Regular Maintenance Tasks
1. **Daily**: Check system health and logs
2. **Weekly**: Review security logs and performance metrics
3. **Monthly**: Update dependencies and system packages
4. **Quarterly**: Review and test backup procedures

### Support Resources
- **Documentation**: Check this guide and inline code documentation
- **Logs**: Review application and system logs
- **Monitoring**: Set up monitoring alerts
- **Community**: Join developer community forums

### Emergency Procedures
1. **System Down**: Check service status and logs
2. **Database Issues**: Restore from backup if necessary
3. **Security Breach**: Immediately change all credentials
4. **Performance Issues**: Scale resources or optimize queries

## Conclusion

This deployment guide provides a complete solution for deploying ePrijava.hr in production. Follow the steps carefully and ensure all security measures are properly implemented. Regular maintenance and monitoring are essential for optimal system performance.

For additional support, consult the system documentation or contact the development team.
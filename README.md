# ePrijava.hr - Automated Guest Registration System

[![Build Status](https://github.com/your-org/eprijava-hr/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/your-org/eprijava-hr/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://docker.com/)

## Overview

ePrijava.hr is a comprehensive SaaS platform designed to automate guest registration for Croatian properties. The system integrates seamlessly with the official Croatian eVisitor system, providing property owners with a modern, efficient solution for managing guest check-ins and check-outs.

### Key Features

- **🔄 Automated Guest Registration**: Streamlined check-in/out process
- **📱 OCR Document Processing**: Automatic ID document recognition using Google Cloud Vision
- **🔗 eVisitor Integration**: Direct integration with Croatian eVisitor system
- **💳 Token-Based Billing**: Flexible pricing with Stripe payment integration
- **🏢 Multi-Tenant Architecture**: Support for multiple properties and users
- **🔒 GDPR Compliance**: Field-level encryption and data protection
- **📊 Analytics Dashboard**: Comprehensive reporting and analytics
- **📱 Mobile Responsive**: Works on all devices

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for development)
- PostgreSQL 15+
- Redis 7+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/eprijava-hr.git
   cd eprijava-hr
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Deploy with Docker**
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

4. **Access the application**
   - Main app: https://localhost
   - Admin dashboard: https://localhost/admin

## System Architecture

### Technology Stack

#### Backend
- **Framework**: Node.js with Express.js
- **Database**: PostgreSQL with Knex.js ORM
- **Cache**: Redis for session management and caching
- **Queue**: Bull for background job processing
- **Authentication**: JWT with refresh tokens
- **Security**: Field-level encryption, rate limiting, CORS

#### Frontend
- **Framework**: Vanilla JavaScript with modern ES6+
- **Styling**: Tailwind CSS
- **Animations**: Anime.js
- **Charts**: ECharts.js
- **Icons**: Feather Icons

#### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Reverse Proxy**: Nginx
- **SSL/TLS**: Let's Encrypt integration
- **Monitoring**: Health checks and logging

### Service Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Client      │────│     Nginx       │────│    Node.js      │
│   (Browser)     │    │  (Reverse Proxy)│    │   (Application) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                        │
                       ┌─────────────────┐              │
                       │   PostgreSQL    │──────────────┤
                       │   (Database)    │              │
                       └─────────────────┘              │
                                                        │
                       ┌─────────────────┐              │
                       │     Redis       │──────────────┤
                       │     (Cache)     │              │
                       └─────────────────┘              │
                                                        │
                       ┌─────────────────┐              │
                       │  Bull Worker    │──────────────┘
                       │ (Background)    │
                       └─────────────────┘
```

## Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure the following:

#### Database Configuration
```env
DB_HOST=postgres
DB_NAME=eprijava_db
DB_USER=eprijava
DB_PASSWORD=your_secure_password
```

#### Security Keys
```env
JWT_SECRET=your_32_character_jwt_secret
ENCRYPTION_KEY=your_32_character_encryption_key
```

#### API Integrations
```env
GOOGLE_CLOUD_VISION_KEY=your_google_vision_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
EVISITOR_USERNAME=your_evisitor_username
EVISITOR_PASSWORD=your_evisitor_password
```

### Database Setup

The system automatically runs migrations on startup. For manual setup:

```bash
# Run migrations
docker-compose exec app npm run migrate

# Seed database (development only)
docker-compose exec app npm run seed
```

## API Documentation

### Authentication

#### Register New User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "firstName": "John",
  "lastName": "Doe",
  "tenantName": "My Properties",
  "subdomain": "myproperties"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}
```

### Guest Management

#### Create Guest
```http
POST /api/guests
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "documentNumber": "123456789",
  "documentType": "ID_CARD",
  "nationality": "HR",
  "dateOfBirth": "1990-01-01",
  "checkInDate": "2024-01-15",
  "checkOutDate": "2024-01-22",
  "propertyId": 1
}
```

#### Check In Guest
```http
POST /api/guests/:id/checkin
Authorization: Bearer <token>
```

### eVisitor Integration

#### Sync with eVisitor
```http
POST /api/evisitor/sync
Authorization: Bearer <token>
Content-Type: application/json

{
  "guestId": 123,
  "action": "checkin"
}
```

## Pricing Plans

### Starter Plan - €29.99/month
- Up to 5 properties
- 500 tokens included
- Basic guest registration
- eVisitor integration
- Email support

### Professional Plan - €79.99/month
- Up to 20 properties
- 2,000 tokens included
- OCR document processing
- Advanced analytics
- Priority support
- API access

### Enterprise Plan - €199.99/month
- Unlimited properties
- 10,000 tokens included
- All Professional features
- Custom integrations
- Dedicated support
- SLA guarantee

## Development

### Local Development Setup

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Start development services**
   ```bash
   docker-compose -f docker-compose.dev.yml up
   ```

3. **Run tests**
   ```bash
   npm test
   npm run test:coverage
   ```

4. **Lint code**
   ```bash
   npm run lint
   npm run lint:fix
   ```

### Project Structure

```
eprijava-hr/
├── backend/                 # Backend application
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── app.js          # Application entry point
│   ├── tests/              # Test files
│   └── package.json        # Dependencies
├── frontend/               # Frontend files (HTML, CSS, JS)
├── docker-compose.yml      # Production Docker configuration
├── docker-compose.dev.yml  # Development Docker configuration
├── Dockerfile             # Production Dockerfile
├── deploy.sh              # Deployment script
├── nginx.conf             # Nginx configuration
├── .env.example           # Environment template
└── README.md              # This file
```

## Deployment

### Production Deployment

1. **Prepare server**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Docker
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   ```

2. **Deploy application**
   ```bash
   # Clone repository
   git clone https://github.com/your-org/eprijava-hr.git
   cd eprijava-hr
   
   # Configure environment
   cp .env.example .env
   # Edit .env with production values
   
   # Deploy
   chmod +x deploy.sh
   ./deploy.sh
   ```

### CI/CD Pipeline

The project includes GitHub Actions workflows for:
- Automated testing
- Security scanning
- Docker image building
- Staging deployment
- Production deployment

## Monitoring and Maintenance

### Health Checks
- Application health: `GET /health`
- Database status: Check PostgreSQL connection
- Redis status: Check Redis connection

### Logging
- Application logs: `docker-compose logs -f app`
- Database logs: `docker-compose logs -f postgres`
- System logs: `/var/log/syslog`

### Backup Strategy
```bash
# Database backup
docker-compose exec postgres pg_dump -U eprijava eprijava_db > backup.sql

# File backup
tar -czf uploads_backup.tar.gz uploads/
```

### Monitoring Tools
- Application performance monitoring
- Database query optimization
- Error tracking and alerting
- Uptime monitoring

## Security

### Implemented Security Measures
- **Authentication**: JWT with refresh tokens
- **Authorization**: Role-based access control
- **Data Encryption**: Field-level encryption for sensitive data
- **Rate Limiting**: API request throttling
- **Input Validation**: Comprehensive data validation
- **CORS**: Cross-origin resource sharing protection
- **Helmet**: Security headers

### GDPR Compliance
- Data minimization principles
- Consent management
- Right to erasure (data deletion)
- Data portability
- Audit logging
- Encryption at rest and in transit

## Troubleshooting

### Common Issues

#### Database Connection
```bash
# Check database status
docker-compose exec postgres pg_isready -U eprijava

# Reset database
docker-compose down
docker volume rm eprijava_postgres_data
docker-compose up -d
```

#### SSL Certificate Issues
```bash
# Check certificate validity
openssl x509 -in ssl/eprijava.crt -text -noout

# Regenerate certificate
rm ssl/eprijava.*
./deploy.sh
```

#### Performance Issues
- Monitor database queries
- Enable Redis caching
- Optimize Nginx configuration
- Scale horizontally with load balancing

## Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

### Code Standards
- Follow ESLint configuration
- Write comprehensive tests
- Document new features
- Follow commit message conventions

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

### Documentation
- [API Documentation](docs/api.md)
- [Deployment Guide](DEPLOYMENT.md)
- [User Manual](docs/user-manual.md)

### Community
- [GitHub Issues](https://github.com/your-org/eprijava-hr/issues)
- [Discussions](https://github.com/your-org/eprijava-hr/discussions)
- [Wiki](https://github.com/your-org/eprijava-hr/wiki)

### Commercial Support
For commercial support and custom development:
- Email: support@eprijava.hr
- Website: https://eprijava.hr

## Acknowledgments

- Croatian eVisitor system for API integration
- Google Cloud Vision for OCR capabilities
- Stripe for payment processing
- Open source community for various libraries and tools

---

**Built with ❤️ for Croatian property owners**

© 2024 ePrijava.hr. All rights reserved.#   e p r i j 1 2 3  
 
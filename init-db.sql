-- ePrijava.hr Database Initialization Script
-- This script sets up the initial database structure and admin user

-- Create extensions if they don't exist
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create database schema
CREATE SCHEMA IF NOT EXISTS public;

-- Set timezone
SET timezone = 'Europe/Zagreb';

-- Create updated_at function for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO eprijava;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO eprijava;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO eprijava;

-- Create initial admin user (password will be set from environment)
-- This will be handled by the application on first startup

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_tenant_id ON users(tenant_id);
CREATE INDEX IF NOT EXISTS idx_guests_tenant_id ON guests(tenant_id);
CREATE INDEX IF NOT EXISTS idx_guests_created_at ON guests(created_at);
CREATE INDEX IF NOT EXISTS idx_audit_logs_tenant_id ON audit_logs(tenant_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);

-- Insert initial system settings
INSERT INTO system_settings (key, value, description) VALUES
('system_name', 'ePrijava.hr', 'System display name'),
('system_version', '1.0.0', 'Current system version'),
('maintenance_mode', 'false', 'System maintenance mode'),
('require_email_verification', 'true', 'Require email verification for new users'),
('default_token_balance', '100', 'Default token balance for new tenants'),
('max_failed_login_attempts', '5', 'Maximum failed login attempts before lockout'),
('password_reset_timeout', '3600', 'Password reset token timeout in seconds'),
('session_timeout', '3600000', 'User session timeout in milliseconds'),
('backup_enabled', 'true', 'Enable automatic database backups'),
('audit_log_retention_days', '365', 'Number of days to retain audit logs'),
('guest_data_retention_days', '2555', 'Number of days to retain guest data (7 years for GDPR)'),
('max_concurrent_sessions', '5', 'Maximum concurrent sessions per user'),
('api_rate_limit_window', '900000', 'API rate limit window in milliseconds'),
('api_rate_limit_max', '100', 'Maximum API requests per window'),
('enable_stripe_webhooks', 'true', 'Enable Stripe webhook processing'),
('enable_evisitor_integration', 'true', 'Enable eVisitor API integration'),
('enable_ocr_processing', 'true', 'Enable document OCR processing'),
('enable_email_notifications', 'true', 'Enable email notifications'),
('enable_sms_notifications', 'false', 'Enable SMS notifications'),
('support_email', 'support@eprijava.hr', 'Support email address'),
('terms_url', 'https://eprijava.hr/terms', 'Terms of service URL'),
('privacy_url', 'https://eprijava.hr/privacy', 'Privacy policy URL')
ON CONFLICT (key) DO NOTHING;

-- Create initial pricing plans
INSERT INTO pricing_plans (name, description, price_monthly, price_yearly, tokens_included, features, is_active) VALUES
('Starter', 'Perfect for small properties with up to 5 units', 29.99, 299.99, 500, ARRAY['Basic guest registration', 'eVisitor integration', 'Email support', 'Mobile app'], true),
('Professional', 'Ideal for medium properties with up to 20 units', 79.99, 799.99, 2000, ARRAY['All Starter features', 'OCR document processing', 'Advanced analytics', 'Priority support', 'API access'], true),
('Enterprise', 'For large properties and hotel chains', 199.99, 1999.99, 10000, ARRAY['All Professional features', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'White-label options'], true)
ON CONFLICT (name) DO NOTHING;

-- Create system log entry for initialization
INSERT INTO system_logs (level, message, metadata, source) VALUES
('info', 'Database initialized successfully', '{"version": "1.0.0", "timestamp": "' || CURRENT_TIMESTAMP || '"}', 'database');

-- Set permissions for the application user
ALTER DATABASE eprijava_db OWNER TO eprijava;

-- Grant all necessary permissions
GRANT CONNECT ON DATABASE eprijava_db TO eprijava;
GRANT USAGE ON SCHEMA public TO eprijava;
GRANT CREATE ON SCHEMA public TO eprijava;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO eprijava;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO eprijava;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO eprijava;
GRANT ALL PRIVILEGES ON ALL PROCEDURES IN SCHEMA public TO eprijava;

-- Ensure future objects are accessible
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO eprijava;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO eprijava;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO eprijava;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON PROCEDURES TO eprijava;
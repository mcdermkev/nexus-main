-- Nexus AI Solutions: 1099 Agent Sales Enablement CRM Schema
-- Designed for PostgreSQL / Supabase

-- 1. Agents Table
CREATE TABLE IF NOT EXISTS agents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username TEXT UNIQUE NOT NULL, -- Assigned by Admin
    password_hash TEXT, -- Set by Agent on first login
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    region TEXT,
    commission_rate DECIMAL DEFAULT 0.10,
    password_setup_required BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Leads Table
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_id UUID REFERENCES agents(id) ON DELETE SET NULL,
    company_name TEXT NOT NULL,
    contact_name TEXT,
    contact_email TEXT,
    industry TEXT,
    pain_points TEXT,
    estimated_hours_spent_weekly DECIMAL,
    hourly_labor_cost DECIMAL,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Quoted', 'Closed Won', 'Closed Lost')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Service Templates Table
CREATE TABLE IF NOT EXISTS service_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    base_price_pilot DECIMAL NOT NULL,
    base_price_build DECIMAL NOT NULL,
    base_price_monthly_maintenance DECIMAL NOT NULL,
    keywords TEXT[] -- Used for recommendation engine
);

-- 4. Quotes Table (Generated Quotes)
CREATE TABLE IF NOT EXISTS quotes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
    agent_id UUID REFERENCES agents(id),
    service_name TEXT NOT NULL,
    annual_burn_detected DECIMAL,
    
    -- Tiered Pricing (Standard)
    pilot_price DECIMAL,
    build_price DECIMAL,
    maintenance_price DECIMAL,
    
    -- Ranges
    min_range_total DECIMAL,
    max_range_total DECIMAL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed Initial Service Templates
INSERT INTO service_templates (name, description, base_price_pilot, base_price_build, base_price_monthly_maintenance, keywords)
VALUES 
('SupportForge', 'Autonomous Support Agent', 5000, 25000, 2000, ARRAY['support', 'customer', 'tickets', 'resolution', 'helpdesk']),
('InsightFlow', 'Predictive BI Dashboard', 7500, 35000, 3000, ARRAY['data', 'bi', 'analytics', 'forecasting', 'sales', 'growth']),
('ProcessPilot', 'Workflow Automation', 6000, 30000, 2500, ARRAY['workflow', 'automation', 'manual', 'invoices', 'erp', 'crm']),
('TalentFlow', 'AI Recruiting Engine', 5500, 28000, 2200, ARRAY['hiring', 'recruiting', 'hr', 'resume', 'candidates']),
('PersonaForge', 'Marketing Personalization', 8000, 40000, 3500, ARRAY['marketing', 'content', 'campaign', 'ctr', 'ads']),
('Vibe Guard', 'Content Moderation', 4500, 20000, 1500, ARRAY['moderation', 'toxic', 'community', 'safety', 'security']);

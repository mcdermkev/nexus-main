-- Create the bounties table
CREATE TABLE bounties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_id UUID NOT NULL REFERENCES proposals(id) ON DELETE CASCADE,
  developer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  bounty_amount NUMERIC NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('open', 'claimed', 'in_qa', 'deployed')) DEFAULT 'open',
  client_bottleneck TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  claimed_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ
);

-- Enable Row Level Security
ALTER TABLE bounties ENABLE ROW LEVEL SECURITY;

-- Create policy to allow developers to view open bounties
-- Note: Assuming a 'developer' role logic or just allowing authenticated users to see 'open' bounties.
CREATE POLICY "Developers can view all open bounties"
  ON bounties FOR SELECT
  TO authenticated
  USING (status = 'open' OR developer_id = auth.uid());

-- Create policy to allow developers to update their claimed bounties
CREATE POLICY "Developers can update their claimed bounties"
  ON bounties FOR UPDATE
  TO authenticated
  USING (developer_id = auth.uid());

-- Create policy to allow developers to claim an open bounty
CREATE POLICY "Developers can claim open bounties"
  ON bounties FOR UPDATE
  TO authenticated
  USING (status = 'open');

-- Add policy for insert (if needed, e.g. for admins/system)
CREATE POLICY "Allow system to insert bounties"
  ON bounties FOR INSERT
  TO authenticated
  WITH CHECK (true);

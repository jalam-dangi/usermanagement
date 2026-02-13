-- Drop legacy enum column "role" if it exists (migrated to role_id FK)
ALTER TABLE users DROP COLUMN IF EXISTS role;

-- Seed roles (run after schema creation; ids 1=USER, 2=ADMIN)
INSERT INTO roles (name) VALUES ('USER'), ('ADMIN')
ON CONFLICT (name) DO NOTHING;

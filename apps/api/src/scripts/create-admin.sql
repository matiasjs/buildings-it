-- Create admin user
INSERT INTO users (
  id,
  email,
  password_hash,
  role,
  is_active,
  created_by,
  updated_by
) VALUES (
  gen_random_uuid(),
  'admin@edificios.com',
  '$2b$10$K7L/8Y1t85jzrw1/CdGCOeWEpl5g5/P5.wdCp9U91hGrADzVPlQIW', -- admin123
  'ADMIN',
  true,
  'system',
  'system'
);

-- Create sample consortium
INSERT INTO consortiums (
  id,
  name,
  cuit,
  currency,
  address,
  created_by,
  updated_by
) VALUES (
  gen_random_uuid(),
  'Consorcio Las Torres',
  '30-12345678-9',
  'ARS',
  'Av. Corrientes 1234, CABA',
  'system',
  'system'
);

-- Create sample building
INSERT INTO buildings (
  id,
  consortium_id,
  name,
  address,
  created_by,
  updated_by
) VALUES (
  gen_random_uuid(),
  (SELECT id FROM consortiums WHERE name = 'Consorcio Las Torres'),
  'Torre A',
  'Av. Corrientes 1234, CABA',
  'system',
  'system'
);

-- Create sample units
INSERT INTO units (
  id,
  building_id,
  label,
  floor,
  m2,
  coefficient,
  created_by,
  updated_by
) VALUES 
  (gen_random_uuid(), (SELECT id FROM buildings WHERE name = 'Torre A'), '101', 1, 85.5, 0.025, 'system', 'system'),
  (gen_random_uuid(), (SELECT id FROM buildings WHERE name = 'Torre A'), '102', 1, 85.5, 0.025, 'system', 'system'),
  (gen_random_uuid(), (SELECT id FROM buildings WHERE name = 'Torre A'), '201', 2, 85.5, 0.025, 'system', 'system'),
  (gen_random_uuid(), (SELECT id FROM buildings WHERE name = 'Torre A'), '202', 2, 85.5, 0.025, 'system', 'system');

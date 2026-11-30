-- Adds the Elemental Power column to the items table

ALTER TABLE items
ADD COLUMN elementalpower TEXT NOT NULL DEFAULT '';
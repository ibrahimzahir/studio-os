DO $$ BEGIN
  IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'studio_app') THEN
    GRANT SELECT, INSERT, UPDATE, DELETE ON "CatalogProduct", "DodoOrder" TO studio_app;
  END IF;
END $$;

USE master
GO
CREATE LOGIN inventory_user WITH PASSWORD=N'testinventory1234' MUST_CHANGE, DEFAULT_DATABASE=master, CHECK_EXPIRATION=ON, CHECK_POLICY=ON
GO
USE DB_Inventory
GO
CREATE USER inventory_user FOR LOGIN inventory_user
GO
USE DB_Inventory
GO
ALTER ROLE db_datareader ADD MEMBER inventory_user
GO
USE DB_Inventory
GO
ALTER ROLE db_datawriter ADD MEMBER inventory_user
GO
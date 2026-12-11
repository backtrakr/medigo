-- Creates isolated schemas for each service.
-- Flyway in each service manages table creation within its schema.
create schema if not exists auth;
create schema if not exists patient;
create schema if not exists doctor;
create schema if not exists appointment;
create schema if not exists payment;
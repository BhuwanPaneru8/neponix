-- Two-person verification (C-04): nobody may review a version they authored.
CREATE FUNCTION reviews_reviewer_not_author() RETURNS trigger AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM item_versions v WHERE v.id = NEW.item_version_id AND v.author_id = NEW.reviewer_id
  ) THEN
    RAISE EXCEPTION 'reviewer cannot review their own version' USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER reviews_reviewer_not_author_trg
  BEFORE INSERT OR UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION reviews_reviewer_not_author();
--> statement-breakpoint
-- The audit log is append-only. The one permitted change is anonymising the actor when their
-- account is deleted (ON DELETE SET NULL), so account deletion keeps the record without the person.
CREATE FUNCTION audit_log_append_only() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'UPDATE'
     AND OLD.actor_user_id IS NOT NULL AND NEW.actor_user_id IS NULL
     AND (NEW.id, NEW.action, NEW.target_type, NEW.target_id, NEW.metadata, NEW.ip_hash, NEW.at)
         IS NOT DISTINCT FROM
         (OLD.id, OLD.action, OLD.target_type, OLD.target_id, OLD.metadata, OLD.ip_hash, OLD.at) THEN
    RETURN NEW;
  END IF;
  RAISE EXCEPTION 'audit_log is append-only' USING ERRCODE = 'insufficient_privilege';
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER audit_log_append_only_trg
  BEFORE UPDATE OR DELETE ON audit_log
  FOR EACH ROW EXECUTE FUNCTION audit_log_append_only();

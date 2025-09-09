import { AuditAction } from '../enums/audit-action.enum';

export interface IAuditLog {
  id: string;
  entityName: string;
  entityId: string;
  action: AuditAction;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  userId: string;
  userEmail: string;
  ipAddress: string;
  userAgent?: string;
  timestamp: Date;
  reason?: string;
}

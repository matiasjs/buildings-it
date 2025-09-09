export enum NotificationStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  CANCELLED = 'CANCELLED',
}

export enum NotificationAudience {
  ALL = 'ALL',
  CONSORTIUM = 'CONSORTIUM',
  BUILDING = 'BUILDING',
  UNIT = 'UNIT',
  PERSON = 'PERSON',
}

export class Notification {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly message: string,
    public readonly status: NotificationStatus,
    public readonly audience: NotificationAudience,
    public readonly consortiumId: string | null,
    public readonly buildingId: string | null,
    public readonly unitId: string | null,
    public readonly personId: string | null,
    public readonly sentAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string,
    public readonly deletedAt: Date | null = null
  ) {}

  static create(
    title: string,
    message: string,
    audience: NotificationAudience,
    createdBy: string,
    consortiumId?: string,
    buildingId?: string,
    unitId?: string,
    personId?: string
  ): Notification {
    const now = new Date();
    return new Notification(
      `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      message,
      NotificationStatus.DRAFT,
      audience,
      consortiumId || null,
      buildingId || null,
      unitId || null,
      personId || null,
      null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    title: string,
    message: string,
    audience: NotificationAudience,
    updatedBy: string,
    consortiumId?: string,
    buildingId?: string,
    unitId?: string,
    personId?: string
  ): Notification {
    if (this.status === NotificationStatus.SENT) {
      throw new Error('Cannot update sent notifications');
    }

    return new Notification(
      this.id,
      title,
      message,
      this.status,
      audience,
      consortiumId !== undefined ? consortiumId : this.consortiumId,
      buildingId !== undefined ? buildingId : this.buildingId,
      unitId !== undefined ? unitId : this.unitId,
      personId !== undefined ? personId : this.personId,
      this.sentAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  send(updatedBy: string): Notification {
    if (this.status !== NotificationStatus.DRAFT) {
      throw new Error('Only draft notifications can be sent');
    }

    return new Notification(
      this.id,
      this.title,
      this.message,
      NotificationStatus.SENT,
      this.audience,
      this.consortiumId,
      this.buildingId,
      this.unitId,
      this.personId,
      new Date(),
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  cancel(updatedBy: string): Notification {
    if (this.status === NotificationStatus.SENT) {
      throw new Error('Cannot cancel sent notifications');
    }

    return new Notification(
      this.id,
      this.title,
      this.message,
      NotificationStatus.CANCELLED,
      this.audience,
      this.consortiumId,
      this.buildingId,
      this.unitId,
      this.personId,
      this.sentAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  softDelete(deletedBy: string): Notification {
    return new Notification(
      this.id,
      this.title,
      this.message,
      this.status,
      this.audience,
      this.consortiumId,
      this.buildingId,
      this.unitId,
      this.personId,
      this.sentAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      deletedBy,
      new Date()
    );
  }

  isDeleted(): boolean {
    return this.deletedAt !== null;
  }

  isSent(): boolean {
    return this.status === NotificationStatus.SENT;
  }

  canBeModified(): boolean {
    return this.status === NotificationStatus.DRAFT;
  }
}

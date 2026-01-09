import AuditLog from '../models/AuditLog';

export const logChange = async (
  entityType: 'ITEM' | 'VARIANT',
  entityId: any,
  action: 'CREATE' | 'UPDATE' | 'DELETE',
  userId: string,
  oldData: any = {},
  newData: any = {}
) => {
  const changes = [];

  if (action === 'CREATE') {
    // For create, everything is a "new value"
    for (const key in newData) {
      changes.push({ field: key, oldValue: null, newValue: newData[key] });
    }
  } else if (action === 'UPDATE') {
    // Compare Old vs New
    // We iterate over the new keys to see what changed
    for (const key in newData) {
      // JSON.stringify is a simple way to compare objects/arrays/dates
      if (JSON.stringify(oldData[key]) !== JSON.stringify(newData[key])) {
        changes.push({
          field: key,
          oldValue: oldData[key],
          newValue: newData[key]
        });
      }
    }
  }

  if (changes.length > 0 || action === 'DELETE') {
    await AuditLog.create({
      entityType,
      entityId,
      action,
      userId,
      changes
    });
  }
};
import React from 'react';
import { Badge } from '@waynah/ui';

export interface StatusBadgeProps {
  status: 'PENDING' | 'AUTO_APPROVED' | 'MANUAL_REVIEW' | 'CONFLICT' | string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  switch (status) {
    case 'discovered':
      return <Badge variant="warning">أرشيف مكتشف — غير موثق ميدانياً</Badge>;
    case 'demo_reviewed':
    case 'not_verified':
      return <Badge variant="secondary">بيانات تجريبية توضيحية — غير موثقة</Badge>;
    case 'verified':
    case 'VERIFIED':
      return <Badge variant="success">موثق</Badge>;
    case 'AUTO_APPROVED':
      return <Badge variant="success">مكتشف وموثق تلقائياً</Badge>;
    case 'MANUAL_REVIEW':
      return <Badge variant="warning">مراجعة يدوية</Badge>;
    case 'CONFLICT':
      return <Badge variant="error">تعارض بيانات</Badge>;
    case 'UNSPECIFIED':
      return <Badge variant="secondary">حالة التوثيق غير محددة</Badge>;
    case 'PENDING':
      return <Badge variant="secondary">قيد المعالجة</Badge>;
    default:
      return <Badge variant="secondary">حالة التوثيق غير محددة</Badge>;
  }
};

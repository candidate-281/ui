export const Status = {
    DRAFT: 'DRAFT',
    SUBMITTED: 'SUBMITTED',
    HEARING: 'HEARING',
    CLOSED: 'CLOSED',
    DELETED: 'DELETED'
} as const;

export type Status = typeof Status[keyof typeof Status];

export interface NewCaseDTO {
  caseNumber: string;
  title: string;
  description?: string;
  createdDate: string;
  dueDate: string;
}

export interface CaseDTO {
  id: string;
  caseNumber: string;
  title: string;
  description?: string;
  status: Status;
  createdDate: string;
  dueDate: string;
}

export interface UpdateCaseDTO {
  title: string;
  description?: string;
  status: Status;
  dueDate: string;
}
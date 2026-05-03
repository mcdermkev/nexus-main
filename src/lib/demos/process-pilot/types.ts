export type DocumentType = "Invoice" | "Receipt" | "Contract" | "OnboardingForm" | "Unknown";

export type ProcessingStatus = "Pending" | "Processing" | "Processed" | "Flagged" | "Automated";

export interface ExtractedField {
  label: string;
  value: string | number;
  confidence: number;
  isEditable?: boolean;
}

export interface ProcessedDocument {
  id: string;
  name: string;
  type: DocumentType;
  status: ProcessingStatus;
  timestamp: Date;
  confidence: number;
  fields: ExtractedField[];
  fileUrl?: string;
  previewUrl?: string;
  issues?: string[];
  workflowId?: string;
}

export interface WorkflowStep {
  id: string;
  label: string;
  status: "pending" | "current" | "complete" | "error";
  description?: string;
  actionType?: "Email" | "Calendar" | "Task" | "Approval";
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
}

export interface AutomationAction {
  id: string;
  type: "Email" | "Calendar" | "Task" | "Approval";
  title: string;
  content: string;
  metadata?: any;
}

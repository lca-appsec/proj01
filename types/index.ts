// Global types and Zod schemas
// Import common types and validators here

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

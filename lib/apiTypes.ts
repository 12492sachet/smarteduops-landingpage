export type APIResponse<T = any> = {
  success: boolean;
  message: string;
  code?: number;
  data?: T;
  user?: T;
};

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface Fee {
  id: number;
  studentId: number;
  amount: number;
  status: "paid" | "pending" | "overdue";
  dueDate: string;
}

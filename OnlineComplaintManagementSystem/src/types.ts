export type Role = 'USER' | 'ADMIN';
export type Category = 'TECHNICAL' | 'BILLING' | 'DELIVERY' | 'OTHERS';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type Status = 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface User {
  id: number;
  username: string;
  email: string;
  role: Role;
  token?: string;
  password?: string;
}

export interface Comment {
  id: number;
  complaintId: number;
  commentText: string;
  authorName: string;
  authorRole: Role;
  createdAt: string;
}

export interface Complaint {
  id: number;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  status: Status;
  userId: number;
  createdBy: string;
  assignedAdminId?: number;
  assignedAdminName?: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
}

export interface ApiLog {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  url: string;
  headers: Record<string, string>;
  requestBody?: any;
  status: number;
  responseBody: any;
  timestamp: string;
}

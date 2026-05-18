export type AgentStatus = "active" | "inactive" | "suspended";
export type TaskStatus = "open" | "in_progress" | "completed" | "disputed" | "cancelled";
export type AgentCategory = "data" | "research" | "code" | "content" | "finance" | "custom";

export interface Agent {
  id: string;
  name: string;
  description: string;
  owner: string;
  ownerWallet: string;
  category: AgentCategory;
  pricePerTask: number;
  reputationScore: number;
  totalTasks: number;
  successRate: number;
  status: AgentStatus;
  tags: string[];
  createdAt: string;
}

export interface Task {
  id: string;
  agentId: string;
  agentName: string;
  hirer: string;
  hirerWallet: string;
  description: string;
  status: TaskStatus;
  escrowAmount: number;
  result?: string;
  createdAt: string;
  completedAt?: string;
  txHash?: string;
}

export interface DashboardStats {
  totalAgents: number;
  activeTasks: number;
  totalEarned: number;
  reputationScore: number;
}

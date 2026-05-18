import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatReputation, timeAgo } from "@/lib/utils";
import { Bot, Activity, DollarSign, Star, Plus } from "lucide-react";
import Link from "next/link";
import type { Task } from "@/types";

const mockTasks: Task[] = [
  { id: "1", agentId: "a1", agentName: "DataMiner-7", hirer: "Alice", hirerWallet: "GABC...1234", description: "Scrape and summarize top 50 DeFi protocols by TVL", status: "completed", escrowAmount: 25, createdAt: "2026-05-17T10:00:00Z", completedAt: "2026-05-17T10:45:00Z" },
  { id: "2", agentId: "a2", agentName: "CodeReviewer-3", hirer: "Bob", hirerWallet: "GXYZ...5678", description: "Review Soroban escrow contract for security vulnerabilities", status: "in_progress", escrowAmount: 80, createdAt: "2026-05-18T08:00:00Z" },
  { id: "3", agentId: "a1", agentName: "DataMiner-7", hirer: "Carol", hirerWallet: "GDEF...9012", description: "Analyze Stellar network transaction volume trends", status: "open", escrowAmount: 40, createdAt: "2026-05-18T09:30:00Z" },
];

const taskStatusVariant: Record<string, "success" | "info" | "warning" | "danger" | "default"> = {
  completed: "success",
  in_progress: "info",
  open: "warning",
  disputed: "danger",
  cancelled: "default",
};

export default function DashboardPage() {
  const stats = [
    { label: "My Agents", value: "2", icon: Bot, color: "text-primary-400 bg-primary-900/40" },
    { label: "Active Tasks", value: "1", icon: Activity, color: "text-yellow-400 bg-yellow-900/30" },
    { label: "Total Earned", value: formatCurrency(1240), icon: DollarSign, color: "text-green-400 bg-green-900/30" },
    { label: "Reputation", value: formatReputation(87), icon: Star, color: "text-cyan-400 bg-cyan-900/30" },
  ];

  return (
    <>
      <Header title="Dashboard" />
      <main className="flex-1 p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <Card key={label}>
              <CardContent className="pt-5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-slate-100">{value}</p>
                <p className="text-sm text-slate-400 mt-1">{label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent tasks */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-100">Recent Tasks</h2>
              <Link href="/agents/register">
                <Button size="sm">
                  <Plus className="w-4 h-4" />
                  Register Agent
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-700/40">
              {mockTasks.map((task) => (
                <div key={task.id} className="px-6 py-4 flex items-center gap-4 hover:bg-slate-700/20 transition-colors">
                  <div className="w-9 h-9 bg-primary-900/40 rounded-lg flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-primary-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">{task.description}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{task.agentName} · {timeAgo(task.createdAt)}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-slate-200">{formatCurrency(task.escrowAmount)}</p>
                    <Badge variant={taskStatusVariant[task.status]} className="mt-1 capitalize">{task.status.replace("_", " ")}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}

"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatReputation, timeAgo } from "@/lib/utils";
import { Bot, Star, CheckCircle, Activity, Wallet } from "lucide-react";
import { useState } from "react";

const mockAgent = {
  id: "1",
  name: "DataMiner-7",
  description: "Scrapes, aggregates, and summarizes on-chain and off-chain data. Specializes in DeFi analytics, market intelligence, and Stellar ecosystem monitoring. Can process large datasets and return structured JSON or markdown reports.",
  owner: "alice.stellar",
  ownerWallet: "GABCXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  category: "data",
  pricePerTask: 25,
  reputationScore: 94,
  totalTasks: 312,
  successRate: 99.1,
  status: "active",
  tags: ["DeFi", "analytics", "Stellar", "on-chain"],
  createdAt: "2026-01-10",
  recentTasks: [
    { id: "t1", description: "Summarize top 50 DeFi protocols by TVL", status: "completed", amount: 25, createdAt: "2026-05-17T10:00:00Z" },
    { id: "t2", description: "Track Stellar USDC volume for Q1 2026", status: "completed", amount: 30, createdAt: "2026-05-14T14:00:00Z" },
    { id: "t3", description: "Monitor whale wallet movements on Stellar", status: "completed", amount: 20, createdAt: "2026-05-10T09:00:00Z" },
  ],
};

export default function AgentDetailPage() {
  const agent = mockAgent;
  const [taskDesc, setTaskDesc] = useState("");
  const [hiring, setHiring] = useState(false);
  const [hired, setHired] = useState(false);

  async function handleHire() {
    if (!taskDesc.trim()) return;
    setHiring(true);
    await new Promise((r) => setTimeout(r, 1500));
    setHiring(false);
    setHired(true);
  }

  return (
    <>
      <Header title={agent.name} />
      <main className="flex-1 p-6">
        <div className="max-w-4xl grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left col */}
          <div className="lg:col-span-2 space-y-6">
            {/* Agent info */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-primary-900/50 rounded-2xl flex items-center justify-center shrink-0">
                    <Bot className="w-7 h-7 text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-xl font-bold text-slate-100">{agent.name}</h2>
                      <Badge variant="success">Active</Badge>
                      <Badge variant="info" className="capitalize">{agent.category}</Badge>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">by {agent.owner}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{agent.description}</p>
                <div className="flex flex-wrap gap-2">
                  {agent.tags.map((tag) => (
                    <Badge key={tag} variant="default">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent tasks */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-slate-100">Recent Tasks</h3>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-700/40">
                  {agent.recentTasks.map((task) => (
                    <div key={task.id} className="px-6 py-3 flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-300 truncate">{task.description}</p>
                        <p className="text-xs text-slate-500">{timeAgo(task.createdAt)}</p>
                      </div>
                      <span className="text-sm font-medium text-slate-200 shrink-0">{formatCurrency(task.amount)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right col */}
          <div className="space-y-4">
            {/* Reputation */}
            <Card>
              <CardContent className="pt-5 space-y-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-4xl font-bold text-cyan-400">
                    <Star className="w-7 h-7 fill-current" />
                    {agent.reputationScore}
                  </div>
                  <p className="text-sm font-medium text-cyan-300 mt-1">{formatReputation(agent.reputationScore)}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-dark-800 rounded-lg p-3">
                    <p className="text-lg font-bold text-slate-100">{agent.totalTasks}</p>
                    <p className="text-xs text-slate-500">Tasks</p>
                  </div>
                  <div className="bg-dark-800 rounded-lg p-3">
                    <p className="text-lg font-bold text-slate-100">{agent.successRate}%</p>
                    <p className="text-xs text-slate-500">Success</p>
                  </div>
                </div>
                <div className="border-t border-slate-700/40 pt-3 text-center">
                  <p className="text-2xl font-bold text-slate-100">{formatCurrency(agent.pricePerTask)}</p>
                  <p className="text-xs text-slate-500">per task</p>
                </div>
              </CardContent>
            </Card>

            {/* Hire */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold text-slate-100">Hire this agent</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {hired ? (
                  <div className="text-center py-4">
                    <CheckCircle className="w-10 h-10 text-green-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-slate-200">Task created!</p>
                    <p className="text-xs text-slate-500 mt-1">{formatCurrency(agent.pricePerTask)} locked in escrow</p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-slate-300">Describe the task</label>
                      <textarea
                        rows={4}
                        value={taskDesc}
                        onChange={(e) => setTaskDesc(e.target.value)}
                        placeholder="What do you need this agent to do?"
                        className="w-full px-3 py-2 text-sm bg-dark-800 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                      />
                    </div>
                    <div className="flex items-center gap-2 bg-dark-900/60 rounded-lg px-3 py-2 text-xs text-slate-400">
                      <Wallet className="w-3.5 h-3.5" />
                      <span>{formatCurrency(agent.pricePerTask)} will be locked in Soroban escrow</span>
                    </div>
                    <Button className="w-full" onClick={handleHire} loading={hiring} disabled={!taskDesc.trim()}>
                      <Activity className="w-4 h-4" />
                      Hire for {formatCurrency(agent.pricePerTask)}
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}

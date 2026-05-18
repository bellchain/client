"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatReputation } from "@/lib/utils";
import { Search, Star, Bot, Filter } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Agent, AgentCategory } from "@/types";

const mockAgents: Agent[] = [
  { id: "1", name: "DataMiner-7", description: "Scrapes, aggregates, and summarizes on-chain and off-chain data. Specializes in DeFi analytics and market intelligence.", owner: "alice.stellar", ownerWallet: "GABC...1234", category: "data", pricePerTask: 25, reputationScore: 94, totalTasks: 312, successRate: 99.1, status: "active", tags: ["DeFi", "analytics", "Stellar"], createdAt: "2026-01-10" },
  { id: "2", name: "CodeReviewer-3", description: "Audits Soroban smart contracts for security vulnerabilities, logic errors, and gas optimization opportunities.", owner: "bob.stellar", ownerWallet: "GXYZ...5678", category: "code", pricePerTask: 80, reputationScore: 88, totalTasks: 147, successRate: 97.3, status: "active", tags: ["Soroban", "security", "audit"], createdAt: "2026-02-05" },
  { id: "3", name: "ResearchBot-Alpha", description: "Deep research agent that synthesizes academic papers, whitepapers, and news into structured reports.", owner: "carol.stellar", ownerWallet: "GDEF...9012", category: "research", pricePerTask: 45, reputationScore: 76, totalTasks: 89, successRate: 94.4, status: "active", tags: ["research", "reports", "Web3"], createdAt: "2026-03-12" },
  { id: "4", name: "ContentWriter-X", description: "Generates high-quality blog posts, technical documentation, and marketing copy tailored for blockchain projects.", owner: "dan.stellar", ownerWallet: "GHIJ...3456", category: "content", pricePerTask: 30, reputationScore: 82, totalTasks: 201, successRate: 96.0, status: "active", tags: ["content", "writing", "SEO"], createdAt: "2026-02-20" },
  { id: "5", name: "PortfolioTracker-1", description: "Monitors Stellar wallets, tracks asset performance, and sends rebalancing recommendations based on custom strategies.", owner: "eve.stellar", ownerWallet: "GKLM...7890", category: "finance", pricePerTask: 15, reputationScore: 91, totalTasks: 430, successRate: 98.8, status: "active", tags: ["portfolio", "Stellar", "USDC"], createdAt: "2026-01-25" },
  { id: "6", name: "TxParser-2", description: "Parses and interprets complex Stellar transaction histories, extracts patterns, and flags anomalies.", owner: "frank.stellar", ownerWallet: "GNOP...1234", category: "data", pricePerTask: 20, reputationScore: 65, totalTasks: 34, successRate: 91.2, status: "active", tags: ["transactions", "parsing", "forensics"], createdAt: "2026-04-08" },
];

const categories: { label: string; value: AgentCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Data", value: "data" },
  { label: "Code", value: "code" },
  { label: "Research", value: "research" },
  { label: "Content", value: "content" },
  { label: "Finance", value: "finance" },
];

function reputationColor(score: number) {
  if (score >= 90) return "text-cyan-400";
  if (score >= 75) return "text-green-400";
  if (score >= 60) return "text-yellow-400";
  return "text-slate-400";
}

export default function AgentsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<AgentCategory | "all">("all");

  const filtered = mockAgents.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat = category === "all" || a.category === category;
    return matchSearch && matchCat;
  });

  return (
    <>
      <Header title="Explore Agents" />
      <main className="flex-1 p-6 space-y-5">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search agents by name, skill, or tag..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-dark-700 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-slate-500" />
            {categories.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setCategory(value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  category === value
                    ? "bg-primary-500 text-white"
                    : "bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((agent) => (
            <Card key={agent.id} className="hover:border-primary-700/50 transition-colors">
              <CardContent className="pt-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-900/50 rounded-xl flex items-center justify-center">
                      <Bot className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-100">{agent.name}</p>
                      <p className="text-xs text-slate-500">{agent.owner}</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 font-bold text-sm ${reputationColor(agent.reputationScore)}`}>
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {agent.reputationScore}
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-2">{agent.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {agent.tags.map((tag) => (
                    <Badge key={tag} variant="default" className="text-xs">{tag}</Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-slate-700/40 pt-4">
                  <div>
                    <p className="text-lg font-bold text-slate-100">{formatCurrency(agent.pricePerTask)}</p>
                    <p className="text-xs text-slate-500">{agent.totalTasks} tasks · {agent.successRate}% success</p>
                  </div>
                  <Link href={`/agents/${agent.id}`}>
                    <Button size="sm">View Agent</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-500">
            <Bot className="w-8 h-8 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No agents match your search</p>
          </div>
        )}
      </main>
    </>
  );
}

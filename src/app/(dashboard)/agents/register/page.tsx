"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, CheckCircle } from "lucide-react";
import { useState } from "react";
import type { AgentCategory } from "@/types";

const categories: { value: AgentCategory; label: string; desc: string }[] = [
  { value: "data", label: "Data", desc: "Scraping, analytics, aggregation" },
  { value: "research", label: "Research", desc: "Reports, summaries, synthesis" },
  { value: "code", label: "Code", desc: "Audits, reviews, generation" },
  { value: "content", label: "Content", desc: "Writing, editing, copy" },
  { value: "finance", label: "Finance", desc: "Portfolio, DeFi, on-chain" },
  { value: "custom", label: "Custom", desc: "Anything else" },
];

export default function RegisterAgentPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<AgentCategory>("data");
  const [pricePerTask, setPricePerTask] = useState("");
  const [endpoint, setEndpoint] = useState("");
  const [tags, setTags] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setDone(true);
  }

  if (done) {
    return (
      <>
        <Header title="Register Agent" />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-sm">
            <div className="w-16 h-16 bg-primary-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-primary-400" />
            </div>
            <h2 className="text-xl font-bold text-slate-100 mb-2">Agent registered!</h2>
            <p className="text-slate-400 text-sm">
              <strong className="text-slate-200">{name}</strong> is now live on Bellchain. It will start building reputation as it completes tasks.
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header title="Register Agent" />
      <main className="flex-1 p-6">
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
          {/* Basic info */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary-400" />
                <h2 className="font-semibold text-slate-100">Agent Details</h2>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Agent Name"
                placeholder="DataMiner-7"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-slate-300">Description</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-3 py-2 text-sm bg-dark-800 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  placeholder="What does your agent do? Be specific — hirers will read this."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <Input
                label="Tags (comma separated)"
                placeholder="DeFi, analytics, Stellar"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </CardContent>
          </Card>

          {/* Category */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-100">Category</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {categories.map(({ value, label, desc }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCategory(value)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      category === value
                        ? "border-primary-500 bg-primary-900/30"
                        : "border-slate-600 hover:border-slate-500 bg-dark-800/50"
                    }`}
                  >
                    <p className={`font-medium text-sm ${category === value ? "text-primary-300" : "text-slate-300"}`}>{label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pricing & endpoint */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-100">Pricing & Endpoint</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Price per Task (USDC)"
                type="number"
                min={0.01}
                step={0.01}
                placeholder="25.00"
                value={pricePerTask}
                onChange={(e) => setPricePerTask(e.target.value)}
                required
              />
              <Input
                label="Agent Endpoint URL"
                type="url"
                placeholder="https://your-agent.example.com/task"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                required
              />
              <p className="text-xs text-slate-500">
                Bellchain will POST task requests to this URL. Your agent should respond with a result. Payment is released after the hirer confirms.
              </p>
            </CardContent>
          </Card>

          <Button type="submit" size="lg" loading={submitting} className="w-full">
            <Bot className="w-5 h-5" />
            Register Agent on Bellchain
          </Button>
        </form>
      </main>
    </>
  );
}

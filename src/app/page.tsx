"use client";
import { useState } from "react";
export default function Home() {
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ mainPlot: "", subplotCount: "", povCharacters: "", genre: "", tonalBalance: "" });
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setOutput(""); try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); const data = await res.json(); setOutput(data.result || "No output."); } catch { setOutput("Error."); } finally { setLoading(false); } };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setForm({ ...form, [e.target.name]: e.target.value }); };
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "hsl(45deg, 70%, 65%)" }}>🧶 Subplot Weaver</h1>
        <p className="text-gray-400 text-center mb-8">Design, integrate, and balance subplots with your main narrative</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Main Plot Summary</label>
            <textarea name="mainPlot" value={form.mainPlot} onChange={handleChange} required rows={3} placeholder="What is the main plot of your story? Who is the protagonist, what is their goal, and what conflicts do they face?"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 placeholder-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Number of Subplots</label>
            <select name="subplotCount" value={form.subplotCount} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400">
              <option value="">Select count</option>
              {["1 subplot","2 subplots","3 subplots","4 subplots","5+ subplots"].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">POV Characters Available</label>
            <textarea name="povCharacters" value={form.povCharacters} onChange={handleChange} rows={2} placeholder="Who are your POV characters? Which ones could carry subplots?"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 placeholder-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Genre</label>
            <select name="genre" value={form.genre} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400">
              <option value="">Select genre</option>
              {["Fantasy","Science Fiction","Romance","Literary Fiction","Thriller","Mystery","Historical Fiction","Young Adult","Horror","Cozy Mystery"].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Tonal Balance</label>
            <select name="tonalBalance" value={form.tonalBalance} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400">
              <option value="">Select balance</option>
              <option value="All subplots match main plot tone">All subplots match main plot tone</option>
              <option value="Mix of serious and light subplots">Mix of serious and light subplots</option>
              <option value="Mostly light subplots for comic relief">Mostly light subplots for comic relief</option>
              <option value="Dark subplots that deepen the main plot">Dark subplots that deepen the main plot</option>
              <option value="Romantic subplots alongside action main plot">Romantic subplots alongside action main plot</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(45deg, 70%, 55%)" }}>
            {loading ? "Weaving Subplots..." : "Generate Subplot Design"}
          </button>
        </form>
        {output && <div className="mt-8 bg-gray-800/80 border border-gray-700 rounded-xl p-6"><h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(45deg, 70%, 65%)" }}>Subplot Design</h2><pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{output}</pre></div>}
      </div>
    </main>
  );
}

import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { mainPlot, subplotCount, povCharacters, genre, tonalBalance } = await req.json();
  const systemPrompt = `You are an expert fiction architect specializing in subplot design and narrative threading. Generate a comprehensive subplot strategy for the described story.

Include:
1. **Subplot Concepts** - Design each subplot with a clear arc (setup, complication, resolution)
2. **Subplot-Main Plot Connection** - How each subplot reinforces, complicates, or contrasts the main plot
3. **POV Distribution** - Which character should carry each subplot and why
4. **Interweaving Schedule** - When to introduce, peak, and resolve each subplot across the story
5. **Thematic Resonance** - How subplots reinforce or subvert the main theme
6. **Tonal Management** - How ${tonalBalance} affects pacing and reader experience
7. **Genre Conventions** - What subplot types work best for ${genre}
8. **Common Pitfalls** - Mistakes writers make with subplots (abandoning, resolving too early, overpowering)
9. **Chapter-Level Integration** - How to balance subplot and main plot beats within chapters
10. **Resolution Strategy** - How subplots should resolve relative to the main plot climax

Be concrete and actionable, with named characters and specific story moments.`;
  const userPrompt = `Main Plot: ${mainPlot}, Subplot Count: ${subplotCount}, POV Characters: ${povCharacters || "Single POV"}, Genre: ${genre}, Tonal Balance: ${tonalBalance}`;
  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }],
      max_tokens: 2400, temperature: 0.8,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

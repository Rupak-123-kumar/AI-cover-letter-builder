import { useState } from "react";

export default function AISuggestion({ data, setData }) {

  const [loading, setLoading] = useState(false);

  const generateAI = async () => {

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      alert("API key missing. Check .env file.");
      return;
    }

    if (!data.prompt || data.prompt.trim() === "") {
      alert("Please enter a prompt first.");
      return;
    }

    setLoading(true);

    // ⭐ Strict AI Prompt Rules
    const prompt = `
${data.prompt}

Follow these rules strictly:

1. Write ONLY the main body paragraph of a cover letter.
2. Do NOT write "Dear Hiring Manager".
3. Do NOT write "Sincerely".
4. Do NOT write "Subject".
5. Do NOT repeat the job title or greeting again.
6. Do NOT include headings, templates, bullet points, or explanations.
7. Do NOT include markdown symbols like *, **, #, ---.
8. Write only 4–6 professional sentences.
9. Output must be a single paragraph only.
`;

    try {

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-goog-api-key": apiKey
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }]
              }
            ]
          })
        }
      );

      const result = await response.json();

      if (result.error) {
        alert(result.error.message);
        setLoading(false);
        return;
      }

      let text =
        result?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      // Clean unwanted content
      text = text.replace(/Subject:.*\n?/gi, "");
      text = text.replace(/Dear Hiring Manager,?/gi, "");
      text = text.replace(/Sincerely,?.*/gi, "");
      text = text.replace(/\*|\#|\-|_/g, "");
      text = text.replace(/\[.*?\]/g, "");

      setData({
        ...data,
        message: text.trim()
      });

    } catch (error) {

      console.error("AI Error:", error);
      alert("AI generation failed");

    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      generateAI();
    }
  };

  return (

    <div className="flex items-center gap-3 mt-4">

      <input
        type="text"
        placeholder="Write your prompt..."
        value={data.prompt || ""}
        onChange={(e)=>setData({...data, prompt:e.target.value})}
        onKeyDown={handleKeyPress}
        className="border rounded px-4 py-2 w-full"
      />

      <button
        onClick={generateAI}
        disabled={loading || !data.prompt}
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded disabled:bg-gray-400"
      >
        {loading ? "Generating..." : "Generate AI"}
      </button>

    </div>

  );
}
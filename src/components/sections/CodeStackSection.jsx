import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Sparkles, Check, Copy } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../utils/motionVariants';

const stackSnippets = [
  {
    id: "python",
    name: "Python",
    role: "AI / ML / Data Science",
    ext: "snippet.py",
    accent: "emerald",
    dotClass: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]",
    activeClass: "bg-emerald-950/20 border-emerald-500/40 text-emerald-400",
    hoverBorder: "hover:border-emerald-500/40",
    code: `# Fake Review Detection NLP Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier

# Text Normalization & TF-IDF Feature Extraction
vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1, 2))
X_train_vec = vectorizer.fit_transform(X_train)

# Classifier Model Training & Comparison
clf = RandomForestClassifier(n_estimators=100, random_state=42)
clf.fit(X_train_vec, y_train)
y_pred = clf.predict(X_test_vec)`
  },
  {
    id: "javascript",
    name: "JavaScript",
    role: "Web Development & APIs",
    ext: "fetchApi.js",
    accent: "amber",
    dotClass: "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]",
    activeClass: "bg-amber-950/20 border-amber-500/40 text-amber-400",
    hoverBorder: "hover:border-amber-500/40",
    code: `// Async REST API Fetch & Data Handling
async function fetchProjectData(endpoint) {
  try {
    const response = await fetch(\`/api/v1/\${endpoint}\`);
    if (!response.ok) throw new Error("HTTP connection failed");
    const data = await response.json();
    return data.map(item => ({ ...item, loadedAt: Date.now() }));
  } catch (err) {
    console.error("API Integration Error:", err);
  }
}`
  },
  {
    id: "react",
    name: "React.js",
    role: "Frontend Component Systems",
    ext: "SkillBadge.jsx",
    accent: "cyan",
    dotClass: "bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]",
    activeClass: "bg-cyan-950/20 border-cyan-500/40 text-cyan-400",
    hoverBorder: "hover:border-cyan-500/40",
    code: `// Reactive State & Micro-Interactions
import React, { useState, useEffect } from 'react';

export function SkillBadge({ name, category }) {
  const [active, setActive] = useState(false);

  return (
    <button 
      onClick={() => setActive(!active)}
      className={\`px-3 py-1 rounded-lg transition-all \${
        active ? 'bg-cyan-500 text-black font-bold' : 'bg-[#0a0a0a] text-[#a3a3a3]'
      }\`}
    >
      {name}
    </button>
  );
}`
  },
  {
    id: "sql",
    name: "SQL",
    role: "Databases & Data Modeling",
    ext: "analytics.sql",
    accent: "purple",
    dotClass: "bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]",
    activeClass: "bg-purple-950/20 border-purple-800/40 text-purple-400",
    hoverBorder: "hover:border-purple-500/40",
    code: `-- Credit Card Transaction Analytics Query
SELECT 
  category_name,
  COUNT(transaction_id) AS total_transactions,
  ROUND(AVG(amount), 2) AS avg_spending,
  SUM(risk_flag) AS high_risk_alerts
FROM credit_card_transactions
WHERE transaction_date >= '2025-01-01'
GROUP BY category_name
ORDER BY avg_spending DESC;`
  },
  {
    id: "cpp-java",
    name: "C++ / Java",
    role: "DSA & Android SDK",
    ext: "binaryTree.cpp",
    accent: "blue",
    dotClass: "bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]",
    activeClass: "bg-indigo-950/20 border-indigo-500/40 text-indigo-400",
    hoverBorder: "hover:border-indigo-500/40",
    code: `// C++ Binary Search Tree Implementation
template <typename T>
class TreeNode {
public:
    T data;
    TreeNode* left;
    TreeNode* right;
    
    TreeNode(T val) : data(val), left(nullptr), right(nullptr) {}
};

// SharedPreferences Local Storage in Java (Android)
SharedPreferences prefs = getSharedPreferences("TaskData", MODE_PRIVATE);
prefs.edit().putString("task_title", "Team Sync").apply();`
  }
];

// Syntax Highlighting Helper
function renderHighlightedLine(line, lineIdx) {
  const trimmed = line.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('//') || trimmed.startsWith('--')) {
    return <span key={lineIdx} className="text-[#6A9955] italic">{line}</span>;
  }

  const regex = /("[^"]*"|'[^']*'|`[^`]*`|\b(?:from|import|as|def|class|async|await|function|return|try|catch|throw|if|else|const|let|var|export|SELECT|COUNT|ROUND|AVG|SUM|FROM|WHERE|GROUP|BY|ORDER|DESC|ASC|template|typename|public|nullptr|new|edit)\b|\b\d+(?:\.\d+)?\b|\b[A-Z][a-zA-Z0-9_]*\b)/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.substring(lastIndex, match.index));
    }

    const token = match[0];
    const isString = token.startsWith('"') || token.startsWith("'") || token.startsWith('`');
    const isKeyword = /^(from|import|as|def|class|async|await|function|return|try|catch|throw|if|else|const|let|var|export|SELECT|COUNT|ROUND|AVG|SUM|FROM|WHERE|GROUP|BY|ORDER|DESC|ASC|template|typename|public|nullptr|new|edit)$/.test(token);
    const isNumber = /^\d+(\.\d+)?$/.test(token);
    const isCapitalized = /^[A-Z][a-zA-Z0-9_]*$/.test(token);

    if (isString) {
      parts.push(<span key={match.index} className="text-[#CE9178]">{token}</span>);
    } else if (isKeyword) {
      parts.push(<span key={match.index} className="text-[#C586C0] font-semibold">{token}</span>);
    } else if (isNumber) {
      parts.push(<span key={match.index} className="text-[#B5CEA8]">{token}</span>);
    } else if (isCapitalized) {
      parts.push(<span key={match.index} className="text-[#4EC9B0]">{token}</span>);
    } else {
      parts.push(token);
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.substring(lastIndex));
  }

  return <React.Fragment key={lineIdx}>{parts}</React.Fragment>;
}

export default function CodeStackSection() {
  const [selectedSnippet, setSelectedSnippet] = useState(stackSnippets[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="py-24 relative bg-[#000000] text-white border-b border-[#262626]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
      >
        
        {/* Section Header */}
        <motion.div variants={fadeInUp} custom={0} className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-[#0a0a0a] border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> CODE STACK & TOOLKIT
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            INTERACTIVE CODE SHOWCASE
          </h2>
        </motion.div>

        {/* Code Stack Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-mono text-xs">
          
          {/* Stack Selection Cards */}
          <motion.div variants={fadeInUp} custom={1} className="lg:col-span-5 space-y-3">
            {stackSnippets.map((item) => {
              const isSelected = selectedSnippet.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedSnippet(item)}
                  className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? `${item.activeClass} shadow-[0_0_15px_rgba(0,0,0,0.5)]`
                      : `bg-[#0a0a0a] border-[#262626] ${item.hoverBorder}`
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.dotClass}`} />
                      <h3 className="font-heading font-extrabold text-base text-white">
                        {item.name}
                      </h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#111111] border border-[#262626] text-[#a3a3a3]">
                        {item.ext}
                      </span>
                    </div>
                    <p className="text-[#a3a3a3] text-xs font-sans">
                      {item.role}
                    </p>
                  </div>

                  <span className={`font-bold text-xs group-hover:translate-x-1 transition-transform ${
                    isSelected ? 'text-white' : 'text-[#737373]'
                  }`}>
                    →
                  </span>
                </div>
              );
            })}
          </motion.div>

          {/* Interactive Code Window */}
          <motion.div variants={fadeInUp} custom={2} className="lg:col-span-7">
            <div className="bg-[#0a0a0a] rounded-3xl border border-[#262626] overflow-hidden transition-all duration-500 shadow-2xl">
              
              {/* Terminal Titlebar */}
              <div className="px-5 py-3.5 bg-[#000000] border-b border-[#262626] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="text-[#a3a3a3] text-[11px] ml-2 flex items-center gap-1.5 font-mono">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" /> {selectedSnippet.ext}
                  </span>
                </div>

                <button
                  onClick={handleCopy}
                  className="px-3 py-1 rounded-lg bg-[#0a0a0a] border border-[#262626] hover:border-cyan-500/40 text-[#a3a3a3] hover:text-white transition-colors flex items-center gap-1.5 text-[11px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-cyan-400" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Syntax Area */}
              <div className="p-6 bg-[#050505] font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-[#f5f5f5] min-h-[220px]">
                <pre className="font-mono">
                  <code>
                    {selectedSnippet.code.split('\n').map((line, idx) => (
                      <div key={idx} className="table-row">
                        <span className="table-cell pr-4 text-[#404040] select-none text-right text-[11px] w-6">{idx + 1}</span>
                        <span className="table-cell">{renderHighlightedLine(line, idx)}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>

              {/* Snippet Footer info */}
              <div className="px-6 py-3 bg-[#000000] border-t border-[#262626] flex items-center justify-between text-[11px] text-[#737373]">
                <span className="flex items-center gap-1.5 text-white">
                  <Code className="w-3.5 h-3.5 text-cyan-400" /> Applied in real engineering projects
                </span>
                <span className="font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Verified Code
                </span>
              </div>

            </div>
          </motion.div>

        </div>

      </motion.div>
    </section>
  );
}

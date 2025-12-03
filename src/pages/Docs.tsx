import { useState } from "react";

const sidebarData = [
  {
    category: "Exposed",
    color: "#ffaa00",
    count: 2,
    items: ["Exposed Input", "Exposed Output"],
  },
  {
    category: "IO",
    color: "#888",
    count: 2,
    items: ["DNA Design Panel", "Inputs"],
  },
  {
    category: "Utilities",
    color: "#ff4444",
    count: 6,
    items: ["AA <> SMILES", "Cyclize SMILES", "FASTA Splitter", "JS Exec", "Sequence Adapter", "Text Viewer"],
  },
  {
    category: "Viewer",
    color: "#00aaff",
    count: 2,
    items: ["DNA Grid Viewer", "PDB Viewer"],
  },
  {
    category: "Structure",
    color: "#00aaff",
    count: 3,
    items: ["Boltz-2", "OpenFold2", "RFdiffusion"],
  },
  {
    category: "Sequence",
    color: "#00ff88",
    count: 6,
    items: ["ESM-2 Masked LM", "Evo 2"],
  },
];

const modules = [
  {
    title: "Exposed Input",
    tag: "Exposed",
    tagColor: "#ffaa00",
    description: `This block is a visible "plug" on the outside of a workflow. It expects plain text and simply passes it through unchanged.

Use it when you want a workflow to accept a value from the outside world (a form field, an API call, or another workflow). Validation is minimal—just "not empty"—so you stay in control of what counts as a valid input.

Output is a named text artifact so downstream steps can consume it reliably.`,
    accepts: "text",
    emits: "text",
  },
  {
    title: "Exposed Output",
    tag: "Exposed",
    tagColor: "#ffaa00",
    description: `Think of this as the workflow's "final port." Whatever text arrives here is emitted as the official output.

Use it to surface results to users, export to files, or hand data to external systems. Nothing is changed—this is a clean pass-through designed for clarity and integration.`,
    accepts: "text",
    emits: "text",
  },
];

const Docs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState("Exposed Input");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Mobile sidebar toggle */}
      <button
        className="md:hidden fixed bottom-4 right-4 z-50 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full p-3 shadow-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? '✕' : '☰'}
      </button>

      {/* Sidebar */}
      <div className={`
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
        fixed md:static
        top-[70px] left-0
        w-[280px] h-[calc(100vh-70px)] md:h-auto
        bg-[#0a0a0a] border-r border-[#2a2a2a] p-4 overflow-y-auto
        transition-transform duration-300
        z-40
      `}>
        <h3 className="text-sm font-bold text-gray-400 mb-4">Table of contents</h3>

        {/* Search */}
        <input
          type="text"
          placeholder="Search modules, IO, category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-gray-400 placeholder:text-gray-600 focus:outline-none focus:border-[#3a3a3a] mb-6"
        />

        {/* Categories */}
        {sidebarData.map((section, index) => (
          <div key={index} className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-sm"
                  style={{ backgroundColor: section.color }}
                ></span>
                <span className="text-sm font-bold text-gray-400">{section.category}</span>
              </div>
              <span className="text-xs text-gray-600">{section.count}</span>
            </div>
            <div className="ml-4">
              {section.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  onClick={() => {
                    setActiveItem(item);
                    setSidebarOpen(false);
                  }}
                  className={`block w-full text-left py-1.5 text-sm transition-colors ${
                    activeItem === item
                      ? "text-white border-l-2 border-white pl-2 -ml-2"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 p-4 md:p-8 max-w-full md:max-w-[800px]">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Studio Modules</h1>

        {/* Exposed section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <span className="w-3 h-3 rounded-sm bg-[#ffaa00]"></span>
            <h2 className="text-lg md:text-xl font-bold">Exposed</h2>
          </div>

          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a] border border-[#ffaa00]/30 rounded-xl p-4 md:p-6 mb-4 md:mb-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h3 className="text-base md:text-lg font-bold">{module.title}</h3>
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold w-fit"
                  style={{
                    backgroundColor: `${module.tagColor}30`,
                    color: module.tagColor,
                    border: `1px solid ${module.tagColor}50`,
                  }}
                >
                  {module.tag}
                </span>
              </div>

              <div className="text-gray-400 text-xs md:text-sm whitespace-pre-line leading-relaxed mb-4 md:mb-6">
                {module.description}
              </div>

              <div className="flex flex-col gap-2">
                <div className="bg-[#2a2a2a] rounded-lg px-3 md:px-4 py-2 text-xs md:text-sm text-gray-400">
                  Accepts: {module.accepts}
                </div>
                <div className="bg-[#2a2a2a] rounded-lg px-3 md:px-4 py-2 text-xs md:text-sm text-gray-400">
                  Emits: {module.emits}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Docs;

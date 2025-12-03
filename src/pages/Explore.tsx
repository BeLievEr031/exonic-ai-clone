import { useState } from "react";
import proteinImage from "../assets/image.png";

// Mock data for workflows
const mockWorkflows = [
  {
    title: "Quick Start - Intermed...",
    user: "aditya-singla",
    date: "Nov 30, 2025",
    nodes: "7 nodes",
    utility: "1 utility",
    nodeColors: ["#888", "#888", "#888", "#888", "#ffaa00"],
  },
  {
    title: "**SUPER QUICK STA...",
    user: "aditya-singla",
    date: "Nov 30, 2025",
    nodes: "1 node",
    utility: null,
    nodeColors: ["#888", "#888"],
  },
  {
    title: "New Workflow",
    user: "mikhail-kulak",
    date: "Nov 27, 2025",
    nodes: "1 structure model",
    utility: "1 viewer",
    nodeColors: ["#888", "#00aaff", "#888"],
  },
  {
    title: "ProGen2 Test",
    user: "zetsy",
    date: "Nov 26, 2025",
    nodes: "2 viewers",
    utility: "1 sequence model",
    extra: "1 utility",
    nodeColors: ["#888", "#00ff88", "#ff00ff", "#ff00ff"],
    hasOutputs: true,
  },
];

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="h-auto md:h-[500px] overflow-hidden py-8 md:py-0">
        <div className="max-w-[1000px] mx-auto px-4 md:px-8 h-full flex items-center">
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8">
            <h1 className="text-2xl md:text-4xl font-black tracking-wide text-center md:text-left">
              WELCOME TO EXONIC
            </h1>
            <div className="w-full md:w-[500px] h-[250px] md:h-[350px]">
              <img
                src={proteinImage}
                alt="Protein structure"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workflows Section */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 pb-16">
        {/* Caption text */}
        <div className="text-right mb-4 hidden md:block">
          <span className="text-[#4eeaaa] text-[0.65rem] tracking-[0.1em] font-bold uppercase">
            REDUCED STRUCTURE OF CYTOCHROME C3 FROM DESULFOVIBRIO DESULFURICANS ATCC 27774 AT PH 7.6
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Explore</h2>
            <p className="text-gray-400 text-sm md:text-base">Browse public workflows.</p>
          </div>
          <button className="bg-transparent border border-gray-600 px-4 md:px-6 py-2 md:py-3 rounded-lg font-bold text-sm transition-all hover:bg-[#c4ff00]/10">
            New Workflow
          </button>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search name, creator"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-[350px] bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-sm text-gray-400 placeholder:text-gray-600 focus:outline-none focus:border-[#3a3a3a]"
          />
        </div>

        {/* Workflow Cards */}
        <div className="flex flex-col gap-4">
          {mockWorkflows.map((workflow, index) => (
            <div
              key={index}
              className="bg-transparent border border-[#2a2a2a] rounded-xl p-4 md:p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
            >
              {/* Left - Title and User */}
              <div className="w-full md:w-[180px]">
                <h3 className="font-bold text-base mb-2">{workflow.title}</h3>
                <span className="inline-block bg-[#33508260] border border-[#2f577f] px-3 py-1 rounded-full text-xs mb-1">
                  {workflow.user}
                </span>
                <p className="text-gray-500 text-xs">{workflow.date}</p>
              </div>

              {/* Node Visualization - Hidden on mobile */}
              <div className="hidden md:flex w-[150px] h-[80px] items-center justify-center">
                <svg viewBox="0 0 120 80" className="w-full h-full">
                  {/* Draw lines first */}
                  {workflow.nodeColors.length >= 3 && (
                    <>
                      <line x1="40" y1="30" x2="60" y2="50" stroke="#444" strokeWidth="1" />
                      <line x1="60" y1="50" x2="80" y2="30" stroke="#444" strokeWidth="1" />
                      {workflow.nodeColors.length >= 4 && (
                        <>
                          <line x1="60" y1="50" x2="60" y2="70" stroke="#444" strokeWidth="1" />
                          <line x1="80" y1="30" x2="100" y2="50" stroke="#444" strokeWidth="1" />
                        </>
                      )}
                      {workflow.nodeColors.length >= 5 && (
                        <line x1="100" y1="50" x2="100" y2="70" stroke="#444" strokeWidth="1" />
                      )}
                    </>
                  )}
                  {/* Draw nodes */}
                  {workflow.nodeColors.map((color, i) => {
                    const positions = [
                      { x: 40, y: 30 },
                      { x: 60, y: 50 },
                      { x: 80, y: 30 },
                      { x: 100, y: 50 },
                      { x: 100, y: 70 },
                    ];
                    const pos = positions[i] || { x: 40 + i * 20, y: 40 };
                    return (
                      <circle
                        key={i}
                        cx={pos.x}
                        cy={pos.y}
                        r="4"
                        fill={color}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Stats */}
              <div className="bg-[#1a1a1a] rounded-lg px-4 py-3 w-full md:w-[160px]">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-1 h-4 bg-[#c4ff00] rounded"></span>
                  <span className="text-gray-300">{workflow.nodes}</span>
                </div>
                {workflow.utility && (
                  <div className="flex items-center gap-2 text-xs mt-1">
                    <span className="w-1 h-4 bg-[#00ff88] rounded"></span>
                    <span className="text-gray-300">{workflow.utility}</span>
                  </div>
                )}
                {workflow.extra && (
                  <div className="flex items-center gap-2 text-xs mt-1">
                    <span className="w-1 h-4 bg-[#ff00ff] rounded"></span>
                    <span className="text-gray-300">{workflow.extra}</span>
                  </div>
                )}
              </div>

              {/* Outputs (if any) - Hidden on mobile */}
              <div className="hidden md:flex flex-1 items-center gap-4">
                {workflow.hasOutputs ? (
                  <div className="bg-[#2a2a2a] rounded-lg px-4 py-2 flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 border border-gray-500 px-2 py-1 rounded">OUTPUTS</span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                      text
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                      text
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-600 text-2xl">—</span>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button className="bg-[#c4ff00] text-black px-4 md:px-6 py-2 rounded-lg font-bold text-sm transition-all hover:bg-[#d4ff40]">
                  Open
                </button>
                <button className="bg-[#2a2a2a] text-white px-3 py-2 rounded-lg text-sm transition-all hover:bg-[#3a3a3a]">
                  •••
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Explore;

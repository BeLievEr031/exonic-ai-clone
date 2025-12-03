import { useState } from "react";
import CountdownTimer from "../components/CountdownTimer";
import runningNodesVideo from "../assets/running-nodes.mp4";
import rotateDnaVideo from "../assets/rotate-dna.mp4";

// Mock data for submissions
const mockSubmissions = [
  {
    date: "11/10/2025",
    user: "russell-fenton",
    hepg2: 45.185,
    k562: 0.346,
    sknsh: 0.457,
    similarDna: -0.29,
    final: 44.783,
  },
  {
    date: "11/23/2025",
    user: "ben-s",
    hepg2: 41.893,
    k562: -0.513,
    sknsh: 1.115,
    similarDna: -0.344,
    final: 41.592,
  },
  {
    date: "11/10/2025",
    user: "mia-ye",
    hepg2: 38.63,
    k562: 0.331,
    sknsh: -0.053,
    similarDna: 0.049,
    final: 38.491,
  },
  {
    date: "11/11/2025",
    user: "rajat-agarwal",
    hepg2: 40.451,
    k562: 1.879,
    sknsh: 3.054,
    similarDna: -0.649,
    final: 37.984,
  },
  {
    date: "11/25/2025",
    user: "shaurya-m",
    hepg2: 31.614,
    k562: 1.8,
    sknsh: 2.087,
    similarDna: 1.104,
    final: 29.67,
  },
  {
    date: "11/10/2025",
    user: "karol-bisaga",
    hepg2: 29.155,
    k562: 1.051,
    sknsh: 0.888,
    similarDna: -0.777,
    final: 28.186,
  },
  {
    date: "11/3/2025",
    user: "zetsy",
    hepg2: 27.07,
    k562: -0.045,
    sknsh: -0.076,
    similarDna: 0.319,
    final: 27.131,
  },
  {
    date: "11/5/2025",
    user: "karol-bisaga",
    hepg2: 26.181,
    k562: 0.095,
    sknsh: 0.219,
    similarDna: 0.71,
    final: 26.024,
  },
  {
    date: "11/10/2025",
    user: "russell-fenton",
    hepg2: 23.881,
    k562: -0.123,
    sknsh: -0.121,
    similarDna: -0.668,
    final: 24.003,
  },
  {
    date: "11/29/2025",
    user: "nelson-martins",
    hepg2: 23.41,
    k562: 0.275,
    sknsh: -0.756,
    similarDna: -1.461,
    final: 23.651,
  },
  {
    date: "11/3/2025",
    user: "ben",
    hepg2: 22.574,
    k562: 0.896,
    sknsh: -0.85,
    similarDna: 0.319,
    final: 22.55,
  },
  {
    date: "11/3/2025",
    user: "zetsy",
    hepg2: 22.448,
    k562: -0.035,
    sknsh: -0.107,
    similarDna: 0.44,
    final: 22.519,
  },
];

const resources = [
  { title: "Super Quick Start", level: "beginner" },
  {
    title: "Intermediate - Transcription Factors",
    level: "intermediate",
  },
  { title: "Advanced - The Evo 2 Play", level: "advanced" },
];

const Compete = () => {
  const [dnaInput, setDnaInput] = useState("");
  const [mySubmissions] = useState<typeof mockSubmissions>([]);

  // Target date 42 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 42);

  return (
    <div className="max-w-[1000px] mx-auto p-4 md:p-8">
      {/* Tournament Header */}
      <section className="text-center py-8 md:py-12">
        <h1 className="text-xl md:text-[2.4rem] font-bold tracking-tight bg-gradient-to-b from-[#6b9fff] to-[#4a7ae0] bg-clip-text text-transparent">
          TOURNAMENT 1: GENE THERAPY FOR LIVER CANCER
        </h1>
      </section>

      {/* Design DNA Section */}
      <section className="py-8 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-xl md:text-[2rem] font-bold mb-4 md:mb-6">DESIGN DNA</h2>
            <p className="leading-[1.8] font-bold text-sm md:text-base">
              Synthetic enhancers are short DNA strands that only
              'turn on' in the target cell. Design synthetic enhancers
              for liver cancer (HepG2). Make real contributions to
              gene therapy.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden order-1 md:order-2">
            <video
              src={rotateDnaVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Open to Everyone Section */}
      <section className="py-8 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="rounded-xl overflow-hidden">
            <video
              src={runningNodesVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto rounded-xl"
            />
          </div>
          <div>
            <h2 className="text-xl md:text-[2rem] font-bold mb-4 md:mb-6">
              OPEN TO EVERYONE
            </h2>
            <p className="font-bold leading-[1.8] text-sm md:text-base">
              Outsmart the experts. Coding is optional. Can you design
              the most powerful synthetic enhancer in history?
            </p>
          </div>
        </div>
      </section>

      {/* Further Reading */}
      <section className="py-8 border-t border-[#2a2a2a]">
        <h3 className="text-base font-bold mb-4">Further Reading:</h3>
        <p className="text-gray-400 mb-4 text-sm md:text-base">
          <strong className="text-gray-400">
            Synthetic enhancers
          </strong>{" "}
          are short pieces of DNA that control where a drug turns on
          in the body.
        </p>
        <button className="bg-[#1a1a1a] text-white px-6 py-2 rounded-full text-sm border font-bold border-[#2a2a2a] transition-all hover:bg-[#141414]">
          See more
        </button>
      </section>

      {/* Resources Section */}
      <section className="py-8 md:py-16">
        <h2 className="text-xl font-bold mb-8">Resources</h2>
        <div className="flex flex-col items-center gap-8">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4 md:gap-8 items-center w-full"
            >
              <div className="w-full md:w-[300px]">
                <div className="aspect-video bg-[#141414] rounded-xl flex items-center justify-center border border-[#2a2a2a]">
                  <div className="w-[60px] h-[60px] bg-white/10 rounded-full flex items-center justify-center text-2xl cursor-pointer transition-all hover:bg-white/20 hover:scale-110">
                    ▶
                  </div>
                </div>
              </div>
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 text-center w-full md:w-[400px]">
                <div className="">
                  <svg
                    viewBox="0 0 100 80"
                    className="w-[100px] h-20 mx-auto"
                  >
                    <circle cx="50" cy="10" r="4" fill="#666" />
                    <circle cx="30" cy="40" r="4" fill="#666" />
                    <circle cx="70" cy="40" r="4" fill="#666" />
                    <circle
                      cx="20"
                      cy="70"
                      r="4"
                      fill={index === 2 ? "#ff4444" : "#666"}
                    />
                    <circle
                      cx="50"
                      cy="70"
                      r="4"
                      fill={index === 2 ? "#00ff88" : "#666"}
                    />
                    <circle cx="80" cy="70" r="4" fill="#ffaa00" />
                    <line
                      x1="50"
                      y1="14"
                      x2="30"
                      y2="36"
                      stroke="#444"
                      strokeWidth="1"
                    />
                    <line
                      x1="50"
                      y1="14"
                      x2="70"
                      y2="36"
                      stroke="#444"
                      strokeWidth="1"
                    />
                    <line
                      x1="30"
                      y1="44"
                      x2="20"
                      y2="66"
                      stroke="#444"
                      strokeWidth="1"
                    />
                    <line
                      x1="30"
                      y1="44"
                      x2="50"
                      y2="66"
                      stroke="#444"
                      strokeWidth="1"
                    />
                    <line
                      x1="70"
                      y1="44"
                      x2="50"
                      y2="66"
                      stroke="#444"
                      strokeWidth="1"
                    />
                    <line
                      x1="70"
                      y1="44"
                      x2="80"
                      y2="66"
                      stroke="#444"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                <h4 className="text-base font-semibold mb-4">
                  {resource.title}
                </h4>
                <button className="bg-blue-500 text-white px-6 py-3 rounded-lg text-sm font-medium transition-all hover:bg-blue-600">
                  Start in Studio
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Submissions */}
      <section className="py-8 md:py-16">
        <h2 className="text-xl font-bold mb-8">
          Community Submissions
        </h2>
        <div className="flex flex-col items-center gap-8">
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4 md:gap-8 items-center w-full">
            <div className="w-full md:w-[300px]">
              <div className="aspect-video bg-[#141414] rounded-xl flex items-center justify-center border border-[#2a2a2a]">
                <div className="w-[60px] h-[60px] bg-white/10 rounded-full flex items-center justify-center text-2xl cursor-pointer transition-all hover:bg-white/20 hover:scale-110">
                  ▶
                </div>
              </div>
            </div>
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 text-center w-full md:w-[400px]">
              <div className="">
                <svg
                  viewBox="0 0 100 80"
                  className="w-[100px] h-20 mx-auto"
                >
                  <circle cx="50" cy="10" r="4" fill="#666" />
                  <circle cx="30" cy="40" r="4" fill="#ff4444" />
                  <circle cx="70" cy="40" r="4" fill="#00ff88" />
                  <circle cx="50" cy="70" r="4" fill="#ffaa00" />
                  <line
                    x1="50"
                    y1="14"
                    x2="30"
                    y2="36"
                    stroke="#444"
                    strokeWidth="1"
                  />
                  <line
                    x1="50"
                    y1="14"
                    x2="70"
                    y2="36"
                    stroke="#444"
                    strokeWidth="1"
                  />
                  <line
                    x1="30"
                    y1="44"
                    x2="50"
                    y2="66"
                    stroke="#444"
                    strokeWidth="1"
                  />
                  <line
                    x1="70"
                    y1="44"
                    x2="50"
                    y2="66"
                    stroke="#444"
                    strokeWidth="1"
                  />
                </svg>
              </div>
              <h4 className="text-base font-semibold mb-4">
                Advanced - The Evo 2 Play
              </h4>
              <button className="bg-blue-500 text-white px-6 py-3 rounded-lg text-sm font-medium transition-all hover:bg-blue-600">
                Start in Studio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Submit DNA Section */}
      <section className="py-8 md:py-16">
        <h2 className="text-xl md:text-2xl font-bold mb-6">Submit DNA</h2>
        <div className="flex items-center justify-center">
          <div className="w-full md:w-[90%] bg-[#1a1a1a79] border border-[#2a2a2a] rounded-xl p-4 md:p-6">
            <textarea
              className="w-full min-h-[100px] bg-transparent border border-[#2a2a2a] rounded-lg p-4 text-white font-mono text-sm resize-y placeholder:text-gray-500"
              placeholder="ATGC... (exactly 200 base pairs)"
              value={dnaInput}
              onChange={(e) => setDnaInput(e.target.value)}
              maxLength={200}
            />
            <div className="flex justify-between mt-3 text-sm font-bold text-gray-400">
              <span>Paste your DNA here!</span>
              <span>{dnaInput.length}/200</span>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center font-bold gap-4 mt-4">
              <button className="bg-[#141414] text-white px-8 py-3 rounded-lg text-sm font-medium border border-[#2a2a2a] transition-all hover:bg-[#333]">
                Submit
              </button>
              <span className="text-gray-400 text-sm">0/3 used</span>
            </div>
          </div>
        </div>
      </section>

      {/* My Submissions */}
      <section className="py-8 font-bold">
        <h2 className="text-xl md:text-2xl font-bold mb-6">My Submissions</h2>
        <div className="overflow-x-auto">
          <div className="min-w-[600px] border border-[#2a2a2a] rounded-lg overflow-hidden">
            <div className="grid grid-cols-7 p-4 bg-[#3a3a3a] text-xs font-bold tracking-[0.05em] text-gray-400">
              <span>DATE</span>
              <span>HEPG2</span>
              <span>K562</span>
              <span>SK-N-SH</span>
              <span>SIMILAR DNA</span>
              <span>FINAL</span>
              <span>ACTION</span>
            </div>
            {mySubmissions.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                No submissions yet.
              </div>
            ) : (
              mySubmissions.map((sub, i) => (
                <div
                  key={i}
                  className="grid grid-cols-7 p-4 border-t border-[#2a2a2a] text-sm items-center hover:bg-white/[0.02]"
                >
                  <span>{sub.date}</span>
                  <span>{sub.hepg2}</span>
                  <span>{sub.k562}</span>
                  <span>{sub.sknsh}</span>
                  <span>{sub.similarDna}</span>
                  <span className="text-blue-300 font-medium">
                    {sub.final}
                  </span>
                  <span>-</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Reward Section */}
      <section className="text-center py-8 md:py-16 font-bold">
        <span className="block text-sm tracking-[0.15em] text-gray-400">
          Reward:
        </span>
        <span className="block text-[2rem] md:text-[3rem] font-bold bg-gradient-to-b from-[#c4a0ff] to-[#8b5cf6] bg-clip-text text-transparent">
          $5,000
        </span>
        <a
          href="#"
          className="text-gray-500 underline text-sm hover:text-blue-400"
        >
          Read more about the prize.
        </a>
      </section>

      {/* Countdown and Leaderboard */}
      <section className="py-8 md:py-16 font-bold">
        <div className="text-center mb-12">
          <span className="block text-xs tracking-[0.15em] text-gray-400 mb-4">
            SUBMISSIONS CLOSE IN
          </span>
          <CountdownTimer targetDate={targetDate} />
        </div>

        <h2 className="text-center text-xl md:text-2xl font-bold mb-8">
          All Submissions
        </h2>
        <div className="overflow-x-auto">
          <div className="min-w-[700px] border border-[#2a2a2a] rounded-lg overflow-hidden">
            <div className="grid grid-cols-7 p-4 bg-[#3a3a3a] text-xs font-bold tracking-[0.05em] text-gray-400">
              <span>DATE</span>
              <span>USER</span>
              <span>HEPG2</span>
              <span>K562</span>
              <span>SK-N-SH</span>
              <span>SIMILAR DNA</span>
              <span>FINAL</span>
            </div>
            {mockSubmissions.map((sub, i) => (
              <div
                key={i}
                className="grid grid-cols-7 p-4 border-t border-[#2a2a2a] text-sm items-center hover:bg-white/[0.02]"
              >
                <span>{sub.date}</span>
                <span className="bg-[#33508260] border border-[#2f577f] px-2 md:px-3 py-1 rounded-full text-xs inline-block w-fit">
                  {sub.user}
                </span>
                <span>{sub.hepg2.toFixed(3)}</span>
                <span>{sub.k562.toFixed(3)}</span>
                <span>{sub.sknsh.toFixed(3)}</span>
                <span>{sub.similarDna.toFixed(3)}</span>
                <span className="text-blue-300 font-medium">
                  {sub.final.toFixed(3)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Compete;

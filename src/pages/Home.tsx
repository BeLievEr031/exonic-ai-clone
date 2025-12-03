import { Link } from 'react-router-dom';
import CountdownTimer from '../components/CountdownTimer';

const Home = () => {
  // Set target date to 42 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 42);

  return (
    <div className="min-h-[calc(100vh-70px)] md:h-[calc(100vh-70px)] overflow-hidden px-4 md:px-0">
      <div className="h-full flex items-center justify-center relative overflow-hidden py-8 md:py-0">

        {/* Content */}
        <div className="relative z-10 text-center flex flex-col items-center gap-6 md:gap-[2.1rem]">
          {/* YC Badge */}
          <div className="inline-flex items-center gap-2 bg-transparent border border-white font-bold px-3 py-[0.35rem] rounded-full text-xs">
            <span className="bg-[#ff6600] text-white w-4 h-4 rounded flex items-center justify-center font-bold text-xs">Y</span>
            <span>Backed by Y Combinator</span>
          </div>

          {/* Title */}
          <h1 className="text-[2.5rem] md:text-[3.5rem] font-bold tracking-[0.2em] md:tracking-[0.3em] ml-[0.3em] md:ml-[0.5em] bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            EXONIC
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl font-bold leading-[1.3] text-white">
            Fight cancer with AI.<br />
            Tested in living cells.
          </p>

          {/* Reward */}
          <div className="flex flex-col items-center gap-0 mt-0">
            <span className="text-[0.80rem] font-black tracking-[0.1em] text-gray-400">REWARD:</span>
            <span className="text-[2rem] md:text-[2.5rem] font-black bg-gradient-to-b from-[#c4a0ff] to-[#8b5cf6] bg-clip-text text-transparent">$5,000</span>
          </div>

          {/* Countdown */}
          <div className="flex flex-col items-center gap-[0.15rem] mt-0">
            <span className="text-[0.80rem] font-bold tracking-[0em]">SUBMISSIONS CLOSE IN</span>
            <CountdownTimer targetDate={targetDate} />
          </div>

          {/* CTA Button */}
          <Link
            to="/compete"
            className="mt-[0.15rem] px-8 md:px-10 py-[0.7rem] tracking-[01px] bg-transparent from-[#4a4a4a] to-[#2a2a2a] border border-[#6c6b6b] rounded-full text-white text-base md:text-[1.1rem] font-bold tracking-[0.15em] transition-all duration-300 hover:from-[#5a5a5a] hover:to-[#3a3a3a] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] no-underline"
          >
            LEARN MORE
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

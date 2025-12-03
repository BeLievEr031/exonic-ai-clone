import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = targetDate.getTime() - new Date().getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  return (
    <div className="flex items-center justify-center gap-[0.15rem]">
      <div className="flex flex-col items-center min-w-[45px]">
        <span className="text-[1.75rem] font-bold text-gray-400 leading-none">{formatNumber(timeLeft.days)}</span>
        <span className="text-[0.5rem] font-bold text-gray-400 tracking-[0.1em] mt-1">DAYS</span>
      </div>
      <span className="text-[1.25rem] text-gray-400 font-bold mb-[0.6rem]">:</span>
      <div className="flex flex-col items-center min-w-[45px]">
        <span className="text-[1.75rem] font-bold text-gray-400 leading-none">{formatNumber(timeLeft.hours)}</span>
        <span className="text-[0.5rem] font-bold text-gray-400 tracking-[0.1em] mt-1">HOURS</span>
      </div>
      <span className="text-[1.25rem] text-gray-400 font-bold mb-[0.6rem]">:</span>
      <div className="flex flex-col items-center min-w-[45px]">
        <span className="text-[1.75rem] font-bold text-gray-400 leading-none">{formatNumber(timeLeft.minutes)}</span>
        <span className="text-[0.5rem] font-bold text-gray-400 tracking-[0.1em] mt-1">MINUTES</span>
      </div>
      <span className="text-[1.25rem] text-gray-400 font-bold mb-[0.6rem]">:</span>
      <div className="flex flex-col items-center min-w-[45px]">
        <span className="text-[1.75rem] font-bold text-gray-400 leading-none">{formatNumber(timeLeft.seconds)}</span>
        <span className="text-[0.5rem] font-bold text-gray-400 tracking-[0.1em] mt-1">SECONDS</span>
      </div>
    </div>
  );
};

export default CountdownTimer;

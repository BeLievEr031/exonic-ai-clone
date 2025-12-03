const mediaArticles = [
  {
    title: "Designing Best in Class cis-Regulatory Elements in HepG2",
    date: "10/29/2025",
    description: "Exonic generates state-of-the-art tissue specific HepG2 CREs.",
  },
];

const Media = () => {
  return (
    <div className="max-w-[900px] mx-auto px-4 md:px-8 py-8 md:py-16">
      <h1 className="text-3xl md:text-5xl font-black text-center mb-4 tracking-[0.1em] md:tracking-[0.2em]">MEDIA</h1>

      {/* Divider line */}
      <div className="w-full h-[1px] bg-gray-700 mb-8 md:mb-12"></div>

      {/* Articles */}
      <div className="flex flex-col gap-6">
        {mediaArticles.map((article, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl md:rounded-2xl p-4 md:p-8"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <h2 className="text-base md:text-xl font-bold">{article.title}</h2>
              <span className="text-gray-400 text-xs md:text-sm">{article.date}</span>
            </div>
            <p className="text-gray-400 italic text-sm md:text-base mb-4">{article.description}</p>
            <a href="#" className="text-blue-400 underline text-sm hover:text-blue-300">
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Media;

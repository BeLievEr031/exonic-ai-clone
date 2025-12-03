const jobs = [
  {
    title: "Lead Product Engineer",
    subtitle: "Design the user experience: from games to professional design tools.",
    description: `Build the front end for the next generation of drug discovery. From video games to expert tools, you will transform science into an ecosystem of captivating products. Your tools will be used by millions around the world to discover breakthrough therapeutics.

We're looking for a flexible and creative senior front end engineer. Experience in game design is a plus. You operate independently, move fast, and thrive in open-ended, uncertain, and high-stakes environments.`,
  },
  {
    title: "Senior Machine Learning Research Engineer",
    subtitle: "Research, build, and scale the AI brains of Exonic.",
    description: `You will execute the intelligence layers that power Exonic: advance scientific machine learning, pioneer biological prompting, scale inference to millions, and help perfect new forms of AI-powered scientific games. Help define the next generation of biological AI.

We're looking for deep experience in applied machine learning, with a strong foundation in research, model pipelines, and scalable ML infrastructure. You operate independently, move fast, and thrive in open-ended, uncertain, and high-stakes environments.`,
  },
];

const Careers = () => {
  return (
    <div className="max-w-[800px] mx-auto px-4 md:px-8 py-8 md:py-16">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">Join Exonic</h1>
      <p className="text-gray-400 text-sm md:text-base mb-6 md:mb-8">
        Help build the most disruptive drug discovery company in the world.
      </p>

      <p className="text-blue-400 mb-8 md:mb-12">San Francisco</p>

      {/* Job listings */}
      <div className="flex flex-col gap-8 md:gap-12">
        {jobs.map((job, index) => (
          <div key={index}>
            <h2 className="text-xl md:text-2xl font-bold mb-2">{job.title}</h2>
            <p className="text-gray-400 italic text-sm md:text-base mb-4">{job.subtitle}</p>
            <div className="text-gray-300 whitespace-pre-line leading-relaxed text-sm md:text-base">
              {job.description}
            </div>
          </div>
        ))}
      </div>

      {/* Apply section */}
      <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-[#2a2a2a]">
        <p className="text-gray-400 text-sm md:text-base">
          To apply, reach out to{" "}
          <a href="mailto:join@exonic.bio" className="text-blue-400 hover:underline">
            join@exonic.bio
          </a>
        </p>
      </div>
    </div>
  );
};

export default Careers;

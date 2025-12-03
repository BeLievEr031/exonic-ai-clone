const teamMembers = [
  {
    name: "Ben Brimacombe",
    role: "Founder & CEO",
    description: "Co-Founder of Free2Grow. CS and Math at Columbia.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Mikhail Kulak",
    role: "Founding Chief Science Officer",
    description: "Former Professor of Molecular Biology at University of Iowa.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Nakul Verma",
    role: "Founding Head of AI",
    description: "Professor at Columbia, Director of MS Data Science Program.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Anna Marie Wagner",
    role: "Scientific Advisor",
    description: "Former Head of AI at Ginkgo Bioworks.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Eric Nguyen",
    role: "Scientific Advisor",
    description: "First author of Evo (cover of Science). DeepMind.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  },
];

const Team = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-4 md:px-8 py-8 md:py-16">
      <h1 className="text-3xl md:text-5xl font-black text-center mb-8 md:mb-16 tracking-wide">OUR TEAM</h1>

      {/* First row - 3 members */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-16">
        {teamMembers.slice(0, 3).map((member, index) => (
          <div key={index} className="text-center">
            <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 rounded-full overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2">{member.name}</h3>
            <p className="text-gray-400 text-xs md:text-sm mb-2">{member.role}</p>
            <p className="text-gray-500 text-xs md:text-sm">{member.description}</p>
          </div>
        ))}
      </div>

      {/* Second row - 2 members centered */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-24 max-w-[500px] mx-auto">
        {teamMembers.slice(3).map((member, index) => (
          <div key={index} className="text-center">
            <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 rounded-full overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2">{member.name}</h3>
            <p className="text-gray-400 text-xs md:text-sm mb-2">{member.role}</p>
            <p className="text-gray-500 text-xs md:text-sm">{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;

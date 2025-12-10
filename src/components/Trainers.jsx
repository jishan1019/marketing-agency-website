function Trainers() {
  const trainers = [
    {
      name: "Sarah Johnson",
      specialty: "Strength & Conditioning",
      experience: "8 years",
      certifications: "NASM-CPT, CSCS",
      image: "bg-gradient-to-br from-red-400 to-pink-400"
    },
    {
      name: "Mike Chen",
      specialty: "CrossFit & HIIT",
      experience: "10 years",
      certifications: "CrossFit Level 3, NASM-CPT",
      image: "bg-gradient-to-br from-blue-400 to-cyan-400"
    },
    {
      name: "Emma Davis",
      specialty: "Yoga & Pilates",
      experience: "6 years",
      certifications: "RYT-500, PMA-CPT",
      image: "bg-gradient-to-br from-purple-400 to-pink-400"
    },
    {
      name: "James Wilson",
      specialty: "Sports Performance",
      experience: "12 years",
      certifications: "CSCS, USAW",
      image: "bg-gradient-to-br from-orange-400 to-red-400"
    }
  ];

  return (
    <section id="trainers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Trainers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expert coaches dedicated to helping you reach your potential
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
            >
              <div className={`h-64 ${trainer.image} flex items-center justify-center`}>
                <svg className="w-24 h-24 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {trainer.name}
                </h3>
                <p className="text-red-600 font-semibold mb-3">
                  {trainer.specialty}
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {trainer.experience} experience
                  </p>
                  <p className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    {trainer.certifications}
                  </p>
                </div>
                <button className="w-full mt-4 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-600 hover:text-white transition-all duration-200">
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trainers;

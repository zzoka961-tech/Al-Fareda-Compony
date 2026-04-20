export default function Projects() {
const videos = [
  "5RKo6vlYv9I",
  "CILM_erUt6s",
  "57QWlKMKyLo",
  "lEDe1qsrsGY",
  "k71s9lTZ0B0",
  "rYRZS7ue8VY",
  "zgrUiew4PyA",
  "CTwhwcL_DQg",
  "5S2I5fy8QG8",
  "MGxsdR8G2Xo",
  "pGOAhwrt12I",
  "s7V3UdrByvY",
  "K9prqncYYr0",
  "_atw-MeteWs",
  "M65VXwvY3E8",
  "XBAAC5dMgYo",
];

  return (
    <section className="py-20 text-center">
      
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        أعمالنا
      </h2>

      <p className="text-gray-600 mb-10 max-w-xl mx-auto">
        نماذج من أعمالنا في التشطيب والبناء والتطوير العقاري
      </p>

      {/* Videos Grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-16">

        {videos.map((id, i) => (
          <div key={i} className="shadow-lg rounded-xl overflow-hidden hover:scale-105 transition duration-300">

            {/* Video */}
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${id}`}
                className="w-full h-full"
                allowFullScreen
              ></iframe>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}
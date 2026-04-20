export default function Proj() {
const videos = [
    "bEnsy7lkyUM",
  "kvxEVolph3M",
  "3FETc9LXxkQ",
  "6YbAODsF1hA",
  "0mZIkul2eNk",
];
  return (
    <section className="py-20 text-center">
      
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
       جزء من اعمالنا ف العقارات والتشطيبات
      </h2>
      <p className="text-gray-600 mb-10 max-w-xl mx-auto">
       من ارض الواقع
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
import CurvedLoop from "../CurvedLoop";

export default function About() {
  return (
    <section className="py-24  text-black">
      <h1 className="text-3xl font-bold mb-20 text-center">عن الشركة</h1>
      <div className="w-full px-6 md:px-20 grid md:grid-cols-2 gap-16 items-center">
        
        {/* TEXT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-snug text-center">
            نبني المستقبل بخبرة وجودة
          </h2>

          <p className="text-gray-900 mb-6 leading-relaxed">
            نحن شركة متخصصة في التطوير العقاري وأعمال المقاولات، نقدم حلول متكاملة
            تشمل البناء، التشطيب، والتصميم الداخلي وفق أعلى معايير الجودة.
          </p>

          <p className="text-gray-900 mb-8 leading-relaxed text-center">
            نعتمد على فريق عمل محترف وخبرة تمتد لسنوات في تنفيذ المشاريع السكنية
            والتجارية، مع الالتزام بالمواعيد والدقة في كل تفصيلة.
          </p>

          {/* نقاط قوة */}
          <div className="space-y-3 text-center">
            <p>✔️ تنفيذ عالي الجودة</p>
            <p>✔️ التزام بالمواعيد</p>
            <p>✔️ أسعار تنافسية</p>
          </div>

          {/* Stats */}
          <div className="flex justify-center items-center gap-10 mt-10 flex-wrap">

  <div className="text-center">
    <h3 className="text-3xl font-bold text-yellow-500">150+</h3>
    <p className="text-gray-400 text-sm">مشروع</p>
  </div>

  <div className="text-center">
    <h3 className="text-3xl font-bold text-yellow-500">12+</h3>
    <p className="text-gray-400 text-sm">سنين خبرة</p>
  </div>

  <div className="text-center">
    <h3 className="text-3xl font-bold text-yellow-500">80+</h3>
    <p className="text-gray-400 text-sm">عميل</p>
  </div>

</div>
        </div>

        {/* IMAGES */}
        <div className="relative flex justify-center">
          
          <img
            src="WhatsApp Image 2026-04-18 at 9.30.00 PM.jpeg"
            className="w-72 h-96 object-cover rounded-2xl shadow-2xl"
          />

          <img
            src="WhatsApp Image 2026-04-18 at 9.39.28 PM.jpeg"
            className="w-52 h-72 object-cover rounded-2xl shadow-2xl absolute -bottom-12 -right-10 border-4 border-gray-900"
          />

        </div>

      </div>
              <CurvedLoop
        marqueeText="شركه الفريده للتطوير العقاري والبناء ✦ العنوان:راس الحكمه  ✦"
        speed={2}
        curveAmount={300}
        direction="right"
        interactive={true}
        className="fill-yellow-400"
      />

    </section>
  );
}
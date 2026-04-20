"use client"
import CurvedLoop from "../CurvedLoop";

export default function Services() {
  const services = [
    {
      title: "تشطيب شقق",
      desc: "تشطيب كامل من المحارة إلى التسليم النهائي بأعلى جودة.",
    },
    {
      title: "بناء وتشطيب فيلات",
      desc: "تنفيذ متكامل للفيلات وفق أحدث المعايير الهندسية.",
    },
    {
      title: "بناء عمارات سكنية",
      desc: "تنفيذ مشاريع العمارات السكنية بالكامل من الأساسات إلى التسليم.",
    },
    {
      title: "تنفيذ كومبوندات",
      desc: "إنشاء وتطوير مشاريع سكنية متكاملة بمواصفات عالية الجودة.",
    },
    {
      title: "تصميم وديكور داخلي",
      desc: "تصميمات مودرن وكلاسيك تناسب جميع الأذواق.",
    },
    {
      title: "صيانة وترميم",
      desc: "إعادة تأهيل المباني القديمة وتحسين كفاءتها.",
    },
  ];

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        خدماتنا
      </h2>

      <p className="text-gray-600 mb-10 max-w-xl mx-auto">
        نقدم حلول متكاملة في مجال المقاولات والبناء، بدءًا من التصميم وحتى التسليم النهائي.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-20">
        {services.map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition duration-300"
          >
            <h3 className="text-xl font-bold mb-3 text-yellow-500">
              {item.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}


      </div>
            <CurvedLoop
        marqueeText="تشطيبات ✦ ديكورات ✦ جودة ✦ احتراف ✦"
        speed={2}
        curveAmount={300}
        direction="right"
        interactive={true}
        className="fill-yellow-400"
      />

    
    </section>
  );
}
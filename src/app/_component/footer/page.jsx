import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { RiMessengerLine } from "react-icons/ri";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-cover bg-center text-white relative"
      style={{
        backgroundImage:
          "url('/d48bb1dc-477b-4376-9f46-426cf0316bbd.png')",
      }}
    >
      {/* Overlay */}
      <div className="bg-yellow-700/70">

        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">

          {/* Logo / Title */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-center">
              شركة الفريدة للمقاولات والتطوير العقاري
            </h2>
            <p className="text-gray-300 text-center">
              نقدم أفضل خدمات التشطيب والديكور بأعلى جودة.
            </p>
          </div>

          {/* Quick Links */}
          <div className="">
            <h3 className="text-xl mb-4 text-center">روابط سريعة</h3>
            <ul className="space-y-2 text-gray-300 text-center">
              <li><Link href="/" className="hover:text-blue-400">الرئيسية</Link></li>
              <li><Link href="/projects" className="hover:text-blue-400">المشاريع</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400">تواصل</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl mb-4 text-center">تواصل معنا</h3>

            <div className="flex gap-4 justify-center">

              <Link href="#" target="_blank"
                className="bg-blue-600 p-3 rounded-full hover:scale-110 transition">
                <FaFacebook />
              </Link>

              <Link href="#" target="_blank"
                className="bg-green-500 p-3 rounded-full hover:scale-110 transition">
                <FaWhatsapp />
              </Link>

              <Link href="#" target="_blank"
                className="bg-blue-400 p-3 rounded-full hover:scale-110 transition">
                <RiMessengerLine />
              </Link>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center border-t border-gray-700 py-4 text-white">
          © 2026 جميع الحقوق محفوظة
        </div>

      </div>
    </footer>
  );
}
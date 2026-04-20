import { MdOutlineEmail } from 'react-icons/md'
import { RiMessengerLine } from 'react-icons/ri'
import { BsWhatsapp } from 'react-icons/bs'
import Link from 'next/link'

export default function Contact() {

  const engineer1 = [
    {
      id: 1,
      icon: <MdOutlineEmail />,
      title: "WhatsApp1",
      info: "01033658876",
      link: "https://api.whatsapp.com/send?phone=201033658876",
    },
    {
      id: 2,
      icon: <RiMessengerLine />,
      title: "Messenger",
      info: "Eng.hesham 1",
      link: "https://www.facebook.com/share/1GqQ9MTSs2/",
    },
    {
      id: 3,
      icon: <BsWhatsapp />,
      title: "WhatsApp2",
      info: "01044845845",
      link: "https://api.whatsapp.com/send?phone=201044845845",
    }
  ]

  const engineer2 = [
{
      id: 1,
      icon: <BsWhatsapp />,
      title: "WhatsApp1",
      info: "+201095969990",
      link: "https://api.whatsapp.com/send?phone=201095969990",
    },
    {
      id: 2,
      icon: <RiMessengerLine />,
      title: "Messenger",
      info: "Eng.abdelfatah",
      link: "https://www.facebook.com/share/18N7TRbEeq/",
    },
    {
      id: 3,
      icon: <BsWhatsapp />,
      title: "WhatsApp2",
      info: "+201007270868",
      link: "https://api.whatsapp.com/send?phone=201007270868",
    }
  ]

  return (
    <section className="py-12 md:py-20">

      {/* Title */}
      <div className="text-center mb-10">
        <h6 className="text-gray-400">Get In Touch</h6>
        <h2 className="text-3xl font-bold text-white">
          Contact Engineers
        </h2>
      </div>

      {/* Split Layout */}
      <div className="grid md:grid-cols-2 gap-6 px-4">

        {/* Engineer 1 */}
        <div className="border border-y-amber-700-500 rounded-2xl p-6 bg-orange-100">
          <h3 className="text-center text-xl text-black mb-6">
           م/هشام بازينه
          </h3>

          <div className="flex flex-col items-center gap-5">
            {engineer1.map((item) => (
              <div
                key={item.id}
                className="w-72 bg-amber-900 text-white p-5 rounded-xl text-center border border-gray-700 hover:border-blue-400 hover:scale-105 transition"
              >
                <div className="text-3xl text-blue-400 mb-2 flex justify-center">
                  {item.icon}
                </div>

                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-gray-400 mb-2">{item.info}</p>

                <Link href={item.link} target="_blank">
                  <button className="text-sm bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600">
                    تواصل
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Engineer 2 */}
        <div className="border border-y-amber-700-500 rounded-2xl p-6 bg-orange-100">
          <h3 className="text-center text-xl text-black mb-6">
            م/عبد الفتاح 
          </h3>

          <div className="flex flex-col items-center gap-5">
            {engineer2.map((item) => (
              <div
                key={item.id}
                className="w-72 bg-amber-900 text-white p-5 rounded-xl text-center border border-gray-700 hover:border-blue-400 hover:scale-105 transition"
              >
                <div className="text-3xl text-blue-400 mb-2 flex justify-center">
                  {item.icon}
                </div>

                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-gray-400 mb-2">{item.info}</p>

                <Link href={item.link} target="_blank">
                  <button className="text-sm bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600">
                    تواصل
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
"use client";

import Image from "next/image";
import news_cover_1 from "./news/1.png";
import news_cover_2 from "./news/2.png";
import news_cover_3 from "./news/3.png";
import news_cover_4 from "./news/4.png";
import news_cover_5 from "./news/5.png";
import news_cover_6 from "./news/6.png";
import news_cover_7 from "./news/7.png";
import news_cover_8 from "./news/8.png";
import cover from "./news_cover.png";

export default function NewsPage() {
  return (
    <main className="flex gap-6 px-40 pb-28 pt-18">
      <article className="flex h-fit flex-col gap-6 bg-white pb-8">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <h1 className="text-bold font-alexandria text-2xl">
            Transforming Healthcare Education: Launch of Revolutionary
            Healthcare Innovations Course
          </h1>
          <p className="text-sm/[150%] text-[#50739F]">20 Sep 2023, 8:00pm</p>
          <p className="text-base/[130%]">by Alex House</p>
        </div>
        {/* Cover */}
        <Image src={cover} alt="alt" className="object-cover" />
        {/* Body */}
        <p className="px-4.5">
          Discover the future of healthcare with Embody XR University&#39;s
          groundbreaking Healthcare Innovations course. This program is designed
          to equip students with cutting-edge knowledge and skills essential for
          thriving in the rapidly evolving medical field. Our course leverages
          advanced XR and VR technologies to create an immersive learning
          environment, offering a hands-on approach to understanding modern
          healthcare challenges and solutions.
          <br />
          <br />
          Students will delve into various aspects of healthcare, including
          innovative medical technologies, patient care advancements, and the
          integration of artificial intelligence in diagnostics and treatment.
          Interactive 3D models and virtual simulations provide a realistic and
          engaging way to study complex medical concepts and procedures.
          <br />
          <br />
          Our expert-led modules cover critical topics such as telemedicine,
          personalized medicine, and health informatics, ensuring that
          participants are well-prepared for the future of healthcare delivery.
          The course also includes practical exercises, case studies, and
          collaborative projects, allowing students to apply their knowledge in
          real-world scenarios.
          <br />
          <br />
          By the end of this comprehensive program, graduates will be equipped
          with the expertise and confidence to lead in the healthcare industry,
          making significant contributions to improving patient outcomes and
          advancing medical practices. Join us at Embody XR University and take
          the first step towards a transformable career in healthcare
          innovation.
          <br />
          <br />
          Embody XR University is committed to redefining education through
          immersive technology, ensuring our students gain unparalleled,
          interactive experiences. This revolutionary course is part of our
          broader mission to break boundaries and set new standards in
          e-learning. The Healthcare Innovations course represents the pinnacle
          of our efforts, combining state-of-the-art XR and VR tools with a
          curriculum developed by leading healthcare experts.
          <br />
          <br />
          Don&#39;t miss the opportunity to be at the forefront of healthcare
          advancements. Enroll in our Healthcare Innovations course and
          experience the future of education and medical training today. Embark
          on a journey that will not only elevate your career but also
          contribute to the evolution of healthcare as we know it.
        </p>
      </article>
      <section className="h-fit min-w-[410px] max-w-[410px] flex-col bg-white">
        <h2 className="alexandria text-2xl font-bold">More News</h2>
        <ul className="divide-y-2 divide-[#E6E9EE]">
          {[
            {
              cover: news_cover_1,
              title: "Revolutionary Healthcare Course Launch",
              body: "Explore our new course on Healthcare Innovations with immersive XR and VR experiences...",
              author: "Craig Bator",
              date: "20 Jul 2024",
            },
            {
              cover: news_cover_2,
              title: "Telemedicine: The Future of Healthcare Delivery",
              body: "Learn about virtual consultations and remote monitoring in our Telemedicine program...",
              author: "Craig Bator",
              date: "20 Jul 2024",
            },
            {
              cover: news_cover_3,
              title: "Mental Health Awareness and Support Course",
              body: "Gain insights and support strategies in our new Mental Health Awareness course...",
              author: "Craig Bator",
              date: "20 Jul 2024",
            },
            {
              cover: news_cover_4,
              title: "Public Health in a Globalized World",
              body: "Understand global health policies and crisis management in our Public Health course...",
              author: "Craig Bator",
              date: "20 Jul 2024",
            },
            {
              cover: news_cover_5,
              title: "Advanced Nursing Practices Program",
              body: "Enhance your nursing skills with advanced techniques and medical technology training...",
              author: "Craig Bator",
              date: "19 Jul 2024",
            },
            {
              cover: news_cover_6,
              title: "Health Informatics and Data Analytics",
              body: "Learn to utilize healthcare data to improve patient outcomes in our Health Informatics course...",
              author: "Craig Bator",
              date: "19 Jul 2024",
            },
            {
              cover: news_cover_7,
              title: "Nutrition and Wellness Course Launch",
              body: "Discover the science of healthy living and dietetics in our Nutrition and Wellness program...",
              author: "Craig Bator",
              date: "18 Jul 2024",
            },
            {
              cover: news_cover_8,
              title: "Emergency Medical Response Training",
              body: "Get hands-on training in emergency care and disaster response with VR simulations...",
              author: "Craig Bator",
              date: "18 Jul 2024",
            },
          ].map(({ cover, title, body, author, date }, index) => (
            <li key={index} className="flex gap-6 py-6">
              {/* Cover */}
              <div className="relative min-h-full min-w-[140px] max-w-[140px]">
                <Image
                  src={cover}
                  alt="alt"
                  fill
                  className="bg-gray-600 object-cover"
                />
              </div>
              {/* Detail */}
              <div className="flex flex-col gap-4">
                <h3 className="text-wrap text-base/[130%] font-medium">
                  {title}
                </h3>
                <p className="text-wrap text-sm">{body}</p>
                <div className="text-sm">
                  <span>{author}</span>
                  {" - "}
                  <span className="text-[#B4B7C1]">{date}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

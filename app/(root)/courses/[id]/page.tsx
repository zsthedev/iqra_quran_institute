import { courses } from "@/app/data";
import Image from "next/image";
import Link from "next/link";

export const generateStaticParams = async () => {
  return courses.map((course) => ({
    id: course.id,
  }));
};

const Page = ({ params }: { params: { id: string } }) => {
  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    return <div className="text-center text-xl mt-10">Course not found</div>;
  }

  return (
    <section className="w-full min-h-screen mt-20 px-6 md:px-16 py-10">
      <div className="header w-full h-64 md:h-80 bg-zinc-300 rounded-lg overflow-hidden relative">
        <Image
          className="w-full h-full object-cover"
          src={course.image}
          alt={course.title}
          width={1000}
          height={500}
        />
        <div className="overlay w-full h-full bg-black/60 absolute top-0 left-0 flex items-center justify-center">
          <p className="text-4xl md:text-6xl font-bold text-white text-center px-4">
            {course.title}
          </p>
        </div>
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-10">
        <div>
          <div>
            <h2 className="text-3xl font-semibold">About the Course</h2>
            {course.description.map((c, idx) => (
              <p key={idx} className="text-lg text-gray-700 mt-4">
                {c}
              </p>
            ))}
          </div>
          <h3 className="text-2xl font-semibold mt-6">Age Recommendation:</h3>
          <p className="text-lg text-gray-700">{course.ageRecommendation}</p>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold">Key Highlights</h3>
          <ul className="mt-4 space-y-2 text-lg text-gray-700 list-disc list-inside">
            {course.highlights.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 bg-blue-50 p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold">Benefits</h3>
        <ul className="mt-4 space-y-2 text-lg text-gray-700 list-disc list-inside">
          {course.benefits.map((benefit, index) => (
            <li key={index}>{benefit}</li>
          ))}
        </ul>
      </div>

      {course.registration.freeTrial && (
        <div className="mt-10 text-center">
          <Link
            target="_blank"
            href={course.registration.bookingLink}
            className="inline-block bg-foreground text-white px-6 py-3 text-lg font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-all"
          >
            Book a Free Trial
          </Link>
        </div>
      )}
    </section>
  );
};

export default Page;

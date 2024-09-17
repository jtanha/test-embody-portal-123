"use client";

export default function SupportPage() {
  return (
    <section className="gradient-abyss-sea border-gradient-to-t flex h-fit w-full max-w-6xl flex-col gap-20 rounded-2xl border bg-white p-16">
      {/* Question */}
      <div className="flex flex-col gap-5">
        <h2 className="self-center font-alexandria text-4xl font-bold">
          How do I obtain my course certificate?
        </h2>
        <div>
          <p className="leading-9">
            Upon successful completion of your course, obtaining your
            certificate is a straightforward process:
          </p>
          <ol className="list-decimal ps-5 font-semibold leading-9">
            <li>
              <span>Complete All Course Modules: </span>
              <span className="font-normal">
                Ensure you have finished all the required modules and
                assignments within the course. Each section must be marked as
                complete, and any required assessments must be passed.
              </span>
            </li>
            <li>
              <span>Final Assessment: </span>
              <span className="font-normal">
                Most courses include a final assessment or exam that you must
                pass to qualify for a certificate. Review the course guidelines
                to understand the passing criteria.
              </span>
            </li>
            <li>
              <span>Course Evaluation: </span>
              <span className="font-normal">
                Some courses may require you to complete a brief course
                evaluation. This feedback helps us improve our courses and your
                learning experience.
              </span>
            </li>
            <li>
              <span>Certificate Request: </span>
              <span className="font-normal">
                After fulfilling all course requirements, navigate to the course
                dashboard. There you will find an option to request your
                certificate. Click on the “Request Certificate” button.
              </span>
            </li>
            <li>
              <span>Download Your Certificate: </span>
              <span className="font-normal">
                Once your request is processed, your certificate will be
                available for download in PDF format. You can access it through
                your dashboard under the “Certificates” section.
              </span>
            </li>
            <li>
              <span>Printing and Sharing: </span>
              <span className="font-normal">
                You can print your certificate for physical copies or share the
                digital version via email or social media. Our certificates
                include a unique verification code for authenticity, which
                employers and educational institutions can use to verify your
                achievement.
              </span>
            </li>
          </ol>
        </div>
      </div>
      {/* Was useful */}
      <div className="flex flex-col items-center gap-2 self-center p-2">
        <span className="font-medium text-gray-400">
          Is this article helpful?
        </span>
        <div className="flex gap-2.5">
          <button>
            <svg
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 fill-none stroke-gray-400 stroke-2"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7 10V22" />
              <path d="M15 5.88L14 10H19.83C20.1405 10 20.4467 10.0723 20.7244 10.2111C21.0021 10.35 21.2437 10.5516 21.43 10.8C21.6163 11.0484 21.7422 11.3367 21.7977 11.6422C21.8533 11.9477 21.8369 12.2619 21.75 12.56L19.42 20.56C19.2988 20.9754 19.0462 21.3404 18.7 21.6C18.3538 21.8596 17.9327 22 17.5 22H4C3.46957 22 2.96086 21.7893 2.58579 21.4142C2.21071 21.0391 2 20.5304 2 20V12C2 11.4696 2.21071 10.9609 2.58579 10.5858C2.96086 10.2107 3.46957 10 4 10H6.76C7.13208 9.9998 7.49674 9.89581 7.81296 9.69972C8.12917 9.50363 8.38442 9.22321 8.55 8.89L12 2C12.4716 2.00584 12.9357 2.11817 13.3578 2.3286C13.7799 2.53902 14.1489 2.84211 14.4374 3.2152C14.7259 3.5883 14.9263 4.02176 15.0237 4.4832C15.1212 4.94464 15.113 5.42213 15 5.88V5.88Z" />
            </svg>
          </button>
          <button>
            <svg
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 fill-none stroke-gray-400 stroke-2"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17 14V2" />
              <path d="M8.99992 18.12L9.99992 14H4.16992C3.85943 14 3.55321 13.9277 3.27549 13.7889C2.99778 13.65 2.75622 13.4484 2.56992 13.2C2.38363 12.9516 2.25772 12.6633 2.20218 12.3578C2.14664 12.0523 2.16298 11.7381 2.24992 11.44L4.57992 3.44C4.70109 3.02457 4.95373 2.65964 5.29992 2.4C5.64611 2.14036 6.06718 2 6.49992 2H19.9999C20.5304 2 21.0391 2.21071 21.4141 2.58579C21.7892 2.96086 21.9999 3.46957 21.9999 4V12C21.9999 12.5304 21.7892 13.0391 21.4141 13.4142C21.0391 13.7893 20.5304 14 19.9999 14H17.2399C16.8678 14.0002 16.5032 14.1042 16.187 14.3003C15.8707 14.4964 15.6155 14.7768 15.4499 15.11L11.9999 22C11.5283 21.9942 11.0642 21.8818 10.6421 21.6714C10.2201 21.461 9.85099 21.1579 9.56252 20.7848C9.27404 20.4117 9.07361 19.9782 8.97618 19.5168C8.87876 19.0554 8.88688 18.5779 8.99992 18.12V18.12Z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

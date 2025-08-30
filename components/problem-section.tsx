import Image from "next/image";
export function ProblemSection() {
  return (
    <section className="py-20 bg-[#f3f4f6]">
      <div className="">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Ace Your Academic Writing with{" "}
              <span className="text-primary">GradFlow</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              GradFlow is the perfect partner for your academic writing needs.
              Our AI technology offers automated proofreading and citation
              assistance, making it easy for you to produce top-quality written
              work.
            </p>
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 transition-colors">
              Start Writing for Free
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          <div className="relative">
            <Image
              src="/students-working-on-laptops-in-classroom-with-acad.png"
              alt="Students working on laptops in academic environment"
              width={1200}
              height={800}
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-[#ffffff]">
      <div className="">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Join <span className="text-primary">thousands of students</span>{" "}
            using GradFlow
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            from universities across the world
          </p>

          <div className="flex items-center justify-center gap-8 lg:gap-12 flex-wrap opacity-70">
            <Image
              src="/university-of-manchester-logo.png"
              alt="University of Manchester"
              width={200}
              height={64}
              className="h-12 lg:h-16 w-auto grayscale hover:grayscale-0 transition-all"
            />

            <Image
              src="/university-of-cyprus-logo.png"
              alt="University of Cyprus"
              width={200}
              height={64}
              className="h-12 lg:h-16 w-auto grayscale hover:grayscale-0 transition-all"
            />

            <Image
              src="/university-crest-shield-logo.png"
              alt="University Crest"
              width={200}
              height={64}
              className="h-12 lg:h-16 w-auto grayscale hover:grayscale-0 transition-all"
            />

            <Image
              src="/university-of-cambridge-logo.png"
              alt="University of Cambridge"
              width={200}
              height={64}
              className="h-12 lg:h-16 w-auto grayscale hover:grayscale-0 transition-all"
            />

            <Image
              src="/purdue-university-logo.png"
              alt="Purdue University"
              width={200}
              height={64}
              className="h-12 lg:h-16 w-auto grayscale hover:grayscale-0 transition-all"
            />

            <Image
              src="/lincoln-university-logo.png"
              alt="Lincoln University"
              width={200}
              height={64}
              className="h-12 lg:h-16 w-auto grayscale hover:grayscale-0 transition-all"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

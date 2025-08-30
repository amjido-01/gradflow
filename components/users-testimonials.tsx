import { User, Star } from "lucide-react"

export function UsersTestimonialsSection() {
  const testimonials = [
    {
      name: "Robert Pelumi",
      role: "Student",
      content:
        "StudyAssist truly delivered an exceptional job 👍 They were able to do justice to my academic writing, even without being physically present at the location I chose for my topic. I am incredibly grateful for their support and highly recommend their services.",
      rating: 5,
    },
    {
      name: "Sodeseq Akintunde",
      role: "Student",
      content:
        "The services I've received from StudyAssist so far have been exceptionally smooth and delightful. The team always ensuring that my needs are met promptly. I am impressed with the quality of service and look forward to continuing my collaboration with StudyAssist.",
      rating: 5,
    },
    {
      name: "Ayomide Gabriel",
      role: "Student",
      content:
        "StudyAssist has been an invaluable educational platform for me. Not only have they assisted me in completing my academic work efficiently, but I have also gained significant knowledge and skills through their resources. I will recommend their platform to fellow students.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 bg-[#fffafa]">
      <div className="contaner ">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">What Our Users Say</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">&quot;{testimonial.content}&quot;</p>

                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

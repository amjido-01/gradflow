import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does the AI project idea generator work?",
    answer:
      "Our AI analyzes your field of study, interests, skill level, and current trends to suggest personalized project ideas. It considers factors like feasibility, originality, and academic requirements to ensure the suggestions are both innovative and achievable.",
  },
  {
    question: "Can StudyAssist help with any academic field?",
    answer:
      "Yes! Our platform supports students across all disciplines including Computer Science, Engineering, Business, Medicine, Social Sciences, and more. The AI adapts its guidance based on your specific field and academic level.",
  },
  {
    question: "What if I'm already halfway through my project?",
    answer:
      "No problem! You can join at any stage of your project. Our AI will assess your current progress and provide tailored guidance for the remaining tasks, whether it's implementation, documentation, or final presentation preparation.",
  },
  {
    question: "Is the content generated plagiarism-free?",
    answer:
      "Absolutely. All AI-generated content serves as guidance and templates that you customize with your own research and ideas. Our Monthly plan includes a built-in plagiarism checker to ensure your work maintains academic integrity.",
  },
  {
    question: "Do you offer refunds if I'm not satisfied?",
    answer:
      "Yes, we offer a 7-day money-back guarantee on all plans. If you're not completely satisfied with our service, contact our support team for a full refund within the first week of your subscription.",
  },
  {
    question: "Can I get help with coding and technical implementation?",
    answer:
      "Definitely! Our platform provides code examples, debugging assistance, and step-by-step technical guidance. For complex projects, our Monthly plan subscribers get access to expert consultations for personalized technical support.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20">
      <div className="">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground">
            Got questions? We&apos;ve got answers. Here are the most common questions students ask about StudyAssist.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

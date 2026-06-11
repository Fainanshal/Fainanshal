import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Fainanshal matched us with a CA who understood our SaaS revenue model from day one. Month-end close became calm and predictable.",
    name: "Aarav S.",
    role: "Founder, B2B SaaS",
  },
  {
    quote:
      "We needed UAE VAT and India compliance support in the same workflow. The professional network saved weeks of back-and-forth.",
    name: "Leena M.",
    role: "Director, D2C Brand",
  },
  {
    quote:
      "The funding advisor helped clean up our numbers, build diligence files, and prepare investor responses with real confidence.",
    name: "Harsh P.",
    role: "CEO, Fintech Startup",
  },
] as const;

export default function ProfessionalTestimonials() {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002BFF]">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Trusted by teams that move fast and stay compliant
          </h2>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50">
              <Quote className="h-8 w-8 text-[#002BFF]" />
              <div className="mt-5 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">{testimonial.quote}</p>
              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="font-semibold text-slate-950">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

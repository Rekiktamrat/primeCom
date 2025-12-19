import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, Palette, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discover & Analyze",
    description:
      "We dive deep into understanding your business, goals, and challenges to define the perfect solution.",
  },
  {
    icon: Palette,
    number: "02",
    title: "Design & Prototype",
    description:
      "Creating intuitive interfaces and interactive prototypes that bring your vision to life.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Develop & Test",
    description:
      "Building robust solutions with clean code and rigorous testing to ensure quality and reliability.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Deploy & Maintain",
    description:
      "Smooth deployment and continuous support to keep your systems running at peak performance.",
  },
];

export const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="section-padding relative">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            How We Bring Your{" "}
            <span className="gradient-text">Ideas to Life</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A proven methodology that ensures successful project delivery,
            from initial concept to final deployment and beyond.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 transform -translate-y-1/2" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className="glass-card rounded-2xl p-8 text-center hover-lift h-full">
                  {/* Number Badge */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-foreground">
                    {step.number}
                  </div>

                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 mt-4">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>

                  <h3 className="text-foreground font-semibold text-xl mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

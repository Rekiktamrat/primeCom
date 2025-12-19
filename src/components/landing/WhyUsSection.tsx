import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Target,
  HeadphonesIcon,
  Puzzle,
  Clock,
  Award,
} from "lucide-react";

const reasons = [
  {
    icon: Target,
    title: "Client-Focused Solutions",
    description:
      "Every solution is tailored to your specific needs, ensuring maximum value and impact for your business.",
  },
  {
    icon: HeadphonesIcon,
    title: "After-Sales Support & Training",
    description:
      "We don't just deliver and leave. Our ongoing support and training ensures your team succeeds.",
  },
  {
    icon: Puzzle,
    title: "Full Customization",
    description:
      "No cookie-cutter solutions. We build exactly what you need, adapting to your unique requirements.",
  },
  {
    icon: Clock,
    title: "Real-Time Problem Solving",
    description:
      "Quick response to issues and proactive monitoring keeps your systems running optimally.",
  },
  {
    icon: Award,
    title: "Experienced Team",
    description:
      "Our developers bring local and international exposure to deliver world-class solutions.",
  },
];

export const WhyUsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-1/30 to-background" />
      
      <div className="container relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              Your Trusted Partner for{" "}
              <span className="gradient-text">Digital Success</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              At Prime Dev, we go beyond code. We build lasting partnerships,
              delivering solutions that grow with your business and support
              that never stops.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="flex gap-4 p-4 rounded-xl hover:bg-secondary/30 transition-colors duration-300 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold mb-1">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

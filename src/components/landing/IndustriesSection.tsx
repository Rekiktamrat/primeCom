import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Rocket, Heart, Landmark } from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Businesses",
    description:
      "Enterprise solutions that streamline operations and drive growth for companies of all sizes.",
  },
  {
    icon: Rocket,
    title: "Startups",
    description:
      "Agile development and MVP creation to help startups launch fast and scale smart.",
  },
  {
    icon: Heart,
    title: "NGOs",
    description:
      "Technology solutions that amplify impact and improve operational efficiency for non-profits.",
  },
  {
    icon: Landmark,
    title: "Government Institutions",
    description:
      "Secure, compliant systems that modernize public services and enhance citizen engagement.",
  },
];

export const IndustriesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="industries" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-1/30 to-background" />
      
      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Industries We Serve
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Empowering Organizations{" "}
            <span className="gradient-text">Across Sectors</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our expertise spans diverse industries, delivering tailored
            solutions that address unique sector challenges.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="gradient-border rounded-2xl p-8 text-center h-full hover-lift">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <industry.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-foreground font-semibold text-xl mb-3">
                  {industry.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

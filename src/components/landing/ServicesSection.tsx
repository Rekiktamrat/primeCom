import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code,
  Globe,
  Smartphone,
  Settings,
  MessageSquare,
  GraduationCap,
  Wrench,
} from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "Tailored software solutions designed to meet your unique business requirements and drive growth.",
  },
  {
    icon: Globe,
    title: "Web Application Development",
    description:
      "Modern, responsive web applications built with cutting-edge technologies for optimal performance.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps that deliver seamless user experiences on any device.",
  },
  {
    icon: Settings,
    title: "System Analysis & Design",
    description:
      "Comprehensive system analysis and architecture design to ensure scalable, efficient solutions.",
  },
  {
    icon: MessageSquare,
    title: "IT Consultancy",
    description:
      "Expert guidance on technology strategy, digital transformation, and IT infrastructure.",
  },
  {
    icon: GraduationCap,
    title: "Training & Capacity Building",
    description:
      "Comprehensive training programs to empower your team with the latest technical skills.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description:
      "Ongoing maintenance, updates, and 24/7 support to keep your systems running smoothly.",
  },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding relative">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Comprehensive IT Solutions for{" "}
            <span className="gradient-text">Your Business</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From concept to deployment, we provide end-to-end services to
            transform your digital presence and drive business success.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card rounded-2xl p-6 h-full hover-lift relative overflow-hidden">
                {/* Gradient border on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-foreground font-semibold text-lg mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

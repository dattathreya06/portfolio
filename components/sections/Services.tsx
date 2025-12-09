"use client";

import { Monitor, Server, Layers, Settings, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const services = [
    {
        title: "Custom Website Development",
        icon: <Monitor className="w-10 h-10 text-primary" />,
        description: "High-performance websites tailored to your brand.",
        features: ["Responsive Design", "SEO Optimization", "Fast Load Times"],
    },
    {
        title: "Web Application Development",
        icon: <Layers className="w-10 h-10 text-primary" />,
        description: "Scalable SaaS, dashboards, and internal tools.",
        features: ["Secure Architecture", "Real-time Data", "Modern UX"],
    },
    {
        title: "Full Stack Development",
        icon: <Server className="w-10 h-10 text-primary" />,
        description: "End-to-end solutions with robust backends.",
        features: ["API Integration", "Database Design", "Auth & Security"],
    },
    {
        title: "Maintenance & Optimization",
        icon: <Settings className="w-10 h-10 text-primary" />,
        description: "Keep your digital products running smoothly.",
        features: ["Performance Tuning", "Bug Fixes", "Feature Updates"],
    },
];

export function Services() {
    return (
        <section id="services" className="py-20 bg-muted/20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">My Services</h2>
                    <p className="text-muted-foreground">
                        Comprehensive web development solutions designed to help your business grow.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.05 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="bg-card border border-border p-6 rounded-xl hover:shadow-xl hover:shadow-primary/10 transition-all group"
                        >
                            <div className="mb-6 bg-primary/10 w-fit p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                            <p className="text-muted-foreground text-sm mb-6">
                                {service.description}
                            </p>
                            <ul className="space-y-2">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-sm text-card-foreground/80">
                                        <CheckCircle2 className="w-4 h-4 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

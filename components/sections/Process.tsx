"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, TestTube2, Rocket } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Discovery & Requirements",
        description: "I define the scope, goals, and target audience to ensure we're building the right solution.",
        icon: <Search className="w-6 h-6" />,
    },
    {
        id: 2,
        title: "Planning & UI/UX",
        description: "Wireframing, prototyping, and selecting the best tech stack for your specific needs.",
        icon: <PenTool className="w-6 h-6" />,
    },
    {
        id: 3,
        title: "Development",
        description: "Writing clean, scalable code with regular updates and feedback loops.",
        icon: <Code className="w-6 h-6" />,
    },
    {
        id: 4,
        title: "Testing & QoS",
        description: "Rigorous testing for performance, security, and responsiveness across all devices.",
        icon: <TestTube2 className="w-6 h-6" />,
    },
    {
        id: 5,
        title: "Deployment & Support",
        description: "Smooth launch and ongoing maintenance to keep your product running perfectly.",
        icon: <Rocket className="w-6 h-6" />,
    },
];

export function Process() {
    return (
        <section id="process" className="py-20">
            <div className="container mx-auto px-4 md:px-6 mb-16">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">My Workflow</h2>
                    <p className="text-muted-foreground">
                        A proven, step-by-step process to ensure project success and timely delivery.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col gap-8 md:gap-0">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative flex flex-col md:flex-row gap-8 items-start md:items-center"
                        >
                            {/* Connector Line (Desktop) */}
                            {index !== steps.length - 1 && (
                                <div className="absolute left-[27px] top-[60px] md:left-[50%] md:ml-[-1px] h-[calc(100%+32px)] w-[2px] bg-border -z-10 hidden md:block" />
                            )}

                            {/* Desktop Layout Alternate */}
                            <div className={`hidden md:flex w-full items-center justify-between ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                <div className={`w-[45%] ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                    <p className="text-muted-foreground">{step.description}</p>
                                </div>

                                <div className="w-[10%] flex justify-center">
                                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-card border-2 border-primary shadow-lg z-10 text-primary">
                                        {step.icon}
                                    </div>
                                </div>

                                <div className="w-[45%]"></div>
                            </div>

                            {/* Mobile Layout */}
                            <div className="flex md:hidden gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-card border-2 border-primary shadow-lg z-10 text-primary shrink-0">
                                        {step.icon}
                                    </div>
                                    {index !== steps.length - 1 && (
                                        <div className="h-full w-[2px] bg-border my-2" />
                                    )}
                                </div>
                                <div className="pb-8">
                                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                    <p className="text-muted-foreground">{step.description}</p>
                                </div>
                            </div>

                        </motion.div>

                    ))}
                </div>
            </div>
        </section>
    );
}

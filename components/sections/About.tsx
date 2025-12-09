"use client";

import Image from "next/image";
import { CheckCircle2, Code, Database, Layout } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
    return (
        <section id="about" className="py-20 bg-muted/20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            I'm a passionate Full Stack Developer with over 5 years of experience in building digital products that solve real-world problems.
                        </p>
                        <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                            My journey started with a curiosity for how things work on the internet, which led me to master modern web technologies.
                            I specialize in creating performance-driven, scalable, and visually stunning applications (web & mobile).
                            Whether it's a complex backend architecture or a pixel-perfect frontend, I write clean, maintainable code.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg h-fit">
                                    <Layout className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Frontend Engineering</h3>
                                    <p className="text-sm text-muted-foreground">React, Next.js, Redux, Tailwind CSS, TypeScript, HTML5, CSS3</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg h-fit">
                                    <Database className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Backend Systems</h3>
                                    <p className="text-sm text-muted-foreground">Node.js, Express, NestJS, PostgreSQL, MongoDB, Redis</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg h-fit">
                                    <Code className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Tools & DevOps</h3>
                                    <p className="text-sm text-muted-foreground">Git, Docker, AWS, Vercel, CI/CD Pipelines</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Stats / Graphic */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="relative"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="bg-card border border-border p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center text-center space-y-2 hover:border-primary/50 transition-colors"
                            >
                                <span className="text-4xl font-bold text-primary">05+</span>
                                <span className="text-sm text-muted-foreground">Years Experience</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="bg-card border border-border p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center text-center space-y-2 mt-8 hover:border-primary/50 transition-colors"
                            >
                                <span className="text-4xl font-bold text-primary">50+</span>
                                <span className="text-sm text-muted-foreground">Projects Completed</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="bg-card border border-border p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center text-center space-y-2 hover:border-primary/50 transition-colors"
                            >
                                <span className="text-4xl font-bold text-primary">20+</span>
                                <span className="text-sm text-muted-foreground">Happy Clients</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="bg-card border border-border p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center text-center space-y-2 mt-8 hover:border-primary/50 transition-colors"
                            >
                                <span className="text-4xl font-bold text-primary">100%</span>
                                <span className="text-sm text-muted-foreground">Client Satisfaction</span>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

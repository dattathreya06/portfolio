"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section id="home" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center pt-16 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] opacity-30 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px] opacity-30 animate-pulse delay-1000" />
            </div>

            <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <div className="space-y-6 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent-foreground text-sm font-medium border border-accent/20 mb-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Available for new projects
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
                            Hi, I'm <span className="text-primary">K N M Dattathreya</span> <br />
                            <span className="text-foreground text-3xl md:text-5xl mt-2 block">Full Stack Developer</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0"
                    >
                        I design and develop fast, secure, and production-ready web applications using Next.js, React, and modern backend technologies. Based in Hyderabad, India.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                    >
                        <Link
                            href="#contact"
                            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
                        >
                            <Calendar className="w-5 h-5" />
                            Schedule Consultation
                        </Link>
                        <Link
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-all border border-border"
                        >
                            View My Work
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="pt-4 flex items-center justify-center md:justify-start gap-8 text-muted-foreground"
                    >
                        <div className="flex flex-col items-center md:items-start">
                            <span className="text-2xl font-bold text-foreground">50+</span>
                            <span className="text-sm">Projects Delivered</span>
                        </div>
                        <div className="flex flex-col items-center md:items-start">
                            <span className="text-2xl font-bold text-foreground">2+</span>
                            <span className="text-sm">Years Experience</span>
                        </div>
                    </motion.div>
                </div>

                {/* Image / Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full opacity-20 blur-3xl animate-blob"></div>
                        <Image
                            src="/profile_placeholder.png"
                            alt="K N M Dattathreya"
                            fill
                            sizes="(max-width: 768px) 300px, 400px"
                            className="object-cover rounded-full border-4 border-background shadow-2xl z-10"
                            priority
                        />

                        {/* Floating Tech Badges (Decorative) */}
                        <div className="absolute top-10 right-0 bg-card/80 backdrop-blur border border-border p-2 rounded-lg shadow-lg z-20 animate-bounce delay-700">
                            <span className="text-xs font-bold text-primary">React</span>
                        </div>
                        <div className="absolute bottom-10 left-0 bg-card/80 backdrop-blur border border-border p-2 rounded-lg shadow-lg z-20 animate-bounce delay-1000">
                            <span className="text-xs font-bold text-primary">Next.js</span>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

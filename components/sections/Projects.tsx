"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive admin dashboard for managing products, orders, and customer analytics.",
        tags: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
        liveLink: "#",
        codeLink: "#",
    },
    {
        title: "SaaS Landing Page",
        description: "High-conversion landing page for a B2B SaaS startup with integrated newsletter.",
        tags: ["React", "Framer Motion", "Node.js"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
        liveLink: "#",
        codeLink: "#",
    },
    {
        title: "Real Estate Platform",
        description: "Property listing platform with advanced search, filtering, and map integration.",
        tags: ["Next.js", "Supabase", "Leaflet", "Stripe"],
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop",
        liveLink: "#",
        codeLink: "#",
    },
    {
        title: "Health & Fitness App",
        description: "Progressive Web App (PWA) for tracking workouts and nutrition plans.",
        tags: ["React", "PWA", "Firebase", "Recharts"],
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
        liveLink: "#",
        codeLink: "#",
    },
];

export function Projects() {
    return (
        <section id="projects" className="py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                        <p className="text-muted-foreground">
                            A selection of my recent work producing high-quality digital solutions.
                        </p>
                    </div>
                    <Link href="#" className="text-primary font-medium hover:underline flex items-center gap-2">
                        View All Projects <ExternalLink className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all"
                        >
                            <div className="relative h-64 w-full bg-muted overflow-hidden">
                                {/* Image Placeholder */}
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <Link
                                        href={project.liveLink}
                                        className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-primary/90 transition-transform hover:scale-110"
                                        title="View Live"
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                    </Link>
                                    <Link
                                        href={project.codeLink}
                                        className="bg-secondary text-secondary-foreground p-3 rounded-full hover:bg-secondary/80 transition-transform hover:scale-110"
                                        title="View Code"
                                    >
                                        <Github className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

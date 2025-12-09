"use client";

import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Working with this developer was a game-changer for our business. The new website is fast, beautiful, and converts visitors into customers.",
        author: "Sarah Johnson",
        role: "CEO, TechStart Inc",
    },
    {
        quote: "Exceptional quality of code and great communication throughout the project. Highly recommended for any complex web application work.",
        author: "Michael Chen",
        role: "Founder, DataFlow",
    },
];

export function Testimonials() {
    return (
        <section className="py-20 bg-muted/20">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Client Testimonials</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-card border border-border p-8 rounded-xl relative">
                            <Quote className="absolute top-8 right-8 text-primary/20 w-12 h-12" />
                            <p className="text-lg text-muted-foreground italic mb-6 relative z-10">"{t.quote}"</p>
                            <div>
                                <p className="font-bold">{t.author}</p>
                                <p className="text-sm text-muted-foreground">{t.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

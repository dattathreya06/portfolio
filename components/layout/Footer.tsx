import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-muted/30 border-t border-border py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-bold text-foreground">Dattathreya</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                            Building digital experiences with modern technologies.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="https://github.com/dattathreya06" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                            <Github className="w-5 h-5" />
                            <span className="sr-only">GitHub</span>
                        </Link>
                        <Link href="https://www.linkedin.com/in/krishna-nmd/" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                            <Linkedin className="w-5 h-5" />
                            <span className="sr-only">LinkedIn</span>
                        </Link>
                        <Link href="mailto:knmdattu01@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                            <Mail className="w-5 h-5" />
                            <span className="sr-only">Email</span>
                        </Link>
                    </div>

                    <div className="text-center md:text-right">
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} K N M Dattathreya. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

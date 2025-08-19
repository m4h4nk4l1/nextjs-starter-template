'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Palette, 
  Database, 
  Zap, 
  Shield, 
  Smartphone,
  Github,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Code2,
    title: 'Next.js 15',
    description: 'Latest React framework with App Router and Server Components',
  },
  {
    icon: Palette,
    title: 'Tailwind CSS',
    description: 'Utility-first CSS with dark mode and custom design system',
  },
  {
    icon: Database,
    title: 'React Query',
    description: 'Powerful data fetching and state management',
  },
  {
    icon: Zap,
    title: 'TypeScript',
    description: 'Type-safe development with strict configuration',
  },
  {
    icon: Shield,
    title: 'Radix UI',
    description: 'Accessible and unstyled component primitives',
  },
  {
    icon: Smartphone,
    title: 'Responsive',
    description: 'Mobile-first design with modern animations',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

export default function HomePage() {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mb-6">
            Next.js Starter Template
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            A comprehensive, production-ready Next.js starter with modern development tools and best practices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <Github className="mr-2 h-5 w-5" />
              View on GitHub
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              <ExternalLink className="mr-2 h-5 w-5" />
              Documentation
            </Button>
          </div>
        </motion.div>

        {/* Current Time Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-12"
        >
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="text-lg">Current Time</CardTitle>
              <CardDescription>Live updating with React hooks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-mono text-primary">
                {currentTime}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Tech Stack</h2>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {[
              'Next.js 15', 'React 18', 'TypeScript', 'Tailwind CSS',
              'Radix UI', 'React Query', 'Framer Motion', 'Zod',
              'ESLint', 'Prettier', 'Husky', 'Three.js'
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="px-3 py-1 bg-muted rounded-full text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-16 pt-8 border-t border-border"
        >
          <p className="text-muted-foreground">
            Built with ❤️ by CoastalSeven • Ready for your next project
          </p>
        </motion.footer>
      </div>
    </div>
  );
}

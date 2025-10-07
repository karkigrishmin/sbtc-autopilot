'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Bot,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ThemeToggle } from '@/components/theme/theme-toggle';

const features = [
  {
    icon: Bot,
    title: 'AI-Powered Optimization',
    description:
      'Advanced AI analyzes your portfolio 24/7 to find the best yield opportunities across all protocols.',
  },
  {
    icon: TrendingUp,
    title: 'Maximize Returns',
    description:
      'Automatically rebalance to highest APY protocols while managing risk and gas costs.',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description:
      'Smart risk assessment protects your assets with diversification and protocol safety analysis.',
  },
  {
    icon: Zap,
    title: 'One-Click Execution',
    description:
      'Execute AI recommendations instantly with secure, audited smart contracts.',
  },
];

const protocols = [
  { name: 'Zest Protocol', logo: '🏦' },
  { name: 'ALEX', logo: '⚡' },
  { name: 'BitFlow', logo: '💧' },
  { name: 'Velar', logo: '🌟' },
  { name: 'Hermetica', logo: '🔮' },
];

const steps = [
  {
    number: '01',
    title: 'Connect Wallet',
    description: 'Link your Stacks wallet (Xverse, Leather) securely',
  },
  {
    number: '02',
    title: 'AI Analysis',
    description: 'Our AI analyzes your portfolio and market conditions',
  },
  {
    number: '03',
    title: 'Execute & Earn',
    description: 'One-click execution of optimized rebalancing strategies',
  },
];

const stats = [
  { label: 'Total Value Locked', value: '$2.4M+' },
  { label: 'Active Users', value: '500+' },
  { label: 'Protocols Supported', value: '5' },
  { label: 'Average APY Boost', value: '+2.8%' },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Theme Toggle - Fixed Position */}
      <div className="fixed right-6 top-6 z-50">
        <ThemeToggle />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-purple-50 to-pink-50 dark:from-orange-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-4 top-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
          <div className="absolute -right-4 top-1/2 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-pink-500/10 blur-3xl" />
        </div>

        <div className="container relative mx-auto px-6 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border bg-white/50 px-4 py-2 text-sm font-medium backdrop-blur-sm dark:bg-black/20"
            >
              <Sparkles className="h-4 w-4 text-yellow-500" />
              <span>Powered by Claude AI</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-orange-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                AI-Powered
              </span>
              <br />
              Bitcoin DeFi Portfolio Manager
            </h1>

            {/* Subheading */}
            <p className="mb-10 text-xl text-muted-foreground sm:text-2xl">
              Maximize your sBTC yields across Stacks protocols with intelligent
              automation and real-time optimization.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-orange-500 via-purple-500 to-pink-500 text-lg hover:from-orange-600 hover:via-purple-600 hover:to-pink-600"
                >
                  Launch App
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="text-lg">
                  View Demo
                </Button>
              </Link>
            </div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-4xl font-bold">Why sBTC Autopilot?</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Built for Bitcoin DeFi users who want to maximize yields without
              the complexity of manual portfolio management.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full transition-shadow hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-pink-500">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-accent/50 py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-4xl font-bold">How It Works</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Get started in minutes with our simple three-step process.
            </p>
          </motion.div>

          <div className="mx-auto max-w-5xl">
            <div className="grid gap-12 md:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative text-center"
                >
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-1/2 top-12 hidden h-0.5 w-full bg-gradient-to-r from-purple-500 to-pink-500 md:block" />
                  )}

                  {/* Step Number */}
                  <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-3xl font-bold text-white">
                    {step.number}
                  </div>

                  <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Supported Protocols Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-4xl font-bold">Supported Protocols</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Integrated with the leading DeFi protocols on Stacks blockchain.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-5">
            {protocols.map((protocol, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="transition-all hover:scale-105 hover:shadow-lg">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    <div className="mb-2 text-4xl">{protocol.logo}</div>
                    <div className="text-center text-sm font-medium">
                      {protocol.name}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-purple-500 to-pink-500 py-24">
        <div className="bg-grid-white/10 absolute inset-0" />
        <div className="container relative mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center text-white"
          >
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl">
              Ready to Optimize Your Portfolio?
            </h2>
            <p className="mb-8 text-xl opacity-90">
              Join hundreds of users maximizing their Bitcoin DeFi yields with
              AI automation.
            </p>
            <Link href="/dashboard">
              <Button size="lg" variant="secondary" className="group text-lg">
                <Wallet className="mr-2 h-5 w-5" />
                Connect Wallet & Start
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold">
                <Bot className="h-6 w-6 text-orange-500" />
                sBTC Autopilot
              </h3>
              <p className="text-sm text-muted-foreground">
                AI-powered Bitcoin DeFi portfolio manager for the Stacks
                blockchain.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/dashboard" className="hover:text-foreground">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/demo" className="hover:text-foreground">
                    Demo
                  </Link>
                </li>
                <li>
                  <Link href="/design-system" className="hover:text-foreground">
                    Design System
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://stacks.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    Stacks Blockchain
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.stacks.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} sBTC Autopilot. Built with ❤️ on
              Stacks.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

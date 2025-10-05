"use client";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  PlayCircle,
  Users,
  Sparkles,
  BookOpen,
  Rocket,
  Globe,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center">
          <Image
            src="/logo.jpg"
            alt="Logo"
            width={100}
            height={20}
            className="object-contain"
          />
          <h2 className="text-2xl font-bold text-blue-700">Ai Online Learning</h2>
        </div>
        <div>
          <UserButton afterSignOutUrl="/" />
        </div>

      </header>
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 md:py-40 bg-gradient-to-r from-blue-200 to-indigo-200">
        <motion.img
          src="/ai.png"
          alt="AI learning background"
          className="absolute inset-0 w-full h-full object-cover opacity-30 rounded-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 max-w-3xl"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Learn Smarter with AI
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8">
            Personalized courses, instant feedback, and AI tutors designed to help you reach your learning goals faster.
          </p>
          <div className="flex justify-center gap-4">
            <Link href={'/workspace'}>
              <Button className="text-lg px-6 py-3">Get Started</Button>
            </Link>
            <a href="https://devloperfolio.netlify.app/" target="_blank"
              rel="noopener noreferrer">
              <Button variant="outline" className="text-lg px-6 py-3">
                <PlayCircle className="w-5 h-5 mr-2" /> About Us
              </Button>
            </a>

          </div>
        </motion.div>
      </section>

      {/* Key Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.img
            src="/ai-online-learning.jpg"
            alt="AI learning illustration"
            className="rounded-3xl shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          />

          <div>
            <h2 className="text-4xl font-semibold mb-6">Empower Your Learning Experience</h2>
            <p className="text-gray-600 mb-8">
              Our AI-driven platform personalizes your learning path, offering smart suggestions, adaptive assessments, and real-time mentorship to maximize your growth.
            </p>
            <ul className="space-y-4">
              {[
                { icon: <BookOpen className="w-6 h-6 text-blue-600" />, text: 'Curated AI-powered courses across multiple domains.' },
                { icon: <Rocket className="w-6 h-6 text-indigo-600" />, text: 'Accelerated progress tracking and skill analytics.' },
                { icon: <Globe className="w-6 h-6 text-purple-600" />, text: 'Global accessibility with multilingual support.' }
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  {feature.icon}
                  <span className="text-gray-700 text-lg">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-semibold mb-4">Why Choose Our Platform?</h2>
          <p className="text-gray-600 text-lg">Experience next-level learning powered by Artificial Intelligence.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: <Brain className="w-10 h-10 text-blue-600" />, title: 'AI-Powered Tutors', desc: 'Get personalized study paths and instant feedback powered by cutting-edge AI models.' },
            { icon: <Users className="w-10 h-10 text-indigo-600" />, title: 'Global Community', desc: 'Collaborate with learners and mentors from around the world in real-time discussions.' },
            { icon: <Sparkles className="w-10 h-10 text-purple-600" />, title: 'Smart Insights', desc: 'Track your progress with intelligent dashboards and data-driven recommendations.' }
          ].map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.2 }} viewport={{ once: true }}>
              <Card className="shadow-lg hover:shadow-xl transition rounded-2xl bg-white">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-4">{f.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                  <p className="text-gray-600">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Start Your AI Learning Journey Today</h2>
          <p className="text-lg mb-8 text-blue-100">Join thousands of learners already transforming their future with AI-powered education.</p>

          <SignInButton>
            <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-100">
              Sign Up for Free
            </Button>
          </SignInButton>
        </motion.div>
      </section>
    </div>
  );
}

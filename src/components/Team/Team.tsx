"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Facebook, Linkedin, Twitter, Mail } from 'lucide-react'
import { motion } from "framer-motion"
import { dev1, dev2, ittea3, itteam, team4 } from "@/assets/Team"

// Sample team data - replace with your actual data
const teamMembers = [
  {
    name: "Malaya Kumar Rath",
    role: "Chief Technology Officer",
    bio: "Visionary designer with 20+ years of experience crafting memorable brand experiences.",
    image: team4,
    social: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      email: "cto@utkalsmart.com"
    }
  },
  {
    name: "Chinmay Kumar Jena",
    role: "Lead Developer",
    bio: "Full-stack wizard specializing in scalable architecture and innovative solutions.",
    image: itteam,
    social: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      email: "chinmay@utkalsmart.com"
    }
  },
  {
    name: "Jigyanshu Nayak",
    role: "FullStack Developer",
    bio: "Creative coder with a knack for turning complex problems into elegant solutions.",
    image: dev1,
    social: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      email: "jigyanshunayak20@gmail.com"
    }
  },
  {
    name: "Shubhashree Khilar",
    role: "Android Developer",
    bio: "Mobile app enthusiast dedicated to creating seamless user experiences.",
    image: ittea3,
    social: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      email: "shreeshubha98@gmail.com"
    }
  },
  {
    name: "Arpita Das",
    role: "UI/UX Graphics Designer",
    bio: "Passionate designer who transforms ideas into stunning visual narratives.",
    image: dev2,
    social: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      email: "arpitadas332000@gmail.com"
    }
  },
]

export default function TeamSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            <span className="inline-block animate-shimmer bg-gradient-to-r from-purple-300 via-white to-purple-300 bg-[length:200%_100%] bg-clip-text text-transparent">
              Meet Our Creative Team
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-purple-100/80">
            Passionate experts dedicated to bringing your vision to life with creativity and precision.
          </p>
        </div>

        <div className="grid gap-y-20 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <div className="group relative h-[400px] perspective-1000">
                <div 
                  className={`
                    relative h-full w-full rounded-2xl shadow-xl transition-all duration-500 preserve-3d
                    ${hoveredIndex === index ? 'rotate-y-180' : ''}
                  `}
                >
                  {/* Front of Card */}
                  <div className="absolute inset-0 backface-hidden">
                    <div className="h-full w-full rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-sm border border-white/10 p-6 flex flex-col items-center justify-center">
                      <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-purple-500/30 shadow-lg shadow-purple-500/20 transition-all duration-300 group-hover:scale-105">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h3 className="text-2xl font-bold text-white mt-4">{member.name}</h3>
                      <p className="text-purple-300 font-medium mt-1">{member.role}</p>
                      
                      <div className="mt-6 flex space-x-3">
                        {Object.entries(member.social).map(([platform, url], idx) => {
                          const IconComponent = {
                            twitter: Twitter,
                            facebook: Facebook,
                            linkedin: Linkedin,
                            email: Mail
                          }[platform]
                          
                          return IconComponent ? (
                            <Link 
                              key={idx}
                              href={url} 
                              className="text-white/70 hover:text-white transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
                            >
                              <IconComponent className="w-4 h-4" />
                              <span className="sr-only">{platform}</span>
                            </Link>
                          ) : null
                        })}
                      </div>
                    </div>
                  </div>
                  
                  {/* Back of Card */}
                  <div className="absolute inset-0 rotate-y-180 backface-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
                    <div className="h-full w-full rounded-2xl overflow-hidden bg-gradient-to-br from-purple-800/40 to-slate-900/40 backdrop-blur-sm border border-white/10 p-8 flex flex-col justify-center">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 border-2 border-purple-500/30">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-white text-center">{member.name}</h3>
                      <p className="text-purple-300 font-medium text-center mb-4">{member.role}</p>
                      <p className="text-white/80 text-center mb-6">{member.bio}</p>
                      
                      <div className="flex justify-center space-x-4">
                        {Object.entries(member.social).map(([platform, url], idx) => {
                          const IconComponent = {
                            twitter: Twitter,
                            facebook: Facebook,
                            linkedin: Linkedin,
                            email: Mail
                          }[platform]
                          
                          return IconComponent ? (
                            <Link 
                              key={idx}
                              href={url} 
                              className="text-white/70 hover:text-white transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
                            >
                              <IconComponent className="w-4 h-4" />
                              <span className="sr-only">{platform}</span>
                            </Link>
                          ) : null
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

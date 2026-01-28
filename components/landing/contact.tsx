"use client"

import React from "react"

import type { ContactInfo } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { useState } from "react"

interface ContactProps {
  contactInfo: ContactInfo
}

export function Contact({ contactInfo }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const contactItems = [
    {
      icon: Mail,
      label: "البريد الإلكتروني",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`
    },
    {
      icon: Phone,
      label: "رقم الهاتف",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`
    },
    {
      icon: MapPin,
      label: "العنوان",
      value: contactInfo.address,
      href: "#"
    }
  ]

  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            اتصل بنا
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتكم ومساعدتكم
          </p>
        </div>

        <div className="flex justify-center lg:flex-row flex-col-reverse gap-5">
          {/* Contact Form */}
          <div className="w-full lg:max-w-3xl">
            <form onSubmit={handleSubmit} className="space-y-6 h-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Input
                    name="name"
                    placeholder="الاسم الكامل"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12 focus:border-red-500 focus:ring-red-500"
                    required
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="البريد الإلكتروني"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12 focus:border-red-500 focus:ring-red-500"
                    required
                  />
                </div>
              </div>
              <div>
                <Input
                  name="subject"
                  placeholder="الموضوع"
                  value={formData.subject}
                  onChange={handleChange}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12 focus:border-red-500 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="رسالتك..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="bg-white/10 min-h-100 border-white/20 text-white placeholder:text-white/50 focus:border-red-500 focus:ring-red-500 resize-none"
                  required
                />
              </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white px-10 py-6 text-lg w-full cursor-pointer mt-auto"
                >
                  <Send className="w-5 h-5 ml-2" />
                  إرسال الرسالة
                </Button>
            </form>
          </div>
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 gap-6 lg:max-w-4xl mb-16">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex flex-col items-center p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-red-600 hover:border-red-600 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-red-600/20 group-hover:bg-white/20 flex items-center justify-center mb-4 transition-colors">
                  <item.icon className="w-8 h-8 text-red-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-white font-semibold mb-2">
                  {item.label}
                </h3>
                <p className="text-white/70 group-hover:text-white/90 text-center text-sm transition-colors">
                  {item.value}
                </p>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

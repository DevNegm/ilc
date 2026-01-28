import type { ContactInfo, NavItem } from "@/lib/types"
import { Facebook, Twitter, Linkedin, Instagram, ChevronUp } from "lucide-react"
import Link from "next/link"

interface FooterProps {
  siteName: string
  contactInfo: ContactInfo
  navItems: NavItem[]
}

const socialIcons = {
  facebook: Facebook,
  twitter: Twitter,
  linkedin: Linkedin,
  instagram: Instagram
}

export function Footer({ siteName, contactInfo, navItems }: FooterProps) {
  const socialLinks = contactInfo.socialLinks || {}

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ILC</span>
              </div>
              <span className="text-xl font-bold">{siteName}</span>
            </div>
            <p className="text-white/60 leading-relaxed mb-6">
              المركز الدولي للقيادة - نسعى لتقديم برامج تدريبية متميزة تساهم في تطوير الكوادر البشرية
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {Object.entries(socialLinks).map(([platform, url]) => {
                const Icon = socialIcons[platform as keyof typeof socialIcons]
                if (!Icon || !url) return null
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors"
                    aria-label={platform}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">روابط سريعة</h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-red-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">خدماتنا</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-white/60 hover:text-red-500 transition-colors">
                  التدريب العملي
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-red-500 transition-colors">
                  الدبلومات المهنية
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-red-500 transition-colors">
                  الاستشارات
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/60 hover:text-red-500 transition-colors">
                  المؤتمرات الدولية
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="text-white/60">
                <span className="block text-white/40 text-sm mb-1">البريد الإلكتروني</span>
                {contactInfo.email}
              </li>
              <li className="text-white/60">
                <span className="block text-white/40 text-sm mb-1">الهاتف</span>
                {contactInfo.phone}
              </li>
              <li className="text-white/60">
                <span className="block text-white/40 text-sm mb-1">العنوان</span>
                {contactInfo.address}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm text-center md:text-right">
              © {new Date().getFullYear()} {siteName}. جميع الحقوق محفوظة
            </p>
            <a
              href="#home"
              className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition-colors"
              aria-label="Back to top"
            >
              <ChevronUp className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Smartphone, Laptop, Tablet, Zap, HardDrive, Monitor, Shield, Clock, Star, ChevronRight, MapPin, Phone, Mail, CheckCircle, Wrench, Award, ThumbsUp } from 'lucide-react'

const services = [
  {
    icon: Smartphone,
    title: 'Screen Replacement',
    desc: 'Cracked or broken screen? We replace screens for all phone, tablet and laptop brands.',
    href: '/services/screen-replacement',
    color: 'bg-orange-50 text-orange-500',
  },
  {
    icon: Zap,
    title: 'Battery Replacement',
    desc: 'Battery draining too fast? We replace batteries quickly with high-quality parts.',
    href: '/services/battery-replacement',
    color: 'bg-cyan-50 text-cyan-500',
  },
  {
    icon: HardDrive,
    title: 'Data Recovery',
    desc: 'Lost important photos or files? Our experts can recover data from damaged devices.',
    href: '/services/data-recovery',
    color: 'bg-orange-50 text-orange-500',
  },
  {
    icon: Zap,
    title: 'Charging Port Repair',
    desc: 'Phone not charging? We fix loose or damaged charging ports for all devices.',
    href: '/services/charging-port',
    color: 'bg-cyan-50 text-cyan-500',
  },
  {
    icon: Laptop,
    title: 'Laptop Repair',
    desc: 'Screen, keyboard, battery, motherboard issues and full software troubleshooting.',
    href: '/services',
    color: 'bg-orange-50 text-orange-500',
  },
  {
    icon: Monitor,
    title: 'Water Damage Repair',
    desc: 'Dropped your device in water? Bring it in fast — we diagnose and repair water damage.',
    href: '/services',
    color: 'bg-cyan-50 text-cyan-500',
  },
]

const stats = [
  { value: '3,000+', label: 'Devices Repaired' },
  { value: '98%', label: 'Success Rate' },
  { value: '90 Days', label: 'Warranty' },
  { value: '5.0 ⭐', label: 'Google Rating' },
]

const reasons = [
  { icon: Shield, title: '90-Day Warranty', desc: 'Every repair comes with a 90-day parts and labour warranty. No questions asked.' },
  { icon: Clock, title: 'Same Day Repairs', desc: 'Most repairs done while you wait. Fast turnaround guaranteed.' },
  { icon: ThumbsUp, title: 'No Fix, No Fee', desc: 'If we can\'t fix it, you don\'t pay. Simple as that.' },
  { icon: CheckCircle, title: 'Free Diagnostics', desc: 'Bring your device in for a free check — no obligation to repair.' },
]

const testimonials = [
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'My iPhone screen was shattered and they fixed it in under an hour. Great price, great service. Will definitely be back!',
  },
  {
    name: 'James T.',
    rating: 5,
    text: 'Brought in my laptop with water damage. They recovered all my files and had it running like new. Highly recommend TechToys!',
  },
  {
    name: 'Aisha K.',
    rating: 5,
    text: 'Fast, friendly and honest. They told me upfront what the repair would cost and didn\'t charge a penny more. Love this place.',
  },
]

const brands = ['Apple', 'Samsung', 'Google', 'LG', 'Huawei', 'OnePlus', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'Microsoft']

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">

        {/* Hero */}
        <section className="bg-white pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full border border-orange-200 mb-6">
                  <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                  Calgary&apos;s Trusted Tech Repair Shop
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-5">
                  We Fix Your <span className="text-orange-500">Devices</span>{' '}
                  <span className="text-cyan-500">Fast.</span>
                </h1>
                <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                  Phones, laptops, iPads & computers — cracked screens, dead batteries, water damage and more. Professional repairs with a 90-day warranty.
                </p>

                {/* Guarantee badges */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {['No Fix, No Fee', 'Free Diagnostics', 'Same Day Repairs'].map(badge => (
                    <span key={badge} className="flex items-center gap-1.5 bg-cyan-50 text-cyan-700 text-sm font-semibold px-3 py-1.5 rounded-full border border-cyan-200">
                      <CheckCircle className="w-3.5 h-3.5" /> {badge}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link href="/book" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-full shadow-md transition-colors flex items-center gap-2">
                    Book a Repair <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link href="/track" className="border-2 border-cyan-400 text-cyan-600 hover:bg-cyan-50 font-semibold px-8 py-3.5 rounded-full transition-colors">
                    Track My Repair
                  </Link>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-cyan-100 rounded-3xl transform rotate-3" />
                  <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                    <Image src="/logo.jpg" alt="TechToys" width={340} height={340} className="w-72 h-auto object-contain" priority />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-gray-900 py-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <div className="text-3xl font-extrabold text-orange-400 mb-1">{value}</div>
                  <div className="text-gray-400 text-sm font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Our Repair Services</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">We repair all major devices and brands. Most repairs done the same day.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(({ icon: Icon, title, desc, href, color }) => (
                <Link key={title} href={href} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-orange-500 transition-colors">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-orange-500 text-sm font-medium">
                    Learn more <ChevronRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Used Phones CTA */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <div className="text-cyan-100 text-sm font-semibold mb-2 uppercase tracking-wider">Now Available</div>
                <h2 className="text-3xl font-extrabold text-white mb-2">Used Phones For Sale</h2>
                <p className="text-cyan-100">Quality pre-owned phones at affordable prices. All tested, cleaned & verified.</p>
              </div>
              <Link href="/buy" className="shrink-0 bg-white text-cyan-600 hover:bg-cyan-50 font-bold px-8 py-3.5 rounded-full transition-colors shadow-md flex items-center gap-2">
                Browse Phones <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Why Choose TechToys?</h2>
              <p className="text-gray-500 text-lg">We go the extra mile to make sure you&apos;re happy with every repair.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {reasons.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-6 border border-gray-200 text-center hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-orange-500" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Brands */}
        <section className="py-12 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">We repair all major brands</p>
            <div className="flex flex-wrap justify-center gap-3">
              {brands.map(b => (
                <span key={b} className="bg-gray-50 border border-gray-200 text-gray-600 text-sm font-medium px-4 py-2 rounded-full">{b}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-4 shadow-sm">
                <span className="text-yellow-400 text-lg">★★★★★</span>
                <span className="font-bold text-gray-900">5.0</span>
                <span className="text-gray-500 text-sm">Google Rating</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">What Our Customers Say</h2>
              <p className="text-gray-500 text-lg">Real reviews from real Calgary customers.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map(({ name, rating, text }) => (
                <div key={name} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
                  <div className="font-semibold text-gray-900 text-sm">{name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Book CTA */}
        <section className="py-20 bg-orange-500">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Ready to fix your device?</h2>
            <p className="text-orange-100 text-lg mb-8">Book online in under 2 minutes. We&apos;ll confirm your appointment by email or phone.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/book" className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-3.5 rounded-full shadow-md transition-colors flex items-center gap-2">
                Book a Repair <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="tel:7808046786" className="border-2 border-white text-white hover:bg-orange-600 font-semibold px-8 py-3.5 rounded-full transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" /> Call Us Now
              </a>
            </div>
          </div>
        </section>

        {/* Hours, Contact & Map */}
        <section id="contact" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

              {/* Hours */}
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Business Hours</h2>
                <div className="space-y-1">
                  {[
                    ['Monday', '10:00 AM – 7:00 PM', false],
                    ['Tuesday', '10:00 AM – 7:00 PM', false],
                    ['Wednesday', '10:00 AM – 7:00 PM', false],
                    ['Thursday', '10:00 AM – 7:00 PM', false],
                    ['Friday', '10:00 AM – 7:00 PM', false],
                    ['Saturday', '11:00 AM – 5:00 PM', false],
                    ['Sunday', 'Closed', true],
                  ].map(([day, hours, closed]) => (
                    <div key={day as string} className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="font-medium text-gray-700">{day}</span>
                      <span className={closed ? 'text-red-400 font-semibold' : 'text-cyan-600 font-semibold'}>{hours}</span>
                    </div>
                  ))}
                </div>
                <p className="text-gray-400 text-xs mt-4">* Hours may vary on public holidays.</p>
              </div>

              {/* Contact */}
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Get In Touch</h2>
                <div className="space-y-4 mb-6">
                  <a href="https://maps.google.com/?q=26+Ave+SE+Calgary+AB+T2B+2K4" target="_blank" rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-colors">
                    <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Our Location</div>
                      <div className="text-gray-500 text-sm">26 Ave SE, Calgary, AB T2B 2K4</div>
                    </div>
                  </a>
                  <a href="tel:7808046786" className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-colors">
                    <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Call Us</div>
                      <div className="text-gray-500 text-sm">780-804-6786 / 368-887-9342</div>
                    </div>
                  </a>
                  <a href="mailto:techtoys.contact@gmail.com" className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-colors">
                    <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Email Us</div>
                      <div className="text-gray-500 text-sm">techtoys.contact@gmail.com</div>
                    </div>
                  </a>
                </div>
                <Link href="/book" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-full text-center flex items-center justify-center gap-2 transition-colors shadow-md">
                  Book an Appointment <ChevronRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Map */}
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Find Us</h2>
                <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2509.9!2d-113.9957!3d51.0204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537160b0b0000001%3A0x1!2s26+Ave+SE%2C+Calgary%2C+AB+T2B+2K4!5e0!3m2!1sen!2sca!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="TechToys Location"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}

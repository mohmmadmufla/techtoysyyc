import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { HardDrive, CheckCircle, ChevronRight, Shield, AlertCircle } from 'lucide-react'

export default function DataRecoveryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-white py-16 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-orange-500">Home</Link> /
              <span>Data Recovery</span>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0">
                <HardDrive className="w-8 h-8 text-purple-500" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Data Recovery</h1>
                <p className="text-gray-500 text-lg">Lost your photos, contacts or files? Our experts can recover data from damaged or dead devices.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3 mb-8">
              <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
              <p className="text-yellow-800 text-sm"><strong>Important:</strong> Stop using the device immediately if you&apos;ve lost data. The more you use it, the harder recovery becomes. Bring it to us right away.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h2 className="font-bold text-gray-900 text-xl mb-4">What We Recover</h2>
                <ul className="space-y-3">
                  {['Photos & videos','Contacts & messages','Documents & files','WhatsApp & app data','Emails & calendar data','Data from broken/dead phones'].map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h2 className="font-bold text-gray-900 text-xl mb-4">Recovery Scenarios</h2>
                <ul className="space-y-3">
                  {['Accidentally deleted files','Water damaged device','Broken screen / won\'t turn on','Factory reset by mistake','Corrupted storage','Failed software update'].map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {[
                { icon: Shield, title: 'Your Data is Private', desc: 'We never access your personal data beyond what\'s needed for recovery' },
                { icon: HardDrive, title: 'No Recovery = No Charge', desc: 'If we can\'t recover your data, you don\'t pay' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-orange-50 border border-orange-100 rounded-xl p-5">
                  <Icon className="w-6 h-6 text-orange-500 mb-2" />
                  <div className="font-bold text-gray-900">{title}</div>
                  <div className="text-gray-500 text-sm mt-1">{desc}</div>
                </div>
              ))}
            </div>

            <div className="bg-orange-500 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-extrabold text-white mb-2">Don&apos;t lose your memories!</h2>
              <p className="text-orange-100 mb-6">Bring your device in today. Free assessment, no obligation.</p>
              <Link href="/book" className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-3 rounded-full inline-flex items-center gap-2 transition-colors">
                Book Now <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

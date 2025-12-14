import React from 'react';
import { MapPin, Phone, Instagram, Send as Telegram, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* About */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">کلینیک نوین</h3>
            <p className="leading-relaxed mb-6 text-sm">
              ارائه دهنده خدمات نوین دندانپزشکی در شهر مقدس مشهد. هدف ما بازگرداندن لبخند زیبا به چهره شماست با استفاده از جدیدترین تکنولوژی‌های روز دنیا.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-teal-600 hover:text-white transition-all"><Instagram size={20} /></a>
              <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-blue-500 hover:text-white transition-all"><Telegram size={20} /></a>
              <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-red-500 hover:text-white transition-all"><Mail size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">دسترسی سریع</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#hero" className="hover:text-teal-400 transition-colors">صفحه اصلی</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">خدمات درمانی</a></li>
              <li><a href="#doctors" className="hover:text-teal-400 transition-colors">پزشکان متخصص</a></li>
              <li><a href="#appointment" className="hover:text-teal-400 transition-colors">نوبت دهی اینترنتی</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">مقالات آموزشی</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">ارتباط با ما</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-teal-500 shrink-0" size={20} />
                <span>مشهد، بلوار وکیل‌آباد، بین وکیل‌آباد ۱۲ و ۱۴، ساختمان پزشکی نوین، طبقه ۳</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-teal-500 shrink-0" size={20} />
                <span className="font-mono text-lg" dir="ltr">051 - 3888 8888</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-teal-500 font-bold">ساعات کاری:</span>
                <span>شنبه تا پنجشنبه ۹ صبح تا ۹ شب</span>
              </li>
            </ul>
          </div>

          {/* Map Image Placeholder */}
          <div>
             <h3 className="text-white text-xl font-bold mb-6">مسیریابی</h3>
             <div className="rounded-xl overflow-hidden border-2 border-slate-700 h-48 relative">
               <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=400&q=80" alt="Map Location" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <span className="bg-slate-900/80 px-4 py-2 rounded-lg text-xs">نمایش در نقشه (به زودی)</span>
               </div>
             </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>© ۱۴۰۳ تمامی حقوق برای کلینیک دندانپزشکی نوین محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
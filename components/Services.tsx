import React from 'react';
import { Service } from '../types';
import { Smile, Zap, Activity, Heart, Shield, Star } from 'lucide-react';

const servicesList: Service[] = [
  { id: '1', title: 'ایمپلنت دندان', description: 'جایگزینی دندان‌های از دست رفته با بهترین برندهای ایمپلنت سوئیسی و کره‌ای با ضمانت مادام‌العمر.', icon: 'Shield' },
  { id: '2', title: 'اصلاح طرح لبخند', description: 'لمینت و کامپوزیت ونیر با ظرافت بالا برای داشتن لبخندی هالیوودی و جذاب.', icon: 'Smile' },
  { id: '3', title: 'عصب‌کشی تخصصی', description: 'درمان ریشه دندان با دستگاه‌های دیجیتال روتاری بدون درد و با دقت میلی‌متری.', icon: 'Zap' },
  { id: '4', title: 'ارتودنسی', description: 'مرتب‌سازی دندان‌ها با روش‌های نوین ارتودنسی نامرئی، متحرک و ثابت.', icon: 'Star' },
  { id: '5', title: 'دندانپزشکی اطفال', description: 'محیطی آرام و کودکانه برای درمان دندان‌های فرزندان دلبند شما بدون ترس و استرس.', icon: 'Heart' },
  { id: '6', title: 'جراحی لثه', description: 'درمان بیماری‌های لثه و جراحی‌های زیبایی لیفت لثه با لیزر.', icon: 'Activity' },
];

const IconMap: Record<string, React.ReactNode> = {
  Shield: <Shield size={32} />,
  Smile: <Smile size={32} />,
  Zap: <Zap size={32} />,
  Star: <Star size={32} />,
  Heart: <Heart size={32} />,
  Activity: <Activity size={32} />,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-black text-slate-800 mb-4">خدمات تخصصی ما</h2>
          <p className="text-slate-600 text-lg">ارائه دهنده جامع‌ترین خدمات دندانپزشکی در مشهد با بالاترین استانداردهای بهداشتی</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service) => (
            <div key={service.id} className="group bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300">
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center text-teal-600 shadow-sm mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                {IconMap[service.icon]}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

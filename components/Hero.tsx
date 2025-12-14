import React from 'react';
import { ShieldCheck, Clock, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative bg-gradient-to-br from-teal-50 to-white pt-10 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-right">
            <div className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              بهترین خدمات دندانپزشکی در مشهد
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-slate-900 leading-tight mb-6">
              لبخندی زیبا، <br />
              <span className="text-teal-600">اعتماد به نفسی</span> ماندگار
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              در کلینیک تخصصی نوین، با بهره‌گیری از پیشرفته‌ترین تجهیزات روز دنیا و کادر مجرب، تجربه‌ای بدون درد و با کیفیت را برای شما رقم می‌زنیم.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#appointment" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-teal-600/20 transition-all transform hover:-translate-y-1">
                رزرو نوبت فوری
              </a>
              <a href="#services" className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg transition-all">
                مشاهده خدمات
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-8 text-slate-500 text-sm font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-teal-600" size={20} />
                <span>ضمانت کیفیت</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="text-teal-600" size={20} />
                <span>متخصصین برتر</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-teal-600" size={20} />
                <span>نوبت‌دهی سریع</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-teal-600 rounded-[3rem] rotate-3 opacity-10 blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=800&q=80" 
              alt="Dental Clinic Mashhad - Smiling Patient" 
              className="relative rounded-[3rem] shadow-2xl w-full object-cover border-4 border-white transform -rotate-2 hover:rotate-0 transition-all duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
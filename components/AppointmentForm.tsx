import React, { useState } from 'react';

const AppointmentForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <section id="appointment" className="py-20 bg-teal-600 text-white text-center">
        <div className="container mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-teal-600 mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 className="text-3xl font-bold mb-4">درخواست شما ثبت شد!</h3>
            <p className="text-teal-50 text-lg mb-8">همکاران ما در کلینیک نوین در اسرع وقت برای هماهنگی نهایی با شما تماس خواهند گرفت.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="bg-white text-teal-700 px-8 py-3 rounded-full font-bold hover:bg-teal-50 transition-colors"
            >
              بازگشت به فرم
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="py-20 bg-slate-50 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden">
            
            <div className="lg:w-1/2 p-8 lg:p-12">
              <h2 className="text-3xl font-black text-slate-800 mb-2">رزرو نوبت آنلاین</h2>
              <p className="text-slate-500 mb-8">لطفا فرم زیر را پر کنید تا با شما تماس بگیریم.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">نام و نام خانوادگی</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="مثال: علی رضایی" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">شماره تماس</label>
                    <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="0915..." dir="ltr" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">سرویس مورد نظر</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all">
                    <option>مشاوره عمومی</option>
                    <option>ایمپلنت</option>
                    <option>ارتودنسی</option>
                    <option>ترمیم و زیبایی</option>
                    <option>اطفال</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">توضیحات (اختیاری)</label>
                  <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="اگر بیماری خاصی دارید یا توضیحی لازم است بنویسید..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700 hover:shadow-lg'}`}
                >
                  {loading ? 'در حال ثبت...' : 'ثبت درخواست نوبت'}
                </button>
              </form>
            </div>

            <div className="lg:w-1/2 relative hidden lg:block">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80" alt="Dental Appointment" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-teal-600/40 flex items-center justify-center p-12">
                <div className="text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">چرا کلینیک نوین؟</h3>
                  <ul className="space-y-4 text-right text-lg">
                    <li className="flex items-center gap-3"><span className="bg-white/20 p-1 rounded-full">✓</span> استفاده از مواد درجه یک</li>
                    <li className="flex items-center gap-3"><span className="bg-white/20 p-1 rounded-full">✓</span> محیط کاملا استریل و بهداشتی</li>
                    <li className="flex items-center gap-3"><span className="bg-white/20 p-1 rounded-full">✓</span> طرف قرارداد با بیمه‌های تکمیلی</li>
                    <li className="flex items-center gap-3"><span className="bg-white/20 p-1 rounded-full">✓</span> مشاوره رایگان</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
  );
};

export default AppointmentForm;
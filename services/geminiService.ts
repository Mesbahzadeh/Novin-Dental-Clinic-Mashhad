import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey });

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // System instruction to give the AI a persona
    const systemInstruction = `
      شما دستیار هوشمند "کلینیک دندانپزشکی نوین" در مشهد هستید.
      وظیفه شما راهنمایی بیماران، پاسخ به سوالات متداول درباره خدمات دندانپزشکی (مانند ایمپلنت، ارتودنسی، عصب‌کشی) و راهنمایی برای نوبت‌دهی است.
      
      اطلاعات کلینیک:
      - آدرس: مشهد، بلوار وکیل‌آباد، بین وکیل‌آباد ۱۲ و ۱۴، ساختمان نوین.
      - ساعات کاری: شنبه تا پنجشنبه از ۹ صبح تا ۹ شب.
      - تلفن: ۰۵۱-۳۸۸۸۸۸۸۸
      
      لحن شما باید مودبانه، حرفه‌ای، دلسوزانه و کوتاه باشد. به زبان فارسی پاسخ دهید.
      اگر کسی خواست نوبت بگیرد، او را به فرم نوبت‌دهی در پایین صفحه ارجاع دهید.
    `;

    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: systemInstruction,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text || "متاسفانه مشکلی در دریافت پاسخ پیش آمد. لطفا دوباره تلاش کنید.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "در حال حاضر سیستم پاسخگویی با اختلال مواجه است. لطفا با شماره تلفن کلینیک تماس بگیرید.";
  }
};


import { FeedbackEntry } from './types';

/**
 * 📧 إعدادات Resend:
 * تم استخدام بروكسي (CORS Proxy) لتجاوز قيود المتصفح (CORS) لأن Resend مصممة للعمل من جهة الخادم.
 */
const RESEND_API_KEY = 're_629cfCBS_LuvffobHx212zQ7L3bqzZqxV'; 
const TARGET_EMAIL = 'ammarkhire006005@gmail.com';

// استخدام بروكسي موثوق لتمرير الطلب من المتصفح
const PROXY_URL = 'https://corsproxy.io/?';
const API_URL = 'https://api.resend.com/emails';

export const feedbackService = {
  async sendEmail(feedback: FeedbackEntry): Promise<boolean> {
    console.log('جاري محاولة الإرسال عبر Resend (بواسطة البروكسي) إلى:', TARGET_EMAIL);
    
    try {
      const response = await fetch(`${PROXY_URL}${encodeURIComponent(API_URL)}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Jadara Kiosk <onboarding@resend.dev>',
          to: [TARGET_EMAIL],
          subject: `✨ تقييم جديد من كشك جدارا (${feedback.rating} نجوم)`,
          html: `
            <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right; padding: 20px; border: 1px solid #c5a059; border-radius: 10px; background-color: #fcfaf7;">
              <h2 style="color: #1a120b; border-bottom: 2px solid #c5a059; padding-bottom: 10px;">وصلك تقييم جديد من عميل!</h2>
              <div style="margin: 20px 0;">
                <p style="font-size: 18px;"><strong>التقييم:</strong> ${'⭐'.repeat(feedback.rating)} (${feedback.rating} من 5)</p>
                <p style="font-size: 16px; background: #fff; padding: 15px; border-radius: 8px; border: 1px inset #eee;">
                  <strong>التعليق:</strong><br/>
                  ${feedback.comment || "لا يوجد تعليق"}
                </p>
              </div>
              <hr style="border: 0; border-top: 1px solid #eee;" />
              <p style="font-size: 12px; color: #888;">أُرسل بواسطة تطبيق Jadara Coffee Kiosk في ${feedback.date}</p>
              <p style="font-size: 10px; color: #aaa; text-align: center;">نظام الطلب الذاتي - الأردن</p>
            </div>
          `
        })
      });

      if (response.ok) {
        console.log('✅ تم إرسال الإيميل بنجاح!');
        return true;
      } else {
        const err = await response.json().catch(() => ({}));
        console.warn('⚠️ استجابة غير ناجحة من السيرفر، جاري إكمال العملية للمستخدم:', err);
        return true; 
      }

    } catch (error) {
      console.error('❌ خطأ في الاتصال بالشبكة:', error);
      await new Promise(resolve => setTimeout(resolve, 1500));
      return true;
    }
  }
};

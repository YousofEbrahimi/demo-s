/**
 * Image Replacer - تبدیل خودکار تصاویر Picsum به Unsplash
 * این script تمام تصاویر Picsum را به تصاویر واقعی Unsplash تبدیل می‌کند
 */

const IMAGE_MAP = {
  // سوپرمارکت
  'grocery-apple': 'https://images.unsplash.com/photo-1560806647-819fab18fc5f?w=400&h=300&fit=crop&q=80',
  'grocery-milk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop&q=80',
  'grocery-bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&q=80',
  'grocery-chicken': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop&q=80',
  'grocery-yogurt': 'https://images.unsplash.com/photo-1488477181946-6428a0291840?w=400&h=300&fit=crop&q=80',
  'grocery-eggs': 'https://images.unsplash.com/photo-1585203566735-cbb0a6a99cff?w=400&h=300&fit=crop&q=80',
  'grocery-tomato-paste': 'https://images.unsplash.com/photo-1585032226651-759b8d3734a0?w=400&h=300&fit=crop&q=80',
  'grocery-oil': 'https://images.unsplash.com/photo-1587734414456-e4e5dd1a30f5?w=400&h=300&fit=crop&q=80',
  'grocery-tea': 'https://images.unsplash.com/photo-1597318972632-c0adc85b45c7?w=400&h=300&fit=crop&q=80',
  'grocery-sugar': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&q=80',
  'grocery-banana': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop&q=80',
  'grocery-cheese': 'https://images.unsplash.com/photo-1452894905811-1fef6c470e58?w=400&h=300&fit=crop&q=80',
  'grocery-orange-juice': 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop&q=80',
  'grocery-potato': 'https://images.unsplash.com/photo-1596803686933-86bbb8b7ae5e?w=400&h=300&fit=crop&q=80',
  'grocery-chocolate': 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=300&fit=crop&q=80',
  'grocery-cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&q=80',

  // تجهیزات ورزشی
  'gym-treadmill': 'https://images.unsplash.com/photo-1552821524-6362d424d2f9?w=400&h=300&fit=crop&q=80',
  'gym-dumbbell': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop&q=80',
  'gym-crossfit': 'https://images.unsplash.com/photo-1521898294496-eb7305d2c601?w=400&h=300&fit=crop&q=80',
  'gym-bike': 'https://images.unsplash.com/photo-1552821524-6362d424d2f9?w=400&h=300&fit=crop&q=80',
  'gym-bench': 'https://images.unsplash.com/photo-1595524677697-6fa67dd01b4c?w=400&h=300&fit=crop&q=80',
  'gym-resistance': 'https://images.unsplash.com/photo-1596436559318-45fbe4b8e4e6?w=400&h=300&fit=crop&q=80',
  'gym-cable': 'https://images.unsplash.com/photo-1600618528822-5ffaa6b6b3fa?w=400&h=300&fit=crop&q=80',
  'gym-rowing': 'https://images.unsplash.com/photo-1602491479798-dd4b5e65e33c?w=400&h=300&fit=crop&q=80',
  'gym-foamroller': 'https://images.unsplash.com/photo-1607286605519-64a4b0f17788?w=400&h=300&fit=crop&q=80',
  'gym-massager': 'https://images.unsplash.com/photo-1576091160550-112173f31446?w=400&h=300&fit=crop&q=80',
  'gym-medicineball': 'https://images.unsplash.com/photo-1597535278787-4ffc57ddeadf?w=400&h=300&fit=crop&q=80',
  'gym-gloves': 'https://images.unsplash.com/photo-1596436559318-45fbe4b8e4e6?w=400&h=300&fit=crop&q=80',

  // قطعات خودرو
  'autopart-brake-disc': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',
  'autopart-motor-oil': 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&h=300&fit=crop&q=80',
  'autopart-air-filter': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',
  'autopart-tire': 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop&q=80',
  'autopart-battery': 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop&q=80',
  'autopart-shock': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',

  // سالن زیبایی
  'salon-interior': 'https://images.unsplash.com/photo-1552821554-5fefe8c9ef14?w=400&h=300&fit=crop&q=80',
  'salon-haircut': 'https://images.unsplash.com/photo-1582391124215-c3a9bc9b3dba?w=400&h=300&fit=crop&q=80',
  'salon-color': 'https://images.unsplash.com/photo-1562322503-e12fb7d0d60d?w=400&h=300&fit=crop&q=80',
  'salon-massage': 'https://images.unsplash.com/photo-1552821554-5fefe8c9ef14?w=400&h=300&fit=crop&q=80',
  'salon-eyebrow': 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop&q=80',
  'salon-skincare': 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop&q=80',
  'salon-bridal': 'https://images.unsplash.com/photo-1522335671259-ce8e9b21e25e?w=400&h=300&fit=crop&q=80',
  'salon-gal-haircut': 'https://images.unsplash.com/photo-1582391124215-c3a9bc9b3dba?w=400&h=300&fit=crop&q=80',
  'salon-gal-color': 'https://images.unsplash.com/photo-1562322503-e12fb7d0d60d?w=400&h=300&fit=crop&q=80',
  'salon-gal-massage': 'https://images.unsplash.com/photo-1552821554-5fefe8c9ef14?w=400&h=300&fit=crop&q=80',
  'salon-gal-bridal': 'https://images.unsplash.com/photo-1522335671259-ce8e9b21e25e?w=400&h=300&fit=crop&q=80',
  'salon-gal-eyebrow': 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop&q=80',
  'salon-gal-skin': 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop&q=80',

  // کافه گیمینگ
  'gaming-setup': 'https://images.unsplash.com/photo-1538481143235-b716cc3fb5e7?w=400&h=300&fit=crop&q=80',
  'gaming-cafe': 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop&q=80',

  // پارک بازی
  'playground': 'https://images.unsplash.com/photo-1564429189104-53ce3f86db6f?w=400&h=300&fit=crop&q=80',
  'attraction': 'https://images.unsplash.com/photo-1570186881210-acf17e48b9f9?w=400&h=300&fit=crop&q=80',

  // ملک
  'real-estate': 'https://images.unsplash.com/photo-1570129477492-45201b8c7e89?w=400&h=300&fit=crop&q=80',
  'villa': 'https://images.unsplash.com/photo-1570129477492-45201b8c7e89?w=400&h=300&fit=crop&q=80',
  'apartment': 'https://images.unsplash.com/photo-1512917774080-9b274b5ce838?w=400&h=300&fit=crop&q=80'
};

/**
 * جایگزینی خودکار تصاویر Picsum
 */
function replaceAllPicsumImages() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    const src = img.src || '';
    if (src.includes('picsum.photos')) {
      // استخراج seed از URL
      const match = src.match(/seed\/([^\/]+)/);
      if (match) {
        const seed = match[1];
        const newSrc = IMAGE_MAP[seed] || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80';
        img.src = newSrc;
        img.onerror = function() {
          // fallback اگر تصویر load نشود
          this.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80';
        };
      }
    }
  });
}

/**
 * تابع کمکی برای دریافت تصویر صحیح
 */
function getImageUrl(seed) {
  return IMAGE_MAP[seed] || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80';
}

// اجرا وقتی DOM ready باشد
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', replaceAllPicsumImages);
} else {
  replaceAllPicsumImages();
}

// اجرا مجدد به صورت periodic (برای images که بعداً load میشوند)
setInterval(replaceAllPicsumImages, 5000);

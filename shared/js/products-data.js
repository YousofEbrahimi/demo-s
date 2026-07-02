/**
 * محصولات متحرک برای تمام سایت‌ها
 * استفاده از تصاویر واقعی و جذاب برای نمایش بهتر
 */

// تصاویر Unsplash برای کیفیت بالا
const PRODUCT_IMAGES = {
  // سوپرمارکت - میوه و سبزی
  'apple-red': 'https://images.unsplash.com/photo-1560806647-819fab18fc5f?w=400&h=300&fit=crop&q=80',
  'banana': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop&q=80',
  'potato': 'https://images.unsplash.com/photo-1596803686933-86bbb8b7ae5e?w=400&h=300&fit=crop&q=80',
  'tomato': 'https://images.unsplash.com/photo-1592841494894-1e41e1d1d64d?w=400&h=300&fit=crop&q=80',
  'lettuce': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&q=80',
  'carrot': 'https://images.unsplash.com/photo-1585622281917-7c0ecd2b57b2?w=400&h=300&fit=crop&q=80',

  // سوپرمارکت - گوشت و مرغ
  'chicken': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop&q=80',
  'meat-beef': 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop&q=80',
  'meat-lamb': 'https://images.unsplash.com/photo-1464311687147-ec7a52b7c4d9?w=400&h=300&fit=crop&q=80',

  // سوپرمارکت - لبنیات
  'milk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop&q=80',
  'yogurt': 'https://images.unsplash.com/photo-1488477181946-6428a0291840?w=400&h=300&fit=crop&q=80',
  'cheese': 'https://images.unsplash.com/photo-1452894905811-1fef6c470e58?w=400&h=300&fit=crop&q=80',
  'eggs': 'https://images.unsplash.com/photo-1585203566735-cbb0a6a99cff?w=400&h=300&fit=crop&q=80',

  // سوپرمارکت - نان و شیرینی
  'bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&q=80',
  'cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&q=80',
  'pastry': 'https://images.unsplash.com/photo-1571115764595-644467f3121d?w=400&h=300&fit=crop&q=80',

  // سوپرمارکت - نوشیدنی
  'tea': 'https://images.unsplash.com/photo-1597318972632-c0adc85b45c7?w=400&h=300&fit=crop&q=80',
  'juice': 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop&q=80',
  'coffee': 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=400&h=300&fit=crop&q=80',

  // سوپرمارکت - سایر
  'oil': 'https://images.unsplash.com/photo-1587734414456-e4e5dd1a30f5?w=400&h=300&fit=crop&q=80',
  'sugar': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&q=80',
  'tomato-paste': 'https://images.unsplash.com/photo-1585032226651-759b8d3734a0?w=400&h=300&fit=crop&q=80',
  'chocolate': 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=300&fit=crop&q=80',

  // تجهیزات ورزشی
  'treadmill': 'https://images.unsplash.com/photo-1552821524-6362d424d2f9?w=400&h=300&fit=crop&q=80',
  'dumbbell': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop&q=80',
  'barbell': 'https://images.unsplash.com/photo-1521898294496-eb7305d2c601?w=400&h=300&fit=crop&q=80',
  'bench': 'https://images.unsplash.com/photo-1595524677697-6fa67dd01b4c?w=400&h=300&fit=crop&q=80',
  'bike-static': 'https://images.unsplash.com/photo-1552821524-6362d424d2f9?w=400&h=300&fit=crop&q=80',
  'rowing': 'https://images.unsplash.com/photo-1602491479798-dd4b5e65e33c?w=400&h=300&fit=crop&q=80',
  'kettlebell': 'https://images.unsplash.com/photo-1590721294519-c89dcfee7dab?w=400&h=300&fit=crop&q=80',
  'resistance-band': 'https://images.unsplash.com/photo-1596436559318-45fbe4b8e4e6?w=400&h=300&fit=crop&q=80',

  // قطعات خودرو
  'brake-disc': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',
  'motor-oil': 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&h=300&fit=crop&q=80',
  'air-filter': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',
  'tire': 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop&q=80',
  'battery': 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop&q=80',
  'shock-absorber': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',

  // سالن زیبایی
  'haircut': 'https://images.unsplash.com/photo-1582391124215-c3a9bc9b3dba?w=400&h=300&fit=crop&q=80',
  'hair-color': 'https://images.unsplash.com/photo-1562322503-e12fb7d0d60d?w=400&h=300&fit=crop&q=80',
  'facial-massage': 'https://images.unsplash.com/photo-1552821554-5fefe8c9ef14?w=400&h=300&fit=crop&q=80',
  'makeup': 'https://images.unsplash.com/photo-1522335671259-ce8e9b21e25e?w=400&h=300&fit=crop&q=80',
  'skincare': 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop&q=80',

  // کافه گیمینگ
  'gaming-setup': 'https://images.unsplash.com/photo-1538481143235-b716cc3fb5e7?w=400&h=300&fit=crop&q=80',
  'pc-room': 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop&q=80',
  'ps5': 'https://images.unsplash.com/photo-1538481143235-b716cc3fb5e7?w=400&h=300&fit=crop&q=80',

  // پارک بازی
  'slide': 'https://images.unsplash.com/photo-1564429189104-53ce3f86db6f?w=400&h=300&fit=crop&q=80',
  'swing': 'https://images.unsplash.com/photo-1570186881210-acf17e48b9f9?w=400&h=300&fit=crop&q=80',
  'carousel': 'https://images.unsplash.com/photo-1564429238817-393bd320ce01?w=400&h=300&fit=crop&q=80',

  // ملک
  'villa': 'https://images.unsplash.com/photo-1570129477492-45201b8c7e89?w=400&h=300&fit=crop&q=80',
  'apartment': 'https://images.unsplash.com/photo-1512917774080-9b274b5ce838?w=400&h=300&fit=crop&q=80',
  'townhouse': 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop&q=80',
};

/**
 * تابع کمکی برای دریافت تصویر محصول
 * fallback استفاده می‌کند اگر تصویر دسترسی ندارد
 */
function getProductImage(key) {
  if (PRODUCT_IMAGES[key]) {
    return PRODUCT_IMAGES[key];
  }
  // fallback برای محافظت
  return `https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80`;
}

/**
 * بهینه‌سازی URL تصویر
 */
function optimizeImageUrl(url, width = 400, height = 300) {
  if (!url) return getProductImage('');

  // اگر Unsplash باشد
  if (url.includes('unsplash')) {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}w=${width}&h=${height}&fit=crop&q=80`;
  }

  return url;
}

// Export برای استفاده در دیگر فایل‌ها
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PRODUCT_IMAGES, getProductImage, optimizeImageUrl };
}

/* =====================================================================
   بيانات موقع سكن — ده الملف الوحيد اللي بيتعدّل فيه:
   الأسعار، لينكات البروشورات، الفيديوهات، ورقم الواتساب.
   الصفحة الرئيسية (index.html) بتقرا منه، فمتعدّليش الأرقام دي جوه index.html.

   fin  = تشطيب      fur = فرش      app = أجهزة      full = الباقة الكاملة
   لينكات الدرايف لازم تكون متشاركة "Anyone with the link".
   ===================================================================== */
window.SAKAN_DATA = {

  // رقم الواتساب (بالكود الدولي من غير +)
  whatsapp: '201036535503',

  // Google Analytics (Measurement ID شكله G-XXXXXXXXXX) — لو فاضي، مفيش تتبع
  analyticsId: 'G-FWQBDHJ1CW',

  // صور وفيديوهات فولدر الدرايف "موقع سكن" — بتظهر على الموقع لوحدها (Apps Script على حساب أمنية)
  // لو اللينك ده وقع، الموقع بيفضل شغال بالصور القديمة عادي.
  driveFeed: 'https://script.google.com/macros/s/AKfycby92nRly-aNXBPpwQ_4i62HGnIF2Ir1X63rtPVESBO4DK_ltTcMZiOWdGoQbz4BOj69/exec',

  // لينك إنجاز CRM (مشروع Sakan · قناة Landing Page / Website). الشباك اللي بياخد اسم ورقم العميل قبل واتساب بيبعت هنا.
  // لو مسحتيه (خليتيه '') الشباك بيختفي وواتساب بيفتح على طول.
  leadUrl: 'https://api.engazcrm.net/webhook/integration/eltorkygroup/24/15/3',

  // فولدر صيغة التوكيل على الدرايف
  poaFolder: 'https://drive.google.com/drive/folders/1ztbFQ9wfu6ABMTUB1iDA-UMJKT-NAAQQ',

  // الأسعار والبروشورات لكل مساحة
  sizes: {
    '30': {
      price: { fin: 240000, fur: 170000, app: 145000 },
      brochure: {
        fin:  'https://drive.google.com/file/d/1mWFP_A18cIKuzzKRIyTScKIkMhaEg3MQ/view',
        fur:  'https://drive.google.com/file/d/1PwLOUkS2Qn56klV7tF4oUpHoH6cBCly4/view',
        full: 'https://drive.google.com/file/d/1J5yt5F0XrUZbftCv3dz16G9zt99kgX2c/view',
        app:  'https://drive.google.com/file/d/1krKhbIHWiUxNsarv2gGi5IAaySaXIu5y/view'
      },
      video3d: ''
    },
    '60': {
      price: { fin: 410000, fur: 245000, app: 185000 },
      brochure: {
        fin:  'https://drive.google.com/file/d/1OdTs5OOkUodp_G_tdpU_FO66rhMQV_cS/view',
        fur:  'https://drive.google.com/file/d/14wr_s35rW53ZqNFqCbNa0P5QQQ2bmU4A/view',
        full: 'https://drive.google.com/file/d/11HpghjhnOGuwIqGd1Ss0mctokrNyKWKq/view',
        app:  'https://drive.google.com/file/d/1HOhsihTT1dc0UbvTkw1lBy0QDq_aRgah/view'
      },
      video3d: ''
    },
    '82': {
      price: { fin: 535000, fur: 290000, app: 210000 },
      brochure: {
        fin:  'https://drive.google.com/file/d/1jKNF06eHo32HwaBY6sbMCMcPAAw9IuGC/view',
        fur:  'https://drive.google.com/file/d/1VHQnGdrrr4msd7-CIezOF9vETSNxcnYb/view',
        full: 'https://drive.google.com/file/d/1-XfV-NhDywV6KAR6PcFrh4VDqM94u6ZD/view',
        app:  'https://drive.google.com/file/d/1rulrV7uqX-Ign7856a4JvpNMOULbqQiv/view'
      },
      video3d: ''
    },
    '90': {
      price: { fin: 575000, fur: 290000, app: 210000 },
      brochure: {
        fin:  'https://drive.google.com/file/d/1gPhXKwnqcBStGysbne71acnm2ag8_83w/view',
        fur:  'https://drive.google.com/file/d/1FfOb--6fX0oPjCzYSliiTR2GHN68jXXz/view',
        full: 'https://drive.google.com/file/d/1NhdlbJszs1CtFWXhHtpOy_jSN_hH1RlW/view',
        app:  'https://drive.google.com/file/d/1Mop50y_YN0TYSi3HbH7vtTaiClL8jQv0/view'
      },
      video3d: 'https://drive.google.com/file/d/1p2Gg_RkjSpHaVYCeBB_q-3sR-Iw6-fva/view'
    },
    // فيلا 100 م² دورين — تشطيب بس لحد دلوقتي (fur و app = 0 يعني مش متاحين لسه)
    '100': {
      price: { fin: 1600000, fur: 0, app: 0 },
      brochure: {
        fin:  'https://drive.google.com/file/d/1xLLyeHKDngW0evjDEYUN2TFWJLTxz79q/view'
      },
      video3d: ''
    }
  },

  // تعديل معماري: 3 غرف بدل غرفتين (بيظهر في الحاسبة للمساحات دي بس)
  // الزيادة على كل باقة: fin = تشطيب ، fur = فرش (خشب ومرتبة وسجادة وستارة) ، app = أجهزة (تكييف الغرفة التالتة)
  // (الباقة الكاملة = 50,000 + 50,000 + 20,000 = 120,000)
  room3: { sizes: ['82', '90'], fin: 50000, fur: 50000, app: 20000 },

  // فيديوهات "من تنفيذنا" — thumb = اسم صورة موجودة في الموقع
  videos: [
    { title: 'وحدة مفروشة من تنفيذنا', sub: 'فرش كامل — صالة وأوض',     thumb: 'living-3',    url: 'https://drive.google.com/file/d/1X-kehr1TWwGfGUW2-n97V0rPKBV2vhso/view' },
    { title: 'تشطيب وحدة 30 م²',        sub: 'تشطيب كامل من تنفيذنا',     thumb: 'kitchen-1',   url: 'https://drive.google.com/file/d/1LdGX-9yUKTUWA5_8zgyEKmTJR_RqeI_m/view' },
    { title: 'تشطيب وحدة 60 م²',        sub: 'تشطيب كامل من تنفيذنا',     thumb: 'kitchen-2',   url: 'https://drive.google.com/file/d/1Sr3rp6CiUIBpuVbBwqTt1LhrQuHZBkl7/view' },
    { title: 'جولة داخل وحدة جاهزة',    sub: 'وحدة متسلّمة على المفتاح',  thumb: 'living-1',    url: 'https://drive.google.com/file/d/1MJ4rvX_v08wur8DgE67FKV9ay9K7Ja2k/view' },
    { title: 'تشطيب الحمام',            sub: 'تفاصيل الحمام عن قرب',      thumb: 'bath-1',      url: 'https://drive.google.com/file/d/1SwZZ6Zs0e743vRoNA1qYbSp2cVjS0Pf2/view' },
    { title: 'فيديو 3D — وحدة 90 م²',   sub: 'شكل الوحدة قبل التنفيذ',    thumb: 'r-plan90-3d', url: 'https://drive.google.com/file/d/1p2Gg_RkjSpHaVYCeBB_q-3sR-Iw6-fva/view' }
  ]
};

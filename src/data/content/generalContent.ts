
export const getGeneralContent = (isEnglish: boolean) => {
  const content = {
    en: {
      hero: {
        title: "Discover the World with Fursan Najd",
        subtitle: "Your Gateway to Exceptional Travel Experiences",
        cta: "Explore Destinations"
      },
      contact: {
        title: "Contact Us",
        subtitle: "We're Here to Assist You",
        address: "Riyadh, Saudi Arabia",
        phone: "+966 57 404 4202",
        email: "info@fursan-najd.com",
        formTitle: "Send Us a Message",
        nameLabel: "Your Name",
        emailLabel: "Email Address",
        messageLabel: "Your Message",
        submitButton: "Send Message",
        successMessage: "Your message has been sent successfully. We'll get back to you soon!",
        errorMessage: "Oops! Something went wrong. Please try again later."
      },
      africanPackages: {
        title: "Africa & Europe Packages",
        description: "Discover the beauty and diversity of African and European destinations"
      }
    },
    ar: {
      hero: {
        title: "اكتشف العالم معنا",
        subtitle: "نقدم لك خدمات سفر متكاملة لتستمتع برحلة لا تُنسى",
        cta: "استكشف الوجهات"
      },
      contact: {
        title: "تواصل معنا",
        subtitle: "نحن هنا لمساعدتك",
        address: "الرياض، المملكة العربية السعودية",
        phone: "+966 57 404 4202",
        email: "info@fursan-najd.com",
        formTitle: "أرسل لنا رسالة",
        nameLabel: "الاسم",
        emailLabel: "البريد الإلكتروني",
        messageLabel: "رسالتك",
        submitButton: "إرسال",
        successMessage: "تم إرسال رسالتك بنجاح. سنرد عليك قريباً!",
        errorMessage: "عذراً! حدث خطأ ما. يرجى المحاولة مرة أخرى لاحقاً."
      },
      africanPackages: {
        title: "باقات أفريقيا وأوروبا",
        description: "اكتشف جمال وتنوع وجهات أفريقيا وأوروبا"
      }
    }
  };

  return isEnglish ? content.en : content.ar;
};

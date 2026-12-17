// تشغيل مكتبة الأيقونات في قسم Software & Tools
lucide.createIcons();

// تفعيل زر القائمة العلوية تلقائياً حسب القسم المعروض أثناء التمرير
const sections = document.querySelectorAll('section');
const navPills = document.querySelectorAll('.nav-pill');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navPills.forEach(pill => {
        pill.classList.remove('active');
        if (pill.getAttribute('href') === `#${current}`) {
            pill.classList.add('active');
        }
    });
});

// حل ذكي لمشكلة امتدادات الصور (يجرب كل الصيغ الشائعة تلقائياً)
document.querySelectorAll('.project-img-box img').forEach(img => {
    const extensions = ['.jpg', '.jpeg', '.webp', '.jfif', '.PNG', '.JPG', '.JPEG'];
    let attempt = 0;

    img.addEventListener('error', function handleError() {
        if (attempt < extensions.length) {
            const baseSrc = this.getAttribute('src').replace(/\.[^/.]+$/, '');
            this.src = baseSrc + extensions[attempt];
            attempt++;
        } else {
            this.removeEventListener('error', handleError);
        }
    });
});
<script setup>
import { ref, onMounted } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

const page = usePage();
const trans = computed(() => page.props.translations || {});

const isVisible = ref(false);
const sectionRef = ref(null);

onMounted(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        isVisible.value = true;
                    }, 100);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    if (sectionRef.value) {
        observer.observe(sectionRef.value);
    }
});

const services = computed(() => [
    {
        id: 1,
        name: 'تصميم هويات بصرية',
        description: 'نصمم هويات بصرية مميزة تعبر عن هوية علامتك التجارية وتترك انطباعاً قوياً في أذهان عملائك',
        icon: 'palette',
        color: 'primary'
    },
    {
        id: 2,
        name: 'إدارة حسابات التواصل',
        description: 'إدارة احترافية لحساباتك على منصات التواصل الاجتماعي مع محتوى جذاب واستراتيجيات فعالة',
        icon: 'social',
        color: 'secondary'
    },
    {
        id: 3,
        name: 'إدارة حملات إعلانية',
        description: 'حملات إعلانية مدروسة ومحسّنة لزيادة وصولك وتحقيق أفضل عائد على الاستثمار',
        icon: 'megaphone',
        color: 'primary'
    },
    {
        id: 4,
        name: 'تصميم مواقع وتطبيقات الكترونية',
        description: 'تصميم وتطوير مواقع وتطبيقات حديثة وسريعة الاستجابة توفر تجربة مستخدم استثنائية',
        icon: 'code',
        color: 'secondary'
    },
    {
        id: 5,
        name: 'جلسات إستشارات',
        description: 'استشارات متخصصة لمساعدتك في تطوير استراتيجياتك الرقمية وتحقيق أهدافك التجارية',
        icon: 'consultation',
        color: 'primary'
    },
    {
        id: 6,
        name: 'ورشات توعوية',
        description: 'ورش عمل توعوية وتدريبية لتطوير مهاراتك ومهارات فريقك في المجالات الرقمية',
        icon: 'workshop',
        color: 'secondary'
    }
]);
</script>

<template>
    <section 
        ref="sectionRef"
        class="py-24 lg:py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
        <!-- Background Decorations -->
        <div class="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -ml-48 -mb-48"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <!-- Section Header -->
            <div 
                class="text-center mb-16 transition-all duration-1000"
                :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
            >
                <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-bold tracking-wider uppercase mb-6">
                    <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                    خدماتنا
                </div>
                <h2 class="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-dark dark:text-white mb-6 leading-tight">
                    حلول متكاملة لنجاحك الرقمي
                </h2>
                <div class="w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full mb-6"></div>
                <p class="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                    نقدم مجموعة شاملة من الخدمات الاحترافية لمساعدتك في بناء حضورك الرقمي وتحقيق أهدافك التجارية
                </p>
            </div>

            <!-- Services Grid -->
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                <div
                    v-for="(service, index) in services"
                    :key="service.id"
                    class="group relative bg-white dark:bg-gray-800 rounded-3xl p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 overflow-hidden border-gray-100 dark:border-gray-700/50"
                    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
                    :style="{ transitionDelay: `${index * 150}ms` }"
                >
                    <!-- Gradient Background on Hover -->
                    <div 
                        class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        :class="service.color === 'primary' ? 'bg-gradient-to-br from-primary/5 to-primary/2' : 'bg-gradient-to-br from-secondary/5 to-secondary/2'"
                    ></div>

                    <div class="relative z-10">
                        <!-- Icon -->
                        <div class="w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-6 flex items-center justify-center rounded-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500"
                             :class="service.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'">
                            <!-- Palette Icon (تصميم هويات بصرية) -->
                            <svg v-if="service.icon === 'palette'" class="w-12 h-12 lg:w-14 lg:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>
                            </svg>
                            <!-- Social Media Icon (إدارة حسابات التواصل) -->
                            <svg v-else-if="service.icon === 'social'" class="w-12 h-12 lg:w-14 lg:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                            </svg>
                            <!-- Megaphone Icon (إدارة حملات إعلانية) -->
                            <svg v-else-if="service.icon === 'megaphone'" class="w-12 h-12 lg:w-14 lg:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
                            </svg>
                            <!-- Code Icon (تصميم مواقع وتطبيقات) -->
                            <svg v-else-if="service.icon === 'code'" class="w-12 h-12 lg:w-14 lg:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                            </svg>
                            <!-- Consultation Icon (جلسات إستشارات) -->
                            <svg v-else-if="service.icon === 'consultation'" class="w-12 h-12 lg:w-14 lg:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                            </svg>
                            <!-- Workshop Icon (ورشات توعوية) -->
                            <svg v-else-if="service.icon === 'workshop'" class="w-12 h-12 lg:w-14 lg:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                            </svg>
                        </div>

                        <!-- Service Name -->
                        <h3 class="text-2xl lg:text-3xl font-bold font-heading text-dark dark:text-white mb-4 text-center">
                            {{ service.name }}
                        </h3>
                        
                        <!-- Service Description -->
                        <p class="text-gray-600 dark:text-gray-300 mb-8 text-center leading-relaxed">
                            {{ service.description }}
                        </p>

                        <!-- CTA Button -->
                        <Link
                            href="/contact"
                            class="group/btn relative w-full py-4 px-6 rounded-2xl font-bold text-lg text-center overflow-hidden transition-all duration-300 transform hover:scale-105"
                            :class="service.color === 'primary'
                                ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30'
                                : 'bg-secondary text-white shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30'"
                        >
                            <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                            <span class="relative flex items-center justify-center gap-2">
                                احجز الآن
                                <svg class="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                        </Link>
                    </div>

                    <!-- Decorative Elements -->
                    <div 
                        class="absolute bottom-0 right-0 w-32 h-32 rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        :class="service.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'"
                    ></div>
                </div>
            </div>

            <!-- Note -->
            <div 
                class="mt-16 text-center transition-all duration-1000 delay-500"
                :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
            >
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                    جميع خدماتنا قابلة للتخصيص حسب احتياجاتك ومتطلبات مشروعك
                </p>
                <Link 
                    href="/contact" 
                    class="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300"
                >
                    احجز استشارة مجانية
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </Link>
            </div>
        </div>
    </section>
</template>


<script setup>
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import Navbar from '@/Components/Navbar.vue';
import Footer from '@/Components/Footer.vue';
import PageHeader from '@/Components/PageHeader.vue';
import ServiceCard from '@/Components/ServiceCard.vue';

const services = computed(() => [
    {
        title: 'تصميم هويات بصرية',
        description: 'نصمم هويات بصرية مميزة تعبر عن هوية علامتك التجارية وتترك انطباعاً قوياً في أذهان عملائك',
        icon: 'palette',
        route: '/contact',
        highlight: 'هوية مميزة'
    },
    {
        title: 'إدارة حسابات التواصل',
        description: 'إدارة احترافية لحساباتك على منصات التواصل الاجتماعي مع محتوى جذاب واستراتيجيات فعالة',
        icon: 'social',
        route: '/contact',
        highlight: 'نمو رقمي'
    },
    {
        title: 'إدارة حملات إعلانية',
        description: 'حملات إعلانية مدروسة ومحسّنة لزيادة وصولك وتحقيق أفضل عائد على الاستثمار',
        icon: 'megaphone',
        route: '/contact',
        highlight: 'نتائج مضمونة'
    },
    {
        title: 'تصميم مواقع وتطبيقات الكترونية',
        description: 'تصميم وتطوير مواقع وتطبيقات حديثة وسريعة الاستجابة توفر تجربة مستخدم استثنائية',
        icon: 'code',
        route: '/contact',
        highlight: 'حلول تقنية'
    },
    {
        title: 'جلسات إستشارات',
        description: 'استشارات متخصصة لمساعدتك في تطوير استراتيجياتك الرقمية وتحقيق أهدافك التجارية',
        icon: 'consultation',
        route: '/contact',
        highlight: 'خبرة متخصصة'
    },
    {
        title: 'ورشات توعوية',
        description: 'ورش عمل توعوية وتدريبية لتطوير مهاراتك ومهارات فريقك في المجالات الرقمية',
        icon: 'workshop',
        route: '/contact',
        highlight: 'تطوير مستمر'
    }
]);
</script>

<template>
    <Head title="خدماتنا" />

    <div class="bg-gray-50 text-dark font-sans selection:bg-primary selection:text-white" dir="rtl">
        <Navbar />

        <PageHeader 
            title="خدماتنا" 
            subtitle="حلول تقنية وإبداعية متكاملة مصممة لنمو أعمالك"
            backgroundImage="https://images.unsplash.com/photo-1519389950473-47ba027788c0?auto=format&fit=crop&q=80&w=1920"
            :breadcrumbs="[
                { label: 'الرئيسية', url: '/' },
                { label: 'الخدمات' }
            ]"
        />

        <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ServiceCard 
                    v-for="(service, index) in services" 
                    :key="index"
                    :title="service.title" 
                    :description="service.description"
                    :route="service.route"
                    :highlight="service.highlight"
                >
                    <template #icon>
                        <!-- Palette Icon (تصميم هويات بصرية) -->
                        <svg v-if="service.icon === 'palette'" class="w-8 h-8 lg:w-10 lg:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>
                        </svg>
                        <!-- Social Media Icon (إدارة حسابات التواصل) -->
                        <svg v-else-if="service.icon === 'social'" class="w-8 h-8 lg:w-10 lg:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                        <!-- Megaphone Icon (إدارة حملات إعلانية) -->
                        <svg v-else-if="service.icon === 'megaphone'" class="w-8 h-8 lg:w-10 lg:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
                        </svg>
                        <!-- Code Icon (تصميم مواقع وتطبيقات) -->
                        <svg v-else-if="service.icon === 'code'" class="w-8 h-8 lg:w-10 lg:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                        </svg>
                        <!-- Consultation Icon (جلسات إستشارات) -->
                        <svg v-else-if="service.icon === 'consultation'" class="w-8 h-8 lg:w-10 lg:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                        </svg>
                        <!-- Workshop Icon (ورشات توعوية) -->
                        <svg v-else-if="service.icon === 'workshop'" class="w-8 h-8 lg:w-10 lg:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                        </svg>
                    </template>
                </ServiceCard>
            </div>
            
            <!-- Process Section -->
            <div class="mt-20">
                <div class="text-center mb-16">
                    <span class="text-secondary font-bold text-sm tracking-wider uppercase mb-2 block">كيف نعمل؟</span>
                    <h2 class="text-3xl font-bold font-heading text-dark">رحلة مشروعك معنا</h2>
                </div>
                
                <div class="grid md:grid-cols-4 gap-8 relative">
                    <!-- Connector Line (Desktop) -->
                    <div class="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
                    
                    <div v-for="(step, index) in steps" :key="index" class="bg-gray-50 md:bg-transparent p-6 rounded-2xl md:p-0 text-center relative group">
                        <div class="w-16 h-16 mx-auto bg-white border-2 border-primary rounded-full flex items-center justify-center text-primary font-bold text-xl mb-4 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300 relative z-10">
                            {{ index + 1 }}
                        </div>
                        <h3 class="font-bold text-lg mb-2">{{ step.title }}</h3>
                        <p class="text-sm text-gray-500">{{ step.desc }}</p>
                    </div>
                </div>
            </div>
        </main>

        <Footer />
    </div>
</template>

<script>
const steps = [
    { title: 'التخطيط والتحليل', desc: 'نفهم احتياجاتك ونضع خطة عمل دقيقة.' },
    { title: 'التصميم والإبداع', desc: 'نبتكر حلولاً وتصاميم تعكس هويتك.' },
    { title: 'التطوير والتنفيذ', desc: 'نحول التصاميم إلى واقع بأعلى جودة.' },
    { title: 'الإطلاق والدعم', desc: 'نطلق مشروعك ونقف بجانبك للدعم.' }
];
</script>

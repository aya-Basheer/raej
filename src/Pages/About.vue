<script setup>
import { Head, Link, usePage } from '@inertiajs/vue3';
import { computed, ref, onMounted } from 'vue';
import Navbar from '@/Components/Navbar.vue';
import Footer from '@/Components/Footer.vue';
import PageHeader from '@/Components/PageHeader.vue';

const page = usePage();
const trans = computed(() => page.props.translations || {});

const isVisible = ref(false);

onMounted(() => {
    setTimeout(() => {
        isVisible.value = true;
    }, 100);
});

const values = computed(() => [
    {
        icon: 'target',
        title: trans.value['Our Mission'] || 'مهمتنا',
        description: trans.value['Mission Desc'] || 'نسعى لتحويل الأفكار إلى حلول رقمية مبتكرة تلبي احتياجات عملائنا وتتجاوز توقعاتهم.',
    },
    {
        icon: 'eye',
        title: trans.value['Our Vision'] || 'رؤيتنا',
        description: trans.value['Vision Desc'] || 'أن نكون الشريك الرقمي الموثوق الذي يساعد الشركات في النمو والتطور في العصر الرقمي.',
    },
    {
        icon: 'diamond',
        title: trans.value['Our Values'] || 'قيمنا',
        description: trans.value['Values Desc'] || 'نؤمن بالإبداع والجودة والشفافية والتزامنا بتقديم أفضل الخدمات لعملائنا.',
    },
]);

const team = computed(() => [
    {
        name: 'فريق التطوير',
        role: 'مطورو الويب',
        description: 'متخصصون في إنشاء تطبيقات ويب عالية الأداء',
        icon: 'code',
        colorClass: 'text-blue-600',
        bgClass: 'bg-blue-50',
        borderClass: 'group-hover:border-blue-500',
        wrapperClass: 'group-hover:shadow-blue-500/10'
    },
    {
        name: 'فريق التصميم',
        role: 'مصممو UI/UX',
        description: 'إبداع لا حدود له في تصميم واجهات المستخدم',
        icon: 'brush',
        colorClass: 'text-purple-600',
        bgClass: 'bg-purple-50',
        borderClass: 'group-hover:border-purple-500',
        wrapperClass: 'group-hover:shadow-purple-500/10'
    },
    {
        name: 'فريق التسويق',
        role: 'متخصصو التسويق الرقمي',
        description: 'استراتيجيات تسويقية تزيد من وصولك لعملائك',
        icon: 'megaphone',
        colorClass: 'text-orange-600',
        bgClass: 'bg-orange-50',
        borderClass: 'group-hover:border-orange-500',
        wrapperClass: 'group-hover:shadow-orange-500/10'
    },
    {
        name: 'فريق الدعم',
        role: 'خدمة العملاء',
        description: 'دعم فني مستمر لضمان نجاح مشاريعك',
        icon: 'support',
        colorClass: 'text-green-600',
        bgClass: 'bg-green-50',
        borderClass: 'group-hover:border-green-500',
        wrapperClass: 'group-hover:shadow-green-500/10'
    },
]);

// Typing Effect Logic
const displayedDesc1 = ref('');
const displayedDesc2 = ref('');
const displayedDesc3 = ref('');

const typeText = async (text, targetRef, delay = 30) => {
    for (let i = 0; i < text.length; i++) {
        targetRef.value += text[i];
        await new Promise(resolve => setTimeout(resolve, delay));
    }
};

onMounted(() => {
    setTimeout(() => {
        isVisible.value = true;
        
        // Start typing effect sequence
        const desc1 = trans.value['About Desc 1'] || 'نحن شركة رائدة في مجال الحلول الرقمية، متخصصون في تقديم خدمات تطوير الويب، التصميم، والتسويق الرقمي.';
        const desc2 = trans.value['About Desc 2'] || 'بفريق من الخبراء والمبدعين، نعمل على تحويل أفكار عملائنا إلى مشاريع رقمية ناجحة ومؤثرة.';
        const desc3 = trans.value['About Desc 3'] || 'نؤمن بقوة الابتكار والتكنولوجيا في بناء المستقبل الرقمي، ونلتزم بتقديم أفضل الحلول لعملائنا.';

        typeText(desc1, displayedDesc1).then(() => {
            typeText(desc2, displayedDesc2).then(() => {
                typeText(desc3, displayedDesc3);
            });
        });
    }, 100);
});
</script>

<template>
    <Head :title="trans['About Us'] || 'من نحن'" />

    <div class="bg-gray-50 dark:bg-gray-900 text-dark font-sans selection:bg-primary/30 selection:text-primary-dark" :dir="$page.props.locale === 'ar' ? 'rtl' : 'ltr'">
        <Navbar />

        <PageHeader 
            :title="trans['About Us'] || 'من نحن'" 
            subtitle="نحن فريق من المحترفين متحمسين لتحويل رؤيتك إلى واقع رقمي مذهل"
            backgroundImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1920"
            :breadcrumbs="[
                { label: trans['Home'] || 'الرئيسية', url: '/' },
                { label: trans['About Us'] || 'من نحن' }
            ]"
        />

        <main class="relative overflow-hidden">
            <!-- Introduction Section -->
            <section class="py-24 lg:py-32 relative overflow-hidden">
                <!-- Enhanced Background Decorations -->
                <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
                <div class="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
                <div class="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -ml-48 -mb-48"></div>
                
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div class="grid lg:grid-cols-2 gap-16 items-center">
                        <div 
                            class="transform transition-all duration-1000 ease-out"
                            :class="isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'"
                        >
                            <div class="relative group">
                                <!-- Enhanced Glow Effect -->
                                <div class="absolute -inset-4 bg-gradient-to-r from-primary/30 via-secondary/30 to-primary/30 rounded-3xl blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                                <div class="relative bg-white dark:bg-gray-800 rounded-3xl p-8 lg:p-10 shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                                    <!-- Decorative Pattern -->
                                    <div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full"></div>
                                    <div class="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-secondary/5 to-transparent rounded-tr-full"></div>
                                    
                                    <div class="relative z-10">
                                        <!-- Badge -->
                                        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wider uppercase mb-6">
                                            <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                            من نحن
                                        </div>
                                        
                                        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-8 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent leading-tight">
                                            {{ trans['Who We Are'] || 'من نحن' }}
                                        </h2>
                                        
                                        <div class="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                                            <p class="relative pl-6 border-r-4 border-primary/30 min-h-[1.5em]">
                                                {{ displayedDesc1 }}
                                            </p>
                                            <p class="relative pl-6 border-r-4 border-secondary/30 min-h-[1.5em]">
                                                {{ displayedDesc2 }}
                                            </p>
                                            <p class="relative pl-6 border-r-4 border-primary/30 min-h-[1.5em]">
                                                {{ displayedDesc3 }}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div 
                            class="grid grid-cols-2 gap-6 transform transition-all duration-1000 delay-300 ease-out"
                            :class="isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'"
                        >
                            <div class="space-y-6">
                                <div class="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-blue-100 dark:border-gray-700">
                                    <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-white">{{ trans['Innovation'] || 'الابتكار' }}</h3>
                                    <p class="text-gray-500 dark:text-gray-400 text-sm">نستخدم أحدث التقنيات</p>
                                </div>
                                <div class="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-purple-100 dark:border-gray-700">
                                    <div class="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-white">{{ trans['Experience'] || 'الخبرة' }}</h3>
                                    <p class="text-gray-500 dark:text-gray-400 text-sm">+500 مشروع ناجح</p>
                                </div>
                            </div>
                            <div class="space-y-6 pt-12">
                                <div class="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-green-100 dark:border-gray-700">
                                    <div class="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-white">{{ trans['Quality'] || 'الجودة' }}</h3>
                                    <p class="text-gray-500 dark:text-gray-400 text-sm">معايير عالمية</p>
                                </div>
                                <div class="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-orange-100 dark:border-gray-700">
                                    <div class="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    </div>
                                    <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-white">{{ trans['Partnership'] || 'الشراكة' }}</h3>
                                    <p class="text-gray-500 dark:text-gray-400 text-sm">ننمو معكم</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Mission, Vision, Values Section -->
            <section class="py-24 lg:py-32 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden">
                <!-- Enhanced Background Decorations -->
                <div class="absolute top-0 left-0 w-full h-full">
                    <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
                    <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style="animation-delay: 1.5s;"></div>
                </div>

                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div class="text-center mb-16">
                        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wider uppercase mb-6">
                            <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            أسسنا
                        </div>
                        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 text-dark dark:text-white leading-tight">
                            {{ trans['Our Foundation'] || 'أسسنا' }}
                        </h2>
                        <div class="w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full mb-6"></div>
                        <p class="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            القيم والمبادئ التي نؤمن بها ونتحلى بها في كل مشروع
                        </p>
                    </div>

                    <div class="grid md:grid-cols-3 gap-8 lg:gap-10">
                        <div 
                            v-for="(value, index) in values" 
                            :key="index"
                            class="group relative bg-white dark:bg-gray-900 rounded-3xl p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border-2 border-gray-100 dark:border-gray-700 overflow-hidden"
                            :style="{ transitionDelay: `${index * 150}ms` }"
                        >
                            <!-- Gradient Background on Hover -->
                            <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            <!-- Decorative Elements -->
                            <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-secondary/10 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            <div class="relative z-10">
                                <!-- Icon with Enhanced Animation -->
                                <div class="mb-6">
                                    <div class="inline-block p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-500">
                                        <div class="w-12 h-12 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 text-primary group-hover:text-secondary">
                                            <!-- Target Icon -->
                                            <svg v-if="value.icon === 'target'" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                <circle cx="12" cy="12" r="3" stroke-width="2"/>
                                                <circle cx="12" cy="12" r="1" fill="currentColor"/>
                                            </svg>
                                            <!-- Eye Icon -->
                                            <svg v-else-if="value.icon === 'eye'" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                            <!-- Diamond Icon -->
                                            <svg v-else-if="value.icon === 'diamond'" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                
                                <h3 class="text-2xl lg:text-3xl font-bold mb-4 text-dark dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors duration-300">
                                    {{ value.title }}
                                </h3>
                                <p class="text-gray-600 dark:text-gray-400 leading-relaxed text-base lg:text-lg">
                                    {{ value.description }}
                                </p>
                            </div>
                            
                            <!-- Shine Effect -->
                            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Team Section -->
            <section class="py-24 lg:py-32 relative overflow-hidden">
                <!-- Background Decorations -->
                <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
                <div class="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
                <div class="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -ml-48 -mb-48"></div>
                
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div class="text-center mb-16">
                        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-bold tracking-wider uppercase mb-6">
                            <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                            فرقنا المتخصصة
                        </div>
                        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 text-dark dark:text-white leading-tight">
                            {{ trans['Our Teams'] || 'فرقنا المتخصصة' }}
                        </h2>
                        <div class="w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full mb-6"></div>
                        <p class="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            {{ trans['Teams Desc'] || 'فريق متعدد التخصصات يعمل بانسجام لتحقيق أهدافك' }}
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
                        <div 
                            v-for="(member, index) in team" 
                            :key="index"
                            class="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                            :class="[member.borderClass, member.wrapperClass]"
                        >
                            <div class="relative p-8 h-full flex flex-col items-center text-center">
                                <div class="mb-6">
                                    <div class="w-20 h-20 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-sm" :class="member.bgClass">
                                        <!-- Code Icon -->
                                        <svg v-if="member.icon === 'code'" class="w-10 h-10" :class="member.colorClass" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                        </svg>
                                        <!-- Brush Icon -->
                                        <svg v-else-if="member.icon === 'brush'" class="w-10 h-10" :class="member.colorClass" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                        </svg>
                                        <!-- Megaphone Icon -->
                                        <svg v-else-if="member.icon === 'megaphone'" class="w-10 h-10" :class="member.colorClass" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                                        </svg>
                                        <!-- Support Icon -->
                                        <svg v-else class="w-10 h-10" :class="member.colorClass" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <h3 class="text-xl lg:text-2xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                                    {{ member.name }}
                                </h3>
                                <p class="font-semibold mb-3 text-sm uppercase tracking-wide" :class="member.colorClass">
                                    {{ member.role }}
                                </p>
                                <p class="text-gray-600 dark:text-gray-400 text-sm lg:text-base leading-relaxed">
                                    {{ member.description }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Stats Section -->
            <section class="py-24 lg:py-32 relative overflow-hidden">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div class="text-center mb-16">
                        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm text-primary text-sm font-bold tracking-wider uppercase mb-6">
                            <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            إنجازاتنا
                        </div>
                        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 leading-tight text-gray-900 dark:text-white">
                            {{ trans['Our Achievements'] || 'إنجازاتنا بالأرقام' }}
                        </h2>
                        <div class="w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full mb-6"></div>
                        <p class="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            {{ trans['Achievements Desc'] || 'أرقام تعكس جودة عملنا وثقة عملائنا' }}
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
                        <div 
                            v-for="(stat, index) in [
                                { number: '+500', label: trans['Projects Completed'] || 'مشروع مكتمل', icon: 'project', color: 'text-blue-600', bg: 'bg-blue-50' },
                                { number: '98%', label: trans['Client Satisfaction'] || 'رضا العملاء', icon: 'satisfaction', color: 'text-purple-600', bg: 'bg-purple-50' },
                                { number: '+50', label: trans['Team Members'] || 'عضو في الفريق', icon: 'team', color: 'text-orange-600', bg: 'bg-orange-50' },
                                { number: '10+', label: trans['Years Experience'] || 'سنوات خبرة', icon: 'experience', color: 'text-green-600', bg: 'bg-green-50' }
                            ]"
                            :key="index"
                            class="group relative bg-white dark:bg-gray-800 rounded-3xl p-8 lg:p-10 border border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl overflow-hidden"
                            :style="{ transitionDelay: `${index * 150}ms` }"
                        >
                            <!-- Decorative Elements -->
                            <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gray-50 to-transparent dark:from-gray-700/50 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            <!-- Icon -->
                            <div class="relative mb-6 flex justify-center">
                                <div class="w-16 h-16 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" :class="stat.bg">
                                    <svg v-if="stat.icon === 'project'" class="w-8 h-8" :class="stat.color" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <svg v-else-if="stat.icon === 'satisfaction'" class="w-8 h-8" :class="stat.color" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <svg v-else-if="stat.icon === 'team'" class="w-8 h-8" :class="stat.color" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    <svg v-else class="w-8 h-8" :class="stat.color" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                            
                            <!-- Number -->
                            <div class="relative text-center mb-4">
                                <div class="text-5xl lg:text-6xl font-bold font-heading transform group-hover:scale-110 transition-transform duration-300 text-gray-900 dark:text-white">
                                    {{ stat.number }}
                                </div>
                            </div>
                            
                            <!-- Label -->
                            <div class="relative text-center">
                                <div class="text-gray-500 dark:text-gray-400 text-base lg:text-lg font-semibold uppercase tracking-wider">
                                    {{ stat.label }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- CTA Section -->
            <section class="py-24 relative overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>
                <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>

                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h2 class="text-4xl md:text-5xl font-bold font-heading text-white mb-6 leading-tight">
                        {{ trans['Ready To Work Together'] || 'جاهزون للعمل معاً؟' }}
                    </h2>
                    <p class="text-xl text-gray-400 mb-10 leading-relaxed">
                        {{ trans['Work Together Desc'] || 'دعنا نناقش مشروعك القادم ونحوله إلى واقع رقمي مذهل' }}
                    </p>
                    <div class="flex flex-col sm:flex-row justify-center gap-6">
                        <Link 
                            href="/contact" 
                            class="group relative px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transform hover:-translate-y-1 overflow-hidden"
                        >
                            <div class="absolute inset-0 bg-gradient-to-r from-primary via-primary-dark to-primary bg-[length:200%_100%] group-hover:bg-[position:100%_0] transition-all duration-500"></div>
                            <span class="relative flex items-center justify-center gap-2">
                                {{ trans['Contact Us'] || 'اتصل بنا' }}
                                <svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                        </Link>
                        <Link 
                            href="/portfolio" 
                            class="px-8 py-4 bg-transparent border-2 border-gray-600 text-white rounded-2xl font-bold text-lg hover:bg-white hover:text-dark transition-all transform hover:-translate-y-1"
                        >
                            {{ trans['View Our Work'] || 'شاهد أعمالنا' }}
                        </Link>
                    </div>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>


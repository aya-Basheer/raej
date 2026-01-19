<script setup>
import { Head, Link, usePage } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
import Navbar from '@/Components/Navbar.vue';
import Footer from '@/Components/Footer.vue';
import PageHeader from '@/Components/PageHeader.vue';

const page = usePage();
const trans = computed(() => page.props.translations || {});

const activeTab = ref('all');

const categories = computed(() => [
    { id: 'all', name: trans.value['All'] || 'الكل' },
    { id: 'branding', name: trans.value['Branding'] || 'هوية بصرية' },
    { id: 'web', name: trans.value['Web Apps'] || 'مواقع وتطبيقات' },
    { id: 'marketing', name: trans.value['Marketing'] || 'تسويق' },
]);

const projects = computed(() => [
    {
        id: 1,
        title: 'Shory Car LLC',
        category: 'branding',
        category_name: trans.value['Branding'] || 'هوية بصرية',
        image: '/images/portfolio/branding_shory_logo.jpg',
        description: 'تصميم شعار وهوية بصرية لشركة شوري للسيارات'
    },
    {
        id: 2,
        title: 'Sweet Bakes',
        category: 'branding',
        category_name: trans.value['Branding'] || 'هوية بصرية',
        image: '/images/portfolio/branding_sweet_bakes.jpg',
        description: 'هوية بصرية كاملة لمخبز سويت بيكس'
    },
    {
        id: 3,
        title: 'Shory Car Stationery',
        category: 'branding',
        category_name: trans.value['Branding'] || 'هوية بصرية',
        image: '/images/portfolio/branding_shory_cards.jpg',
        description: 'تصميم مطبوعات وبطاقات أعمال'
    },
    {
        id: 4,
        title: 'Saudi Tourism Portal',
        category: 'web',
        category_name: trans.value['Web Apps'] || 'مواقع وتطبيقات',
        image: '/images/portfolio/web_saudi_tourism.png',
        description: 'بوابة سياحية تفاعلية للسعودية، تعرض الوجهات والأنشطة.'
    },
    {
        id: 5,
        title: 'Reef Projects Dashboard',
        category: 'web',
        category_name: trans.value['Web Apps'] || 'مواقع وتطبيقات',
        image: '/images/portfolio/web_reef_projects.png',
        description: 'لوحة تحكم لإدارة المشاريع والبرامج، مع إحصائيات تفصيلية.'
    },
    {
        id: 6,
        title: 'Reef Partners Portal',
        category: 'web',
        category_name: trans.value['Web Apps'] || 'مواقع وتطبيقات',
        image: '/images/portfolio/web_reef_partners.png',
        description: 'بوابة شركاء النجاح، لإدارة العلاقات والشراكات المؤسسية.'
    },
    {
        id: 7,
        title: 'Jeddah Historical',
        category: 'web',
        category_name: trans.value['Web Apps'] || 'مواقع وتطبيقات',
        image: '/images/portfolio/web_jeddah_historical.png',
        description: 'موقع تعريفي لمنطقة جدة التاريخية، يسلط الضوء على التراث.'
    },
    {
        id: 8,
        title: 'User Favorites Dashboard',
        category: 'web',
        category_name: trans.value['Web Apps'] || 'مواقع وتطبيقات',
        image: '/images/portfolio/web_user_favorites.png',
        description: 'واجهة المستخدم للقائمة المفضلة والحجوزات الشخصية.'
    },
]);

const filteredProjects = computed(() => {
    if (activeTab.value === 'all') return projects.value;
    return projects.value.filter(p => p.category === activeTab.value);
});
</script>

<template>
    <Head :title="trans['Portfolio'] || 'أعمالنا'" />

    <div class="bg-gray-50 dark:bg-gray-900 text-dark font-sans selection:bg-primary selection:text-white" :dir="$page.props.locale === 'ar' ? 'rtl' : 'ltr'">
        <Navbar />

        <PageHeader 
            :title="trans['Portfolio Title'] || 'معرض الأعمال'" 
            :subtitle="trans['Portfolio Subtitle'] || 'نستعرض لكم بفخر مجموعة من مشاريعنا الناجحة'"
            backgroundImage="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1920"
            :breadcrumbs="[
                { label: trans['Home'] || 'الرئيسية', url: '/' },
                { label: trans['Portfolio'] || 'أعمالنا' }
            ]"
        />

        <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <!-- Filter Tabs -->
            <div class="flex justify-center flex-wrap gap-4 mb-12">
                <button 
                    v-for="cat in categories" 
                    :key="cat.id"
                    @click="activeTab = cat.id"
                    class="px-6 py-2 rounded-full font-semibold transition-all duration-300"
                    :class="[
                        activeTab === cat.id 
                        ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105' 
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    ]"
                >
                    {{ cat.name }}
                </button>
            </div>

            <!-- Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Link 
                    v-for="project in filteredProjects" 
                    :key="project.id"
                    :href="`/portfolio/${project.id}`"
                    class="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 block bg-white dark:bg-gray-800"
                >
                    <div class="aspect-[4/3] relative overflow-hidden bg-gray-100 dark:bg-gray-900">
                        <img 
                            :src="project.image" 
                            :alt="project.title" 
                            class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <!-- Overlay -->
                        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span class="text-primary text-sm font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{{ project.category_name }}</span>
                            <h3 class="text-white text-2xl font-bold font-heading mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">{{ project.title }}</h3>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-lg text-dark dark:text-white mb-2 group-hover:text-primary transition-colors">{{ project.title }}</h3>
                        <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2">{{ project.description }}</p>
                    </div>
                </Link>
            </div>
            
            <!-- Pagination Placeholder -->
            <div class="mt-16 flex justify-center">
                 <button class="px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-dark dark:hover:text-white transition-colors">
                    {{ trans['Read More'] || 'تحميل المزيد' }}
                 </button>
            </div>
        </main>

        <Footer />
    </div>
</template>

import { createRouter, createWebHistory } from 'vue-router';

// Lazy load pages
const Home = () => import('./Pages/Welcome.vue');
const About = () => import('./Pages/About.vue');
const Services = () => import('./Pages/Services/Index.vue');
const Portfolio = () => import('./Pages/Portfolio/Index.vue');
const Contact = () => import('./Pages/Contact.vue');
const Pricing = () => import('./Pages/Pricing.vue');

const routes = [
    { path: '/', name: 'home', component: Home },
    { path: '/about', name: 'about', component: About },
    { path: '/services', name: 'services.index', component: Services },
    { path: '/portfolio', name: 'portfolio.index', component: Portfolio },
    { path: '/contact', name: 'contact.index', component: Contact },
    { path: '/pricing', name: 'pricing', component: Pricing },
    // Catch all
    { path: '/:pathMatch(.*)*', redirect: '/' }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;

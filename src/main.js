import './assets/css/app.css';
import { createApp, reactive } from 'vue';
import App from './App.vue';
import router from './router';

const app = createApp(App);

// Mock translations and shared state
const sharedData = reactive({
    locale: 'ar',
    translations: {},
    auth: {
        user: null, // Set to some mock user if testing dashboards
    },
    flash: {
        success: null,
        error: null,
    }
});

// Load translations
// Load translations
const arTranslations = {};
const enTranslations = {};

const translations = {
    ar: arTranslations,
    en: enTranslations
};

sharedData.translations = arTranslations;

// Switch Language function
const switchLanguage = (lang) => {
    sharedData.locale = lang;
    sharedData.translations = translations[lang] || translations.ar;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
};

// Provide for usePage mock
app.provide('inertia-props', sharedData);
app.provide('switch-language', switchLanguage);

// Global property mirroring Inertia's $page.props
app.config.globalProperties.$page = {
    props: sharedData
};

// Mock Ziggy route helper
app.config.globalProperties.route = (name, params) => {
    // Simple shim: if it's lang.switch, we handle it specially if we wanted, 
    // but better to just return a dummy or the URL.
    // For lang.switch specifically:
    if (name === 'lang.switch') return `#/lang/${params}`;
    return '#';
};

// Simple translation helper mirroring Inertia/Laravel style if needed
// though components use $page.props.translations directly in most cases
app.config.globalProperties.trans = (key) => {
    return sharedData.translations[key] || key;
};

app.use(router);
app.mount('#app');

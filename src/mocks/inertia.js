import { h, defineComponent, inject, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';

// Mock Link component
export const Link = defineComponent({
    props: {
        href: String,
        method: { type: String, default: 'get' },
        as: { type: String, default: 'a' }
    },
    setup(props, { slots }) {
        const router = useRouter();

        const navigate = (e) => {
            e.preventDefault();
            if (props.href && props.href.startsWith('#/lang/')) {
                const lang = props.href.split('/').pop();
                const switchLang = inject('switch-language');
                if (switchLang) switchLang(lang);
                return;
            }
            if (props.method.toLowerCase() !== 'get') {
                console.warn('Inertia mock: non-GET methods not supported in pure-frontend mode');
                return;
            }
            router.push(props.href);
        };

        return () => h(props.as, {
            href: props.href,
            onClick: navigate
        }, slots);
    }
});

// Mock Head component (does nothing for now, could use vue-meta or similar)
export const Head = defineComponent({
    props: { title: String },
    setup() { return () => null; }
});

// Mock usePage
export const usePage = () => {
    // In main.js we attached sharedData to app.config.globalProperties.$page.props
    // But inside components we can't easily access globalProperties.
    // We should have used provide/inject. I will update main.js to provide it.
    const props = inject('inertia-props');
    return { props };
};

// Mock router
export const router = {
    get: (url) => { window.location.href = url; }, // Basic fallback
    post: () => { console.warn('Inertia mock: POST not supported'); },
    // Add other methods if used
};

export const useForm = () => {
    return {
        post: () => { },
        processing: false,
        errors: {},
        reset: () => { },
        // ...
    }
}

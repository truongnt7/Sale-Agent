<script>
import SnackbarContainer from './components/SnackBar/Container.vue';

export default {
  components: { SnackbarContainer },
  data() {
    return { theme: 'light' };
  },
  mounted() {
    this.setColorTheme();
    this.listenToThemeChanges();
    this.setLocale(window.chatwootConfig.selectedLocale);
    this.onToggleTheme = () => this.toggleColorTheme();
    window.addEventListener('unichat-toggle-theme', this.onToggleTheme);
  },
  beforeUnmount() {
    window.removeEventListener('unichat-toggle-theme', this.onToggleTheme);
  },
  methods: {
    toggleColorTheme() {
      const next = this.theme === 'dark' ? 'light' : 'dark';
      this.applyTheme(next);
    },
    applyTheme(next) {
      this.theme = next;
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.documentElement.style.setProperty('color-scheme', next);
    },
    setColorTheme() {
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      this.applyTheme(prefersDark ? 'dark' : 'light');
    },
    listenToThemeChanges() {
      const mql = window.matchMedia('(prefers-color-scheme: dark)');

      mql.onchange = e => {
        this.applyTheme(e.matches ? 'dark' : 'light');
      };
    },
    setLocale(locale) {
      if (locale) {
        this.$root.$i18n.locale = locale;
      }
    },
  },
};
</script>

<template>
  <div class="h-full min-h-screen w-full antialiased" :class="theme">
    <router-view />
    <SnackbarContainer />
  </div>
</template>

<style lang="scss">
@tailwind base;
@tailwind components;
@tailwind utilities;

@import '../dashboard/assets/scss/next-colors';

html,
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    Oxygen-Sans, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
  @apply h-full w-full;

  input,
  select {
    outline: none;
  }
}

.text-link {
  @apply text-n-blue-11 font-medium hover:text-n-blue-12;
}

.v-popper--theme-tooltip .v-popper__inner {
  background: black !important;
  font-size: 0.75rem;
  padding: 4px 8px !important;
  border-radius: 6px;
  font-weight: 400;
}

.v-popper--theme-tooltip .v-popper__arrow-container {
  display: none;
}
</style>

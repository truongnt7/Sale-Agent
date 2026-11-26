<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useMapGetter } from 'dashboard/composables/store';
import Icon from 'dashboard/components-next/icon/Icon.vue';

const { t, locale } = useI18n();
const globalConfig = useMapGetter('globalConfig/get');

const installationName = computed(
  () => globalConfig.value?.installationName || 'uniChat'
);
const channels = computed(() =>
  t('LANDING.CHANNELS.ITEMS')
    .split(',')
    .map(item => item.trim())
);
const features = computed(() => [
  {
    icon: 'i-lucide-inbox',
    title: t('LANDING.FEATURES.INBOX.TITLE'),
    body: t('LANDING.FEATURES.INBOX.BODY'),
  },
  {
    icon: 'i-lucide-users-round',
    title: t('LANDING.FEATURES.CUSTOMERS.TITLE'),
    body: t('LANDING.FEATURES.CUSTOMERS.BODY'),
  },
  {
    icon: 'i-lucide-bot',
    title: t('LANDING.FEATURES.AI.TITLE'),
    body: t('LANDING.FEATURES.AI.BODY'),
  },
  {
    icon: 'i-lucide-chart-no-axes-column',
    title: t('LANDING.FEATURES.REPORTS.TITLE'),
    body: t('LANDING.FEATURES.REPORTS.BODY'),
  },
]);
const steps = computed(() => [
  {
    index: '01',
    title: t('LANDING.STEPS.ONE.TITLE'),
    body: t('LANDING.STEPS.ONE.BODY'),
  },
  {
    index: '02',
    title: t('LANDING.STEPS.TWO.TITLE'),
    body: t('LANDING.STEPS.TWO.BODY'),
  },
  {
    index: '03',
    title: t('LANDING.STEPS.THREE.TITLE'),
    body: t('LANDING.STEPS.THREE.BODY'),
  },
]);

const setLocale = next => {
  locale.value = next;
};

const toggleTheme = () => {
  window.dispatchEvent(new CustomEvent('unichat-toggle-theme'));
};
</script>

<template>
  <div
    class="relative min-h-screen overflow-hidden bg-n-background text-n-slate-12"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(var(--border-weak)/0.9)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--border-weak)/0.9)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
    />

    <div
      class="relative mx-auto flex w-full max-w-6xl flex-col px-5 pb-16 pt-5 sm:px-8"
    >
      <header class="flex items-center justify-between gap-4">
        <a href="/" class="flex items-center">
          <img
            :src="globalConfig.logo"
            :alt="installationName"
            class="h-8 w-auto dark:hidden"
          />
          <img
            :src="globalConfig.logoDark"
            :alt="installationName"
            class="hidden h-8 w-auto dark:block"
          />
        </a>
        <div class="flex items-center gap-2">
          <div class="flex rounded-full bg-n-alpha-1 p-1 text-xs font-medium">
            <button
              type="button"
              class="rounded-full px-2.5 py-1"
              :class="
                locale === 'vi' ? 'bg-n-brand text-n-black' : 'text-n-slate-11'
              "
              @click="setLocale('vi')"
            >
              {{ t('LANDING.NAV.VI') }}
            </button>
            <button
              type="button"
              class="rounded-full px-2.5 py-1"
              :class="
                locale === 'en' ? 'bg-n-brand text-n-black' : 'text-n-slate-11'
              "
              @click="setLocale('en')"
            >
              {{ t('LANDING.NAV.EN') }}
            </button>
          </div>
          <button
            type="button"
            class="inline-flex size-9 items-center justify-center rounded-full text-n-slate-12 outline outline-1 outline-n-strong"
            :aria-label="t('LANDING.NAV.THEME')"
            @click="toggleTheme"
          >
            <Icon icon="i-lucide-sun-moon" class="size-4" />
          </button>
          <router-link
            to="/app/login"
            class="hidden h-9 items-center rounded-full px-4 text-sm font-medium text-n-slate-12 outline outline-1 outline-n-strong sm:inline-flex"
          >
            {{ t('LANDING.NAV.LOGIN') }}
          </router-link>
        </div>
      </header>

      <section
        class="grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24"
      >
        <div>
          <p class="text-sm font-medium text-n-slate-11">
            {{ t('LANDING.HERO.EYEBROW') }}
          </p>
          <h1
            class="mt-4 max-w-xl text-5xl font-semibold tracking-tight sm:text-6xl"
          >
            {{ t('LANDING.HERO.TITLE') }}
          </h1>
          <p
            class="mt-5 max-w-xl text-base leading-7 text-n-slate-11 sm:text-lg"
          >
            {{ t('LANDING.HERO.BODY') }}
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <router-link
              to="/app/login"
              class="inline-flex h-12 items-center rounded-xl bg-n-brand px-5 text-base font-medium text-n-black"
            >
              {{ t('LANDING.HERO.PRIMARY') }}
              <Icon icon="i-lucide-arrow-right" class="ms-2 size-4" />
            </router-link>
            <router-link
              to="/app/login"
              class="inline-flex h-12 items-center rounded-xl px-5 text-base font-medium text-n-slate-12 outline outline-1 outline-n-strong"
            >
              {{ t('LANDING.HERO.SECONDARY') }}
            </router-link>
          </div>
        </div>

        <div
          class="rounded-3xl border border-n-weak bg-n-surface-1 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.18)]"
          aria-hidden="true"
        >
          <div class="flex items-center justify-between px-2 py-2">
            <p class="text-sm font-medium">{{ t('LANDING.PREVIEW.TITLE') }}</p>
            <span
              class="rounded-full bg-n-blue-3 px-2 py-0.5 text-xs font-medium text-n-blue-11"
            >
              {{ t('LANDING.PREVIEW.OPEN') }}
            </span>
          </div>
          <div class="mt-2 rounded-2xl bg-n-brand/15 px-3 py-3">
            <div class="flex items-center justify-between gap-3">
              <p class="text-sm font-medium">
                {{ t('LANDING.PREVIEW.FIRST_NAME') }}
              </p>
              <span class="text-xs text-n-slate-11">{{
                t('LANDING.PREVIEW.WEBSITE')
              }}</span>
            </div>
            <p class="mt-1 text-sm text-n-slate-11">
              {{ t('LANDING.PREVIEW.WAITING') }}
            </p>
          </div>
          <div class="px-3 py-3">
            <p class="text-sm font-medium">
              {{ t('LANDING.PREVIEW.SECOND_NAME') }}
            </p>
            <p class="mt-1 text-sm text-n-slate-11">
              {{ t('LANDING.PREVIEW.MINE') }}
            </p>
          </div>
          <p
            class="mx-2 mb-2 rounded-xl bg-n-solid-blue px-3 py-2 text-sm text-n-blue-text"
          >
            {{ t('LANDING.PREVIEW.NOTE') }}
          </p>
        </div>
      </section>

      <section>
        <h2 class="text-3xl font-semibold tracking-tight">
          {{ t('LANDING.FEATURES.TITLE') }}
        </h2>
        <p class="mt-3 max-w-2xl text-n-slate-11">
          {{ t('LANDING.FEATURES.LEAD') }}
        </p>
        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <article
            v-for="feature in features"
            :key="feature.title"
            class="rounded-2xl border border-n-weak bg-n-surface-1 p-5"
          >
            <Icon :icon="feature.icon" class="size-5 text-n-slate-12" />
            <h3 class="mt-4 text-lg font-medium">{{ feature.title }}</h3>
            <p class="mt-2 text-sm leading-6 text-n-slate-11">
              {{ feature.body }}
            </p>
          </article>
        </div>
      </section>

      <section class="mt-16">
        <h2 class="text-3xl font-semibold tracking-tight">
          {{ t('LANDING.STEPS.TITLE') }}
        </h2>
        <ol class="mt-8 grid gap-4 lg:grid-cols-3">
          <li
            v-for="step in steps"
            :key="step.index"
            class="rounded-2xl border border-n-weak p-5"
          >
            <p class="text-sm font-medium text-n-blue-text">{{ step.index }}</p>
            <h3 class="mt-3 text-lg font-medium">{{ step.title }}</h3>
            <p class="mt-2 text-sm leading-6 text-n-slate-11">
              {{ step.body }}
            </p>
          </li>
        </ol>
      </section>

      <section class="mt-16">
        <h2 class="text-sm font-medium text-n-slate-11">
          {{ t('LANDING.CHANNELS.TITLE') }}
        </h2>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li
            v-for="channel in channels"
            :key="channel"
            class="rounded-full border border-n-weak px-3 py-1.5 text-sm"
          >
            {{ channel }}
          </li>
        </ul>
      </section>

      <footer
        class="mt-16 flex flex-col gap-4 border-t border-n-weak pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="max-w-xl text-sm text-n-slate-11">
          {{ t('LANDING.FOOTER') }}
        </p>
        <router-link
          to="/app/login"
          class="text-sm font-medium text-n-slate-12"
        >
          {{ installationName }}
        </router-link>
      </footer>
    </div>
  </div>
</template>

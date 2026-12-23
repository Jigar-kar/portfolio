<script setup lang="ts">
import { computed } from "vue";
import { projectIds, projectModules } from "./content/projects";
import { social } from "./content/social";
import { locale } from "./i18n/store";
import { useTranslations } from "./i18n/composables/useTranslations";

useTranslations();
const hindi = computed(() => locale.value === "hi");
const projects = computed(() =>
  projectIds.map((id) => ({
    id,
    ...projectModules[hindi.value ? "hi" : "en"][id].default,
  })),
);
const current = computed(() => projects.value.find((p) => location.pathname === "/project/" + p.id));
const feature = computed(() => projects.value[0]);
const resume = "https://raw.githubusercontent.com/Jigar-kar/resume/main/Jigar-kar_Resume.pdf";
</script>

<template>
  <header>
    <a class="signature" href="/" aria-label="Kar Jigar"><b>KJ</b> Kar Jigar</a>
    <nav>
      <a href="/#work">{{ hindi ? "प्रोजेक्ट्स" : "Work" }}</a>
      <a href="/#contact">{{ hindi ? "संपर्क" : "Contact" }}</a>
      <button @click="locale = hindi ? 'en' : 'hi'" :aria-label="hindi ? 'English' : 'हिंदी'">
        {{ hindi ? "EN" : "हिं" }}
      </button>
    </nav>
  </header>
  <main v-if="!current">
    <section class="hero">
      <div>
        <p class="label">{{ hindi ? "फ्लटर डेवलपर · भारत" : "Flutter developer · India" }}</p>
        <h1>Kar <i>Jigar.</i></h1>
        <p class="intro">
          {{
            hindi
              ? "मैं Flutter और Firebase से मोबाइल ऐप बनाता हूँ। मेरे काम में व्यक्तिगत वित्त और शिक्षा के लिए ऐप शामिल हैं।"
              : "I build cross-platform apps with Flutter and Firebase, from personal finance tools to software for college life."
          }}
        </p>
        <a class="action" href="#work">{{ hindi ? "मेरा काम" : "Explore my work" }} ↓</a>
        <a class="secondary" :href="resume">{{ hindi ? "रिज़्यूमे" : "Résumé" }} ↗</a>
      </div>
      <a class="feature" :href="'/project/' + feature.id">
        <img :src="feature.components[0].props.src" :alt="feature.components[0].props.alt" />
        <span
          ><strong>{{ feature.title }}</strong
          ><span>{{ hindi ? "प्रोजेक्ट देखें" : "View project" }} ↗</span></span
        >
      </a>
    </section>
    <section id="work">
      <h2>{{ hindi ? "चुनिंदा प्रोजेक्ट्स" : "Selected work" }}</h2>
      <div class="projects">
        <a v-for="p in projects" :key="p.id" class="card" :href="'/project/' + p.id">
          <img loading="lazy" :src="p.components[0].props.src" :alt="p.components[0].props.alt" />
          <div>
            <small>{{ p.tags.join(" / ") }}</small>
            <h3>{{ p.title }}</h3>
            <p>{{ p.description?.replace(/^.*? — /, "") }}</p>
          </div>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  </main>
  <main v-else class="detail">
    <a href="/#work">← {{ hindi ? "प्रोजेक्ट्स" : "Selected work" }}</a>
    <p class="label">{{ current.tags.join(" / ") }}</p>
    <h1>{{ current.title }}</h1>
    <p class="intro">{{ current.description }}</p>
    <a v-if="current.source" class="action" :href="current.source">GitHub ↗</a>
    <a v-if="current.live" class="secondary" :href="current.live">{{ hindi ? "लाइव देखें" : "Live view" }} ↗</a>
    <figure v-for="item in current.components" :key="item.props.src">
      <img :src="item.props.src" :alt="item.props.alt" />
      <figcaption>{{ item.props.caption }}</figcaption>
    </figure>
  </main>
  <footer id="contact">
    <h2>{{ hindi ? "संपर्क करें" : "Get in touch" }}</h2>
    <a class="email" :href="social[0].url">karjigar56@gmail.com ↗</a>
    <div class="links">
      <a v-for="item in social.slice(1)" :href="item.url" :key="item.name">{{ item.name }}</a>
    </div>
    <div class="credits">
      <a href="https://kar-jigar.com">© Kar Jigar</a><a href="/privacy.html">Privacy</a><a href="/legal.html">Legal</a>
    </div>
  </footer>
</template>

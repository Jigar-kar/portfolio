<script setup lang="ts">
import Button from "../../../components/Button.vue";


import { t } from "../../../i18n/utils/translate";

const RESUME_URL = "https://raw.githubusercontent.com/Jigar-kar/resume/main/Jigar-kar_Resume.pdf";

async function downloadResume() {
  try {
    const res = await fetch(RESUME_URL);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Jigar-kar_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    // fallback: open in new tab
    window.open(RESUME_URL, "_blank");
  }
}
</script>

<template>
  <div class="hero">
    <div class="hero-content grid">
      <div class="hero-content-inner" id="hero-content-inner">
        <div class="hero-content-copys">
          <p class="hero-role">{{ t("job-title") }}</p>
          <h1 class="hero-title">Kar<br />Jigar</h1>
          <p class="hero-stack">Flutter <span>·</span> Firebase <span>·</span> REST APIs</p>
          <button
            class="hero-content-button"
            @click="downloadResume"
            id="hero-download-resume-btn"
          >
            <Button variant="accent" size="md" render-as="div">
              ⬇ Download Resume
            </Button>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hero {
  max-height: calc(var(--lvh) * 100);
  height: calc(var(--lvh) * 100);
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;

  &-content {
    align-items: center;
    justify-content: center;
    height: 46%;

    @include mixins.landscape {
      height: 100%;

      @include mixins.mq("md") {
        padding-bottom: 30%;
      }

      @include mixins.mq("lg") {
        padding-bottom: 5%;
      }
    }

    &-inner {
      transform-origin: center center;
      grid-column: 1 / 13;
      gap: var(--space-xxl);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: fit-content;
      position: relative;
      left: 50%;
      transform: translateX(-50%);

      @include mixins.landscape {
        left: 0;
        transform: translateX(0);
        grid-column: 2 / 13;
        width: fit-content;
      }
    }

    &-copys {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      position: relative;

      @include mixins.mq("md") {
        gap: var(--space-md);
      }
    }

    &-button {
      width: fit-content;
      position: relative;
      z-index: 20;
      margin-top: var(--space-sm);
      /* reset native <button> styles */
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: -0.055em;
    line-height: 0.9;
    font-size: var(--font-size-title-lg);

    @include mixins.landscape {
      font-size: var(--font-size-title-lg);
    }

    @include mixins.landscape-large {
      @include mixins.mq("sm") {
        font-size: var(--font-size-title-xl);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xxl);
      }
    }
  }

  &-role {
    font-weight: 700;
    font-size: clamp(12px, 1vw, 16px);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border-left: 3px solid currentColor;
    padding-left: 0.7em;
  }

  &-stack {
    font-size: clamp(14px, 1.2vw, 18px);
    font-weight: 700;
    span { padding-inline: 0.18em; }
  }
}
</style>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

const titles = ref(['这是一段', '长长的', '标题文字']);

const splitText = (text: string) => Array.from(text);

// onMounted(() => {
//   document.querySelectorAll('.title').forEach((el) => {
//     const title = el.textContent
//       .split('')
//       .map((t) => `<span>${t}</span>`)
//       .join('');
//     el.innerHTML = title;
//   });

//   document.querySelectorAll('.title span').forEach((el, i) => {
//     el.style.setProperty('--delay', `${i * 0.1}s`);
//   });
// });

onMounted(() => {
  setTimeout(() => {
    titles.value.push('二级标题是这样的');
  }, 5000);
});
</script>

<template>
  <div class="main">
    <p class="title" v-for="p in titles">
      <span v-for="(char, idx) in splitText(p)" :style="{ '--delay': `${idx * 0.1}s` }">
        {{ char }}
      </span>
    </p>
  </div>
</template>

<style lang="scss" scoped>
.main {
  padding-top: 60px;
  margin: 0;
  font-size: 20px;
  background: linear-gradient(to bottom, #405166 0%, #656f6f 100%);
  height: 100vh;
  box-sizing: border-box;
}
.title {
  font-size: 42px;
  transform: rotate(-10deg);
  display: flex;
  justify-content: center;
}
.title:nth-child(1) {
  color: #e55643;
}
.title:nth-child(2) {
  color: #2b9f5e;
}
.title:nth-child(3) {
  color: #f1c83c;
}

.title :deep(span) {
  transform: skew(-14deg);
  text-shadow: 1px 1px #533d4a, 2px 2px #533d4a, 3px 3px #533d4a, 4px 4px #533d4a, 5px 5px #533d4a;
  opacity: 0;
  animation: jump 1s cubic-bezier(0.46, -0.02, 0.65, 1.64) forwards var(--delay);
}

@keyframes jump {
  from {
    transform: skew(-14deg) translateY(300%);
    opacity: 0;
  }
  to {
    transform: skew(-14deg) translateY(0px);
    opacity: 1;
  }
}
</style>

<script setup lang="ts"></script>

<template>
  <div class="body">
    <div class="container-text">
      <p>
        One of my favorite features of macOS is QuickLook, activated by pressing the spacebar when you have a file
        highlighted in the Finder, it enables you to view the contents of a file without having to open an application.
        The problem is that there are many file types that don't have native support, including compressed files,
        certain video formats and Markdown. Luckily Apple permits plugins for the QuickLook architecture and the Apple
        development community has a great many of them free to download and install.
      </p>
      <p class="eraser">
        <span class="text">
          One of my favorite features of macOS is QuickLook, activated by pressing the spacebar when you have a file
          highlighted in the Finder, it enables you to view the contents of a file without having to open an
          application. The problem is that there are many file types that don't have native support, including
          compressed files, certain video formats and Markdown. Luckily Apple permits plugins for the QuickLook
          architecture and the Apple development community has a great many of them free to download and install.
        </span>
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.body {
  --bgColor: #000;
  height: 100vh;
  background-color: var(--bgColor);
  overflow: hidden;
}
.container-text {
  position: relative;
  color: #fff;
  width: 80%;
  margin: 100px auto;

  p {
    line-height: 2;
    text-indent: 2em;
    font-size: 18px;
  }
}
.eraser {
  position: absolute;
  inset: 0;
}

// 渐变色动画
.text {
  --len: 0%;
  background: linear-gradient(to right, transparent var(--len), var(--bgColor) 0);
  color: transparent;
  transition: --len 1s 150ms;
  &:hover {
    --len: 100%;
  }
}

.text2 {
  --len: 0%;
  background: linear-gradient(to right, transparent var(--len), var(--bgColor) calc(var(--len) + 200px));
  color: transparent;
  // 动画结束后保持最终状态
  animation: erase 20s linear forwards;
}

@property --len {
  syntax: '<percentage>';
  initial-value: 0%;
  inherits: false;
}

@keyframes erase {
  to {
    --len: 100%;
  }
}
</style>

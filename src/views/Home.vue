<script setup lang="ts">
import { navs } from '@/routes';
</script>

<template>
  <div class="w-200 m-auto pt-10">
    <h1 class="text-2xl font-bold mb-5">导航列表：</h1>
    <nav>
      <ul>
        <li v-for="route in navs" :key="route.path">
          ➡️
          <router-link :to="route.path" class="text-blue-500 hover:text-blue-700">
            {{ route.name ?? route.path.slice(1) }}
          </router-link>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style lang="scss" scoped></style>

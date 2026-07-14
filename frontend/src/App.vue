<template>
  <div class="min-h-screen bg-gray-950">
    <!-- 全局焦散水面背景 -->
    <CausticPool />
    
    <!-- 导航栏 -->
    <Navbar />
    
    <!-- 主内容区域 -->
    <main>
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import CausticPool from './components/CausticPool.vue'
import Navbar from './components/layout/Navbar.vue'
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s ease-[cubic-bezier(0.16,1,0.3,1)];
}

.page-enter-from {
  opacity: 0;
  transform: translateY(1rem);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-1rem);
}
</style>

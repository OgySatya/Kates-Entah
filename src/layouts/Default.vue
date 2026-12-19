<script setup>
import { ref } from "vue";
import { RouterView, useRoute } from "vue-router";

const sidebarOpen = ref(false);
const route = useRoute();

const menuItems = [
  { name: "Dashboard", path: "/", icon: "▦" },
  { name: "Profile", path: "/profile", icon: "👤" },
  { name: "Settings", path: "/settings", icon: "⚙" },
];
</script>

<template>
  <div class="min-h-screen bg-base-200">
    <!-- Mobile navbar -->
    <!-- <header class="navbar bg-base-100 shadow-sm lg:hidden">
      <button
        class="btn btn-square btn-ghost"
        aria-label="Toggle sidebar"
        @click="sidebarOpen = !sidebarOpen"
      >
        ☰
      </button>

      <span class="ml-3 text-xl font-bold text-primary"> MyApp </span>
    </header> -->

    <div class="flex min-h-screen">
      <!-- Sidebar -->
      <!-- <aside
        class="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-base-300 bg-base-100 transition-transform lg:static lg:translate-x-0"
        :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
      >
        <div class="border-b border-base-300 p-6">
          <h1 class="text-2xl font-bold text-primary">MyApp</h1>
          <p class="text-sm text-base-content/60">Admin Panel</p>
        </div>

        <ul class="menu flex-1 gap-2 p-4">
          <li class="menu-title">
            <span>MAIN MENU</span>
          </li>

          <li v-for="item in menuItems" :key="item.path">
            <RouterLink
              :to="item.path"
              :class="{
                active: route.path === item.path,
              }"
              @click="sidebarOpen = false"
            >
              <span class="text-lg">{{ item.icon }}</span>
              {{ item.name }}
            </RouterLink>
          </li>
        </ul>

        <div class="border-t border-base-300 p-4">
          <div class="flex items-center gap-3">
            <div class="avatar">
              <div class="w-10 rounded-full">
                <img src="https://i.pravatar.cc/100?img=12" alt="User avatar" />
              </div>
            </div>

            <div class="min-w-0">
              <p class="truncate font-semibold">John Doe</p>
              <p class="text-xs text-base-content/60">Administrator</p>
            </div>
          </div>
        </div>
      </aside> -->

      <!-- Mobile overlay -->
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 z-40 bg-black/40 lg:hidden"
        @click="sidebarOpen = false"
      ></div>

      <!-- Main area -->
      <div class="min-w-0 flex-1">
        <!-- Desktop navbar -->
        <header class="navbar border-b border-base-300 bg-base-100 px-6">
          <div class="flex-1">
            <span class="text-sm text-base-content/60">
              TERMINAL TIPE A SELOAJI PONOROGO
            </span>
          </div>

          <div class="flex items-center gap-3">
            <button class="btn btn-ghost btn-sm">Notifications</button>
            <RouterLink :to="'/'" class="btn btn-accent btn-sm">
              Logut
            </RouterLink>
          </div>
        </header>

        <!-- Dynamic page content -->
        <main class="p-4 sm:p-6 lg:p-8">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>

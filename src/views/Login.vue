
<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { supabase } from '../utils/supabase'
import type { User } from '../types/user'
const loading = ref(true)
const errorMessage = ref('')
const users = ref<User[]>([])

const groupA = computed(() =>
  users.value.filter(user => user.group === 'A')
)

const groupB = computed(() =>
  users.value.filter(user => user.group === 'B')
)

const groupC = computed(() =>
  users.value.filter(user => user.group === 'C')
)

async function getUsers() {
  loading.value = true
  errorMessage.value = ''

  const { data, error } = await supabase
    .from('users')
    .select('*')

  if (error) {
    console.error('Supabase error:', error.message)
    errorMessage.value = error.message
    users.value = []
  } else {
    console.log('Users returned:', data)
    users.value = data ?? []
  }

  loading.value = false
}

onMounted(getUsers)


</script>

<template>
  <div class="p-4">
    <p v-if="loading">Loading users...</p>

    <p v-else-if="errorMessage" class="text-error">
      Error: {{ errorMessage }}
    </p>

   
  
   <section class="px-5 mx-auto">
<h1 class="text-2xl font-bold">Kumpulan Kates Entah</h1>
<h1>Anti Sambat!!!</h1>
<main class="mx-auto grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
<div class="bg-base-300 border-2 rounded-md ">
  <h1 class="p-4 pb-2 text-xl opacity-60 tracking-wide">Regu A</h1>
  <ul class="list bg-base-100 rounded-box shadow-md">
  <li class="list-row" v-for="user in groupA" :key="user.id">
    <div>
      <div>{{ user.name }}</div>
      <div class="text-xs uppercase font-semibold opacity-60">{{ user.nip }}</div>
    </div>
<RouterLink
  :to="`/users/${user.id}/profile`"
  class="btn btn-primary btn-sm"
>
  Masuk
</RouterLink>
  </li>
</ul>
</div>

  <div class="bg-base-300 border-2 rounded-md ">
    <h1 class="p-4 pb-2 text-xl opacity-60 tracking-wide">Regu B</h1>
    <ul class="list bg-base-100 rounded-box shadow-md">
    <li class="list-row" v-for="user in groupB" :key="user.id">
      <div>
        <div>{{ user.name }}</div>
        <div class="text-xs uppercase font-semibold opacity-60">{{ user.nip }}</div>
      </div>
      <button class="btn btn-square btn-ghost justify-end">
        <svg aria-label="Favorite" class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg>
      </button>
    </li>
  </ul>
  </div>
    <div class="bg-base-300 border-2 rounded-md ">
    <h1 class="p-4 pb-2 text-xl opacity-60 tracking-wide">Regu C</h1>
    <ul class="list bg-base-100 rounded-box shadow-md">
    <li class="list-row" v-for="user in groupC" :key="user.id">
      <div>
        <div>{{ user.name }}</div>
        <div class="text-xs uppercase font-semibold opacity-60">{{ user.nip }}</div>
      </div>
      <button class="btn btn-square btn-ghost justify-end">
        <svg aria-label="Favorite" class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg>
      </button>
    </li>
  </ul>
  </div>
  </main>
   </section>
   
   </div>
</template>


<script setup lang="ts">
import { ref } from 'vue'
import { supabase } from '../utils/supabase'


const name = ref('')
const username = ref('')
const group = ref('')
const nip = ref('')
const loading = ref(false)
const message = ref('')
const isError = ref(false)

async function createUser() {
  loading.value = true
  message.value = ''
  isError.value = false

  try {
    const { data, error } = await supabase
      .from('users')
      .insert({
        name: name.value,
        username: username.value,
        nip: nip.value,
        group: group.value
      })
      .select()
      .single()

    if (error) throw error

    message.value = 'User created successfully!'
    console.log('New user:', data)

    name.value = ''
    nip.value = ''
  } catch (error: unknown) {
    isError.value = true
    message.value =
      error instanceof Error ? error.message : 'Failed to create user'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="card bg-base-100 shadow-xl max-w-md">
    <div class="card-body">
      <h2 class="card-title">Create User</h2>

      <form @submit.prevent="createUser" class="space-y-4">
        <label class="form-control w-full">
          <span class="label-text mb-2">Name</span>
          <input
            v-model="name"
            type="text"
            placeholder="Enter name"
            class="input input-bordered w-full"
            required
          />
        </label>
         <label class="form-control w-full">
          <span class="label-text mb-2">Username</span>
          <input
            v-model="username"
            type="text"
            placeholder="Enter username"
            class="input input-bordered w-full"
            required
          />
        </label>

        <label class="form-control w-full">
          <span class="label-text mb-2">nip</span>
          <input
            v-model="nip"
            type="nip"
            placeholder="Enter nip"
            class="input input-bordered w-full"
            required
          />
        </label>
         <label class="form-control w-full">
          <span class="label-text mb-2">Group</span>
          <input
            v-model="group"
            type="text"
            placeholder="Enter group"
            class="input input-bordered w-full"
            required
          />
        </label>

        <button
          type="submit"
          class="btn btn-primary w-full"
          :disabled="loading"
        >
          {{ loading ? 'Saving...' : 'Create User' }}
        </button>
      </form>

      <p
        v-if="message"
        :class="isError ? 'text-error' : 'text-success'"
      >
        {{ message }}
      </p>
    </div>
  </div>
</template>

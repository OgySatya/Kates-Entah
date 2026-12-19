<script setup lang="ts">
import { ref, onMounted } from "vue";
import { supabase } from "../utils/supabase";
import { months } from "../components/months";
import type { User } from "../types/user";
import ImageUploadModal from "../components/ImageUploadModal.vue";
import { useRoute } from "vue-router";

const selectedMonth = ref<number>(new Date().getMonth() + 1);

const userData = ref<User>();
const jobId = ref<number>();
const jobData = ref<any>();

const route = useRoute();

const userId = route.params.id;

async function getUser() {
  const { data, error } = await supabase
    .from("users")
    .select(
      `
      *,
      jabatans (
        name
      )
    `,
    )
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Supabase error:", error.message);
    return;
  }

  userData.value = data;
  jobId.value = data.jabatan_id;
}

async function getJobs() {
  if (!jobId.value) return;

  const { data, error } = await supabase
    .from("tugas")
    .select(
      `
    *,
    targets (
      *,
      image (name)
    )
  `,
    )
    .eq("jabatan_id", jobId.value)
    .eq("targets.image.user_id", userId);

  if (error) {
    console.error("Supabase error:", error.message);
    return;
  }

  jobData.value = data;
  console.log("Job data:", jobData.value);
}
const currentYear = new Date().getFullYear();

const years = [currentYear - 1, currentYear, currentYear + 1];

const selectedYear = ref(currentYear);
onMounted(async () => {
  await getUser();
  await getJobs();
});
const targetId = ref<number | null>(null);
function closeModal() {
  targetId.value = null;
  getJobs();
  setTimeout(() => {
    upload.close();
  }, 2000);
}
</script>

<template>
  <dialog id="upload" class="modal">
    <div class="modal-box">
      <form method="dialog">
        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
          ✕
        </button>
      </form>
      <ImageUploadModal
        @close="closeModal"
        :target="targetId"
        :user="userId"
        :name="userData?.name"
      />
    </div>
  </dialog>
  <div class="mb-5 grid mx-auto px-2 w-full">
    <div class="grid">
      <h1 class="text-xl font-bold">{{ userData?.name }}</h1>
      <p class="text-base-content/80">
        {{ userData?.nip }}
      </p>
      <p class="text-base-content/60">
        {{ userData?.jabatans?.name }}
      </p>
    </div>
    <div class="flex mt-3 gap-2 items-center">
      <h2 class="font-bold">Laporan E-Kinerja</h2>
      <div class="flex">
        <select v-model="selectedMonth" class="w-fit select select-ghost">
          <option
            v-for="month in months"
            :key="month.value"
            :value="month.value"
          >
            {{ month.label }}
          </option>
        </select>
      </div>
      <div class="inline-flex items-center">
        <select v-model="selectedYear" class="select select-ghost w-fit">
          <option v-for="year in years" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>
    </div>
  </div>

  <div class="" v-for="job in jobData" :key="job.id">
    <div class="card bg-base-100 shadow mb-6">
      <div class="card-body">
        <div class="font-bold flex text-info">
          <span class="mr-2"
            >{{ String.fromCharCode(65 + jobData.indexOf(job)) }}.</span
          >
          <span>{{ job.name }}</span>
        </div>

        <div class="grid w-full">
          <div
            v-for="target in job.targets"
            :key="target.id"
            class="flex items-center gap-4"
          >
            <div class="grid w-full">
              <div
                class="p-2 rounded-md border-2 w-full my-2 justify-between flex items-center"
              >
                <p>{{ target.name }}</p>
              </div>

              <div class="grid grid-cols-3 gap-2 p-2 lg:grid-cols-5">
                <div
                  v-for="image in target.image"
                  :key="image.id"
                  class="relative"
                >
                  <img
                    :src="image.name"
                    alt="Target Image"
                    class="h-20 object-cover rounded lg:h-28 w-full"
                  />
                  <button
                    class="btn btn-circle btn-xs btn-error absolute top-1 right-1"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div class="flex justify-between px-2">
                <RouterLink :to="`/`" class="btn btn-primary btn-xs">
                  Rekap PDF
                </RouterLink>
                <button
                  onclick="upload.showModal()"
                  @click="targetId = target.id"
                  class="btn btn-secondary btn-xs"
                >
                  Tambah Foto
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

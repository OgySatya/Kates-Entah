<script setup lang="ts">
import { ref, onUnmounted } from "vue";
import { supabase } from "../utils/supabase";
import { compressImage } from "../utils/compressImage";

const files = ref<File[]>([]);
const previews = ref<string[]>([]);
const uploading = ref(false);
const progress = ref(0);
const uploadedUrls = ref<string[]>([]);
const errorMessage = ref("");
interface Props {
  target: number;
  user: number;
  name: string;
}
const props = defineProps<Props>();
function selectImages(event: Event) {
  const input = event.target as HTMLInputElement;
  const selected = Array.from(input.files || []);

  // Release old preview URLs
  previews.value.forEach((url) => URL.revokeObjectURL(url));

  files.value = selected;
  previews.value = selected.map((file) => URL.createObjectURL(file));
  uploadedUrls.value = [];
  errorMessage.value = "";
}

function removeImage(index: number) {
  URL.revokeObjectURL(previews.value[index]);
  previews.value.splice(index, 1);
  files.value.splice(index, 1);
}

async function uploadImages() {
  if (!files.value.length) return;

  uploading.value = true;
  progress.value = 0;
  errorMessage.value = "";
  uploadedUrls.value = [];

  const urls: string[] = [];

  try {
    for (let i = 0; i < files.value.length; i++) {
      const compressed = await compressImage(files.value[i], 100);

      const fileName = `${props.name}-${Date.now()}.jpg`;

      const { data, error } = await supabase.storage
        .from("images")
        .upload(fileName, compressed, {
          contentType: "image/jpeg",
        });

      if (error) throw error;

      const { data: publicData } = supabase.storage
        .from("images")
        .getPublicUrl(data.path);
      const { error: dbError } = await supabase.from("image").insert({
        name: publicData.publicUrl,
        target_id: props.target,
        user_id: props.user,
      });

      if (dbError) throw dbError;
      urls.push(publicData.publicUrl);
      progress.value = Math.round(((i + 1) / files.value.length) * 100);
    }

    uploadedUrls.value = urls;
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : "Upload failed";
  } finally {
    uploading.value = false;
    files.value = [];
    previews.value = [];
    closeModal();
  }
}

onUnmounted(() => {
  previews.value.forEach((url) => URL.revokeObjectURL(url));
});

const emit = defineEmits<{
  close: [];
}>();

function closeModal() {
  emit("close");
}
</script>

<template>
  <div class="space-y-4 mt-5">
    <input
      type="file"
      accept="image/*"
      multiple
      class="file-input file-input-bordered w-full"
      @change="selectImages"
    />

    <!-- Preview -->
    <div class="grid grid-cols-3 gap-3">
      <div v-for="(preview, index) in previews" :key="preview" class="relative">
        <img :src="preview" class="h-28 w-full rounded-lg object-cover" />

        <button
          type="button"
          class="btn btn-circle btn-xs btn-error absolute right-1 top-1"
          :disabled="uploading"
          @click="removeImage(index)"
        >
          ✕
        </button>
      </div>
    </div>

    <p class="text-sm">{{ files.length }} image(s) selected</p>

    <!-- Upload progress -->
    <div v-if="uploading" class="space-y-2">
      <progress
        class="progress progress-primary w-full"
        :value="progress"
        max="100"
      />
      <p class="text-sm">{{ progress }}% uploaded</p>
    </div>

    <p v-if="errorMessage" class="text-error text-sm">
      {{ errorMessage }}
    </p>

    <button
      class="btn btn-primary w-full"
      :disabled="!files.length || uploading"
      @click="uploadImages"
    >
      {{ uploading ? "Uploading..." : "Upload Images" }}
    </button>

    <!-- Uploaded URLs -->
    <div v-if="uploadedUrls.length" class="space-y-2">
      <p class="text-success font-semibold">Upload successful!</p>

      <div v-for="url in uploadedUrls" :key="url" class="text-xs break-all">
        {{ url }}
      </div>
    </div>
  </div>
</template>

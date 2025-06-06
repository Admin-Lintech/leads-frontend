<script setup lang="ts">
import { ref } from "vue";
import { SettingsIcon, LogoutIcon, UserIcon } from "vue-tabler-icons";
import { useAuthStore } from "@/stores/auth";

const swt1 = ref(true);
const swt2 = ref(false);
const authStore = useAuthStore();
</script>

<template>
  <!-- ---------------------------------------------- -->
  <!-- profile DD -->
  <!-- ---------------------------------------------- -->
  <div class="pa-4">
    <div class="text-container">
      <h4 class="mb-n1">Good Morning, <span class="font-weight-regular">John Doe</span></h4>
      <span class="text-subtitle-2 text-medium-emphasis">Project admin</span>
    </div>

    <v-divider></v-divider>

    <v-list>
      <v-list-item color="secondary" rounded="md">
        <template v-slot:prepend>
          <SettingsIcon size="20" class="mr-2" />
        </template>

        <v-list-item-title class="text-subtitle-2"> Account Settings</v-list-item-title>
      </v-list-item>

      <v-list-item @click="authStore.logout()" color="secondary" rounded="md">
        <template v-slot:prepend>
          <LogoutIcon size="20" class="mr-2" />
        </template>

        <v-list-item-title class="text-subtitle-2"> Logout</v-list-item-title>
      </v-list-item>
    </v-list>
  </div>
</template>

<style scoped>
.text-container {
  margin-bottom: 0.5rem;
}
</style>

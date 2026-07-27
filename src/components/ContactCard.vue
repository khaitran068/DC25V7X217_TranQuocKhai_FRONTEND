<script>
import ContactService from "@/services/contact.service";

export default {
  props: {
    contact: {
      type: Object,
      required: true,
    },
  },

  data() {
    return {
      showFavorites: false,

      favoriteLocal: Array.isArray(this.contact.favorite)
        ? [...this.contact.favorite]
        : [],

      hobbies: ["Thể thao", "Xem phim", "Cà phê", "Du lịch"],
    };
  },

  watch: {
    contact: {
      deep: true,

      handler(newContact) {
        this.favoriteLocal = Array.isArray(newContact.favorite)
          ? [...newContact.favorite]
          : [];
      },
    },
  },

  methods: {
    async updateFavorite() {
      try {
        const updatedContact = {
          ...this.contact,
          favorite: this.favoriteLocal,
        };

        await ContactService.update(this.contact._id, updatedContact);

        this.$emit("update:contact", updatedContact);
      } catch (error) {
        console.log(error);
      }
    },
  },
};
</script>

<template>
  <div>
    <div class="p-1">
      <strong>Tên:</strong>
      {{ contact.name }}
    </div>

    <div class="p-1">
      <strong>E-mail:</strong>
      {{ contact.email }}
    </div>

    <div class="p-1">
      <strong>Địa chỉ:</strong>
      {{ contact.address }}
    </div>

    <div class="p-1">
      <strong>Điện thoại:</strong>
      {{ contact.phone }}
    </div>

    <!-- Không còn fa-times -->
    <div class="p-1">
      <strong>Liên hệ yêu thích:</strong>

      <!-- Có sở thích -->
      <i
        v-if="favoriteLocal.length > 0"
        class="fas fa-check favorite-toggle"
        @click="showFavorites = !showFavorites"
      ></i>

      <!-- Không có sở thích -->
      <i
        v-else
        class="fas fa-times favorite-toggle"
        @click="showFavorites = !showFavorites"
      ></i>
    </div>

    <!-- Danh sách sở thích -->
    <div v-if="showFavorites" class="favorite-list">
      <div v-for="hobby in hobbies" :key="hobby" class="form-check">
        <input
          :id="hobby"
          type="checkbox"
          class="form-check-input"
          :value="hobby"
          v-model="favoriteLocal"
          @change="updateFavorite"
        />

        <label :for="hobby" class="form-check-label">
          {{ hobby }}
        </label>
      </div>
    </div>
  </div>
</template>

<style scoped>
.favorite-toggle {
  cursor: pointer;
  margin-left: 5px;
}

.favorite-list {
  margin-top: 5px;
  margin-left: 16px;
  padding: 8px;
  border: 1px solid #ddd;
  width: 180px;
}
</style>

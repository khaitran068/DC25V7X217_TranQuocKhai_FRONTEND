<template>
  <div class="page">
    <h4 class="mb-3">
      Thêm liên hệ mới
      <i class="fas fa-address-book"></i>
    </h4>

    <ContactForm :contact="contact" @submit:contact="createContact" />
  </div>
</template>

<script>
import ContactForm from "@/components/ContactForm.vue";
import ContactService from "@/services/contact.service";

export default {
  components: {
    ContactForm,
  },

  data() {
    return {
      contact: {
        name: "",
        email: "",
        address: "",
        phone: "",
        favorite: false,
      },
    };
  },

  methods: {
    async createContact(data) {
      try {
        await ContactService.create(data);

        alert("Liên hệ đã được thêm thành công.");

        this.$router.push({
          name: "contactbook",
        });
      } catch (error) {
        console.log(error);

        alert("Không thể thêm liên hệ. Vui lòng kiểm tra lại.");
      }
    },
  },
};
</script>

<style scoped>
.page {
  max-width: 750px;
  margin: auto;
  text-align: left;
}
</style>

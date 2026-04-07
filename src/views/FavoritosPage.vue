<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>SmartEvent - Meus Favoritos</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div v-if="eventosFavoritos.length === 0" class="empty-state">
        <ion-icon :icon="heartDislikeOutline" size="large"></ion-icon>
        <p>Você ainda não favoritou nenhum evento.</p>
        <ion-button router-link="/eventos">Explorar Eventos</ion-button>
      </div>
      <ion-list v-else>
        <EventCard
          v-for="evento in eventosFavoritos"
          :key="evento.id"
          :evento="evento"
          :isFavorito="true" 
          @favoritar="toggleFavorito"
        />
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonIcon, IonButton } from '@ionic/vue';
import { heartDislikeOutline } from 'ionicons/icons';
import EventCard from '@/components/EventCard.vue';
import { eventos, favoritos, toggleFavorito } from '@/data/events'; // Importação aqui!

// Usando computed() para filtrar os eventos favoritados
const eventosFavoritos = computed(() => {
  return eventos.value.filter(evento => favoritos.value.includes(evento.id));
});
</script>

<!-- ... (restante do seu estilo) ... -->
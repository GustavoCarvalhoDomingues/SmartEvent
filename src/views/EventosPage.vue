<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>SmartEvent - Eventos Locais</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-list>
        <EventCard 
          v-for="evento in eventos" 
          :key="evento.id"
          :evento="evento"
          :isFavorito="favoritos.includes(evento.id)"
          @favoritar="toggleFavorito"
        />
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList } from '@ionic/vue';
import EventCard from '@/components/EventCard.vue';
import { eventos, favoritos, toggleFavorito } from '@/data/events'; // Importação aqui!
</script>

<!-- ... (restante do seu estilo) ... -->
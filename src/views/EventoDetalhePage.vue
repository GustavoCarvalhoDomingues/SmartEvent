<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/eventos"></ion-back-button>
        </ion-buttons>
        <ion-title>{{ eventoDetalhe?.titulo || 'Detalhes do Evento' }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content v-if="eventoDetalhe">
      <img :src="eventoDetalhe.imagem" :alt="eventoDetalhe.titulo" />
      <ion-card>
        <ion-card-header>
          <ion-card-title>{{ eventoDetalhe.titulo }}</ion-card-title>
          <ion-card-subtitle>{{ eventoDetalhe.data }} - {{ eventoDetalhe.local }}</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <p>{{ eventoDetalhe.descricao }}</p>
          <ion-button expand="block" @click="toggleFavorito(eventoDetalhe.id)">
            <ion-icon slot="start" :icon="isFavorito ? heart : heartOutline"></ion-icon>
            {{ isFavorito ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos' }}
          </ion-button>
        </ion-card-content>
      </ion-card>
    </ion-content>
    <ion-content v-else class="empty-state">
      <p>Evento não encontrado.</p>
      <ion-button router-link="/eventos">Voltar para Eventos</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard,
  IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonButton, IonIcon, IonButtons, IonBackButton
} from '@ionic/vue';
import { heart, heartOutline } from 'ionicons/icons';
import { eventos, favoritos, toggleFavorito } from '@/data/events'; // Importação aqui!

const route = useRoute();
const eventoId = parseInt(route.params.id as string);

const eventoDetalhe = computed(() => {
  return eventos.value.find(e => e.id === eventoId);
});

const isFavorito = computed(() => {
  return favoritos.value.includes(eventoId);
});
</script>

<!-- ... (restante do seu estilo) ... -->
<template>
  <ion-card>
    <img :src="evento.imagem" :alt="evento.titulo" />
    <ion-card-header>
      <ion-card-title>{{ evento.titulo }}</ion-card-title>
      <ion-card-subtitle>{{ evento.data }} - {{ evento.local }}</ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      {{ evento.descricao }}
      <div class="actions">
        <ion-button fill="clear" @click="$emit('favoritar', evento.id)">
          <ion-icon slot="icon-only" :icon="isFavorito ? heart : heartOutline" color="danger"></ion-icon>
        </ion-button>
        <ion-button :router-link="'/eventos/' + evento.id">Ver Detalhes</ion-button>
      </div>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonCardContent, IonButton, IonIcon 
} from '@ionic/vue';
import { heart, heartOutline } from 'ionicons/icons';

// Definindo as Props (o que o componente recebe)
defineProps<{
  evento: any;
  isFavorito: boolean;
}>();

// Definindo os Emits (o que o componente envia para o pai)
defineEmits(['favoritar']);
</script>

<style scoped>
.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}
img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
</style>
<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>SmartEvent - Perfil</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="profile-header">
        <!-- Banner de Topo -->
        <div class="banner-image" :style="{ backgroundImage: 'url(' + bannerUrl + ')' }"></div>
        
        <!-- Foto de Perfil -->
        <div class="profile-picture-container">
          <img :src="profilePictureUrl" alt="Foto de Perfil" class="profile-picture" />
        </div>
      </div>

      <div class="ion-padding-horizontal ion-margin-top">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Informações do Usuário</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-item>
              <ion-label position="stacked">Nome</ion-label>
              <ion-input v-model="nomeUsuario" placeholder="Digite seu nome"></ion-input>
            </ion-item>
            <p class="ion-padding-top">Seu nome será salvo automaticamente.</p>
          </ion-card-content>
        </ion-card>

        <ion-card class="ion-margin-top">
          <ion-card-header>
            <ion-card-title>Sobre o SmartEvent</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>O SmartEvent é um aplicativo inovador para você descobrir e acompanhar os melhores eventos locais.</p>
            <p>Versão: 1.0.0</p>
            <p>Desenvolvido por: Sua Equipe</p>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonItem, IonLabel, IonInput
} from '@ionic/vue';

// URLs de exemplo para o banner e foto de perfil
const bannerUrl = ref('https://picsum.photos/seed/banner/800/200' ); // Imagem de banner
const profilePictureUrl = ref('https://picsum.photos/seed/profile/200/200' ); // Imagem de perfil

// Usando ref() para o nome do usuário
const nomeUsuario = ref('Usuário SmartEvent');

// Usando watch() para reagir a mudanças no nomeUsuario
watch(nomeUsuario, (newValue, oldValue) => {
  console.log(`Nome alterado de '${oldValue}' para '${newValue}'`);
  localStorage.setItem('nomeSmartEvent', newValue);
});

// Carregar nome salvo ao iniciar (opcional)
const savedName = localStorage.getItem('nomeSmartEvent');
if (savedName) {
  nomeUsuario.value = savedName;
}
</script>

<style scoped>
.profile-header {
  position: relative;
  width: 100%;
  height: 200px; /* Altura do cabeçalho, incluindo o banner */
  margin-bottom: 70px; /* Espaço para a foto de perfil não sobrepor o conteúdo */
}

.banner-image {
  width: 100%;
  height: 150px; /* Altura do banner */
  background-size: cover;
  background-position: center;
  background-color: #ccc; /* Cor de fallback */
}

.profile-picture-container {
  position: absolute;
  bottom: 0;
  left: 20px; /* Posição da foto de perfil */
  transform: translateY(50%); /* Move a foto para baixo pela metade da sua altura */
  border-radius: 50%;
  background-color: var(--ion-background-color, #fff); /* Fundo branco para a borda */
  padding: 5px; /* Borda branca */
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.profile-picture {
  width: 120px; /* Tamanho da foto de perfil */
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  display: block; /* Remove espaço extra abaixo da imagem */
}

/* Ajuste para o conteúdo abaixo do cabeçalho */
.ion-padding-horizontal.ion-margin-top {
  padding-top: 0; /* Remove padding superior extra se necessário */
}

ion-card {
  margin-left: var(--ion-padding-start, 16px);
  margin-right: var(--ion-padding-end, 16px);
  margin-top: 20px; /* Ajuste para não colidir com a foto de perfil */
}

ion-card-header {
  padding-bottom: 0;
}
</style>
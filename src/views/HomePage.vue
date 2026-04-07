<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>SmartEvent</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <div id="container">
        <img src="https://picsum.photos/seed/smartevent/300/200" alt="SmartEvent Logo" class="app-logo" />
        <h1>Bem-vindo ao SmartEvent!</h1>
        <p>Seu guia completo para os melhores eventos locais.</p>

        <ion-grid>
          <ion-row>
            <ion-col size="12">
              <ion-button expand="block" router-link="/eventos" class="ion-margin-vertical">
                <ion-icon slot="start" :icon="calendarOutline"></ion-icon>
                Explorar Eventos
              </ion-button>
            </ion-col>
            <ion-col size="12">
              <ion-button expand="block" router-link="/favoritos" class="ion-margin-vertical">
                <ion-icon slot="start" :icon="heartOutline"></ion-icon>
                Meus Favoritos
              </ion-button>
            </ion-col>
            <ion-col size="12">
              <ion-button expand="block" router-link="/perfil" class="ion-margin-vertical">
                <ion-icon slot="start" :icon="personOutline"></ion-icon>
                Meu Perfil
              </ion-button>
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonButton, IonIcon, IonGrid, IonRow, IonCol
} from '@ionic/vue';
import { calendarOutline, heartOutline, personOutline } from 'ionicons/icons';
</script>

<style scoped>
#container {
  text-align: center;
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50% );
}

#container h1 {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 10px;
  color: var(--ion-color-primary);
}

#container p {
  font-size: 16px;
  color: #666;
  margin-bottom: 30px;
}

.app-logo {
  max-width: 150px;
  margin-bottom: 20px;
  border-radius: 10px;
}

ion-button {
  --border-radius: 10px;
  height: 50px;
  font-size: 18px;
}

ion-icon {
  margin-right: 8px;
}
</style>
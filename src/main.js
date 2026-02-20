import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import pdfFrame from '@i2d/pdf-frame-vue';

createApp(App).component('pdfFrame', pdfFrame).mount('#app');

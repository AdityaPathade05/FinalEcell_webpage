import {getAnalytics} from 'firebase/analytics';
import {initializeApp} from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyDCQCaqom6LVtGU67r3fH_JTbXjzWb24Oo',
  authDomain: 'tae-ecell.firebaseapp.com',
  projectId: 'tae-ecell',
  storageBucket: 'tae-ecell.firebasestorage.app',
  messagingSenderId: '586742369094',
  appId: '1:586742369094:web:ebda4524a7d920e90d3347',
  measurementId: 'G-VGM0VLTE1F',
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
import { Routes } from '@angular/router';

const loadHome = () => import('./home-page').then(m => m.HomePage);
const loadScreen = () => import('./screen-page').then(m => m.ScreenPage);
const loadReader = () => import('./post-reader-page').then(m => m.PostReaderPage);

export const routes: Routes = [
  { path: '', loadComponent: loadHome, title: 'BRAAM Family | A Fire Fellowship' },
  { path: 'about', loadComponent: loadScreen, data: { page: 'about' }, title: 'About Us | BRAAM Family' },
  { path: 'vision', loadComponent: loadScreen, data: { page: 'vision' }, title: 'Vision & Mission | BRAAM Family' },
  { path: 'organigram', loadComponent: loadScreen, data: { page: 'organigram' }, title: 'BRAAM Family Organigram | BRAAM Family' },
  { path: 'schedule', loadComponent: loadScreen, data: { page: 'schedule' }, title: 'Schedule & Events | BRAAM Family' },
  { path: 'camp', loadComponent: loadScreen, data: { page: 'camp' }, title: 'Camp – Anchored 2026 | BRAAM Family' },
  { path: 'carols-at-night-online-payment', loadComponent: loadScreen, data: { page: 'carols' }, title: 'Carols At Night | Online Payment | BRAAM Family' },
  { path: 'preachings', loadComponent: loadScreen, data: { page: 'preachings' }, title: 'Preachings Archive | BRAAM Family' },
  { path: 'audio', loadComponent: loadScreen, data: { page: 'audio' }, title: 'Audio Exhortation | BRAAM Family' },
  { path: 'quotes', loadComponent: loadScreen, data: { page: 'quotes' }, title: 'Quotes | BRAAM Family' },
  { path: 'workers', loadComponent: loadScreen, data: { page: 'workers' }, title: 'Workers Teachings | BRAAM Family' },
  { path: 'blog', loadComponent: loadScreen, data: { page: 'blog' }, title: 'Teachings & Reflections | BRAAM Family' },
  { path: 'post/:slug', loadComponent: loadReader, title: 'Teaching | BRAAM Family' },
  { path: 'testimonies', loadComponent: loadScreen, data: { page: 'testimonies' }, title: 'Testimonies | BRAAM Family' },
  { path: 'testimony-form', loadComponent: loadScreen, data: { page: 'testimony-form' }, title: 'Share Your Testimony | BRAAM Family' },
  { path: 'shop', loadComponent: loadScreen, data: { page: 'shop' }, title: 'Official Shop | BRAAM Family' },
  { path: 'donate', loadComponent: loadScreen, data: { page: 'donate' }, title: 'Donations | BRAAM Family' },
  { path: 'contact', loadComponent: loadScreen, data: { page: 'contact' }, title: 'Contact Us | BRAAM Family' },
  { path: 'connect', loadComponent: loadScreen, data: { page: 'connect' }, title: 'Connect | BRAAM Family' },
  { path: 'join', loadComponent: loadScreen, data: { page: 'join' }, title: 'Join the Family | BRAAM Family' },
  { path: 'returns', loadComponent: loadScreen, data: { page: 'returns' }, title: 'Return Policy | BRAAM Family' },
  { path: 'privacy', loadComponent: loadScreen, data: { page: 'privacy' }, title: 'Privacy Policy | BRAAM Family' },
  { path: 'terms', loadComponent: loadScreen, data: { page: 'terms' }, title: 'Terms and Conditions | BRAAM Family' },
  { path: '**', redirectTo: '' }
];

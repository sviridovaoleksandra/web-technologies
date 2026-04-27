import { Swiper } from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

new Swiper('.swiper', {
  modules: [Navigation, Pagination],
  loop: true,
  spaceBetween: 30,
  speed: 800,
  navigation: {
    nextEl: '.custom-swiper-next',
    prevEl: '.custom-swiper-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});


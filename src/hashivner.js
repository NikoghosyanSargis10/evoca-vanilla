import './hashivner.css';
import { Header } from './header.js';
import { Footer } from './footer.js';
import { accountServiceData } from './data.js';

export function showHashivner() {
  const accordionsHTML = accountServiceData.accordions
    .map((item, idx) => `
      <div class="acc-item ${idx === 0 ? 'open' : ''}">
        <button class="acc-header" type="button">
          <span class="acc-arrow">${idx === 0 ? '∧' : '∨'}</span>
          <span class="acc-title">${item.title}</span>
        </button>
        <div class="acc-body" style="display: ${idx === 0 ? 'block' : 'none'};">
          <p>${item.content}</p>
        </div>
      </div>
    `)
    .join('');

  document.querySelector('#app').innerHTML = `
    ${Header()}

    <div class="sub-header">
      <a href="#" class="sub-link active">Հաշիվներ</a>
      <a href="#" class="sub-link">Սակագներ</a>
      <a href="#" class="sub-link">Կարևոր տեղեկատվություն</a>
    </div>

    <div class="acc-page-wrapper">
      <div class="acc-breadcrumb">
        <span onclick="navigate('/')" style="cursor:pointer;">Անհատ</span>
        <span> > </span>
        <span>Հաշիվներ</span>
        <span> > </span>
        <span>Հաշիվների բացում և սպասարկում</span>
      </div>

      <div class="acc-hero-banner">
        <div class="acc-hero-text">
          <h1>${accountServiceData.title}</h1>
          <p>${accountServiceData.desc}</p>
        </div>
        <div class="acc-hero-img-box">
          <img src="${accountServiceData.img}" alt="${accountServiceData.title}">
        </div>
      </div>

      <div class="acc-content-layout">
        <div class="acc-socials-sidebar">
          <a href="#">f</a>
          <a href="#">in</a>
        </div>

        <div class="acc-main-info">
          <p class="acc-info-paragraph">
            Հաշիվների սպասարկումն իրականացվում է համաձայն <a href="#">Ընթացիկ հաշիվների սպասարկման սակագների</a>։ Հաշիվներ բացելու համար կարող եք դիմել մեզ՝ Ձեզ հարմար ցանկացած ժամանակ և ցանկացած մասնաճյուղ։
          </p>
          <p class="acc-info-paragraph">
            <a href="#">Բոլոր դրամական փոխանցումների սակագներ</a>։ Ստեղծիր քո ապագան հենց այսօր՝ օգտվելով Evocabank-ի պարզ և հարմարավետ բանկային ծառայություններից։
          </p>

          <h3 class="acc-section-heading">ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ</h3>

          <div class="acc-list">
            ${accordionsHTML}
          </div>
        </div>
      </div>
    </div>
  <img src="./img.png" alt="Օնլայն և մոբայլ բանկինգ" style="width: 100%; ">
</div>

${Footer()}

    </div>
  `;
  document.querySelectorAll('.acc-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const body = item.querySelector('.acc-body');
      const arrow = item.querySelector('.acc-arrow');
      const isOpen = item.classList.toggle('open');
      body.style.display = isOpen ? 'block' : 'none';
      arrow.textContent = isOpen ? '∧' : '∨';
    });
  });
}

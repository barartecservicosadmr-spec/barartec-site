// Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
  });
});

// Header compacto ao rolar
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 2px 16px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = '0 1px 8px rgba(0,0,0,0.06)';
  }
});

// Formulário → WhatsApp
const form = document.getElementById('contatoForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const telefone = document.getElementById('telefone').value;
  const servico = document.getElementById('servico').value;
  const mensagem = document.getElementById('mensagem').value;

  const servicoLabel = {
    'instalacao': 'Instalação Elétrica',
    'manutencao': 'Manutenção e Reparos',
    'eficiencia': 'Eficiência Energética',
    'outro': 'Outro'
  };

  let texto = `Olá! Meu nome é *${nome}*.\n`;
  texto += `Telefone: ${telefone}\n`;
  texto += `Serviço desejado: ${servicoLabel[servico] || servico}\n`;
  if (mensagem) texto += `Mensagem: ${mensagem}`;

  const numeroWhatsApp = '5513999999999';
  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
});

// Animação ao rolar (Intersection Observer)
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.pilar-card, .servico-card, .info-card, .info-block').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

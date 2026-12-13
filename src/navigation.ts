import { getPermalink } from './utils/permalinks';

// Piloto AstroWind: só a home foi migrada. As demais páginas ainda apontam
// para o piloto atual publicado (eletricistaemsantos.pages.dev).
const piloto = 'https://eletricistaemsantos.pages.dev';
const whatsapp =
  'https://api.whatsapp.com/send?phone=5513991746134&text=Ol%C3%A1!%20Achei%20seu%20site%20no%20Google%20e%20gostaria%20de%20um%20or%C3%A7amento.';

export const headerData = {
  links: [
    {
      text: 'Sobre',
      href: `${piloto}/sobre.html`,
    },
    {
      text: 'Contatos',
      href: `${piloto}/contatos.html`,
    },
    {
      text: 'Serviços',
      links: [
        {
          text: 'Troca de voltagem 220V/127V',
          href: getPermalink('/#servicos'),
        },
        {
          text: 'Detecção de Fuga de Energia',
          href: `${piloto}/fuga-energia.html`,
        },
        {
          text: 'Instalação de Ventilador de Teto',
          href: `${piloto}/instalador-de-ventilador.html`,
        },
        {
          text: 'Instalação de Chuveiro Elétrico',
          href: `${piloto}/chuveiro.html`,
        },
      ],
    },
  ],
  actions: [
    {
      text: 'Chamar no WhatsApp',
      href: whatsapp,
      target: '_blank',
      variant: 'primary' as const,
      class: 'bg-[#15803d] border-[#15803d] hover:bg-[#166534] hover:border-[#166534] text-white',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Serviços',
      links: [
        { text: 'Troca de voltagem 220V/127V', href: getPermalink('/#servicos') },
        { text: 'Detecção de Fuga de Energia', href: `${piloto}/fuga-energia.html` },
        { text: 'Instalação de Ventilador de Teto', href: `${piloto}/instalador-de-ventilador.html` },
        { text: 'Instalação de Chuveiro Elétrico', href: `${piloto}/chuveiro.html` },
      ],
    },
    {
      title: 'Institucional',
      links: [
        { text: 'Sobre', href: `${piloto}/sobre.html` },
        { text: 'Contatos', href: `${piloto}/contatos.html` },
        { text: 'Transparência', href: `${piloto}/transparencia.html` },
        { text: 'Política de Privacidade', href: `${piloto}/politica-privacidade.html` },
        { text: 'Termos de Uso', href: `${piloto}/termos-de-uso.html` },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Termos de Uso', href: `${piloto}/termos-de-uso.html` },
    { text: 'Política de Privacidade', href: `${piloto}/politica-privacidade.html` },
  ],
  socialLinks: [{ ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: whatsapp }],
  footNote: `
    Eletricista Residencial em Santos — Milton Ramos · Santos - SP · Atendimento rápido no Gonzaga, Boqueirão, Ponta da Praia e região.
  `,
};


export type Project = {
    title: string;
    description: {
        pt: string;
        en: string;
    };
    tech: string[];
    image: string;
    link: string;
    code?: string;
};

export const projects: Project[] = [
    {
        title: 'ZionSchool',
        description: {
            pt: 'Site institucional desenvolvido para uma escola cristã, com identidade visual moderna e navegação responsiva. Apresenta a proposta pedagógica, os valores institucionais, a estrutura e os diferentes segmentos de ensino, da Educação Infantil ao Ensino Médio. Inclui páginas dedicadas a cada segmento, otimização para mecanismos de busca (SEO) e integração com WhatsApp para facilitar o contato e o agendamento de visitas.',
            en: 'Institutional website developed for a Christian school, featuring a modern visual identity and responsive navigation. Presents the educational approach, institutional values, facilities, and different educational levels, from Early Childhood Education to High School. Includes dedicated pages for each level, search engine optimization (SEO), and WhatsApp integration to facilitate contact and school visit scheduling.',
        },
        tech: [
            'Next.js',
            'React',
            'TypeScript',
            'CSS3',
            'Google Fonts',
            'SEO',
            'Vercel',
        ],
        image: '/images/projects/ZionSchool.jpeg',
        link: 'https://zion-school-psi.vercel.app/',
        code: 'https://github.com/dev-ley/Zion-School',
    },
    {
        title: 'NOVA. Language School',
        description: {
            pt: 'Site institucional desenvolvido para uma escola de idiomas, com identidade visual moderna e experiência responsiva. Apresenta a proposta da NOVA Language School, destacando aulas individuais, acompanhamento próximo e aprendizado personalizado. Inclui apresentação dos idiomas inglês e francês, seções sobre a experiência de aprendizagem, formulário de contato integrado ao WhatsApp e chamadas para agendamento de aulas experimentais.',
            en: 'Institutional website developed for a language school, featuring a modern visual identity and responsive experience. Showcases NOVA Language School and its approach to individual lessons, close guidance, and personalized learning. Includes English and French language sections, information about the learning experience, a contact form integrated with WhatsApp, and calls to action for scheduling trial lessons.',
        },
        tech: [
            'Next.js 16',
            'React 19',
            'TypeScript',
            'Tailwind CSS 4',
            'Lucide React',
            'React Icons',
            'Vercel',
        ],
        image: '/images/projects/NovaLanguageSchool.jpeg',
        link: 'https://new-school-omega.vercel.app/',
        code: 'https://github.com/dev-ley/NewSchool',
    },
    {
        title: 'IBCC - Igreja Batista Central em Cerâmica',
        description: {
            pt: 'Site institucional desenvolvido para a Igreja Batista Central em Cerâmica, com identidade visual clássica, editorial e centrada na mensagem cristã. Apresenta a história e identidade da igreja, suas convicções doutrinárias fundamentadas na Confissão de Fé Batista de 1689, pregações, estudos bíblicos e atividades da comunidade. Conta com navegação responsiva, apresentação dos horários de culto, informações para visitantes e integração com canais de contato.',
            en: 'Institutional website developed for Igreja Batista Central em Cerâmica, featuring a classic, editorial visual identity centered on the Christian message. Presents the church’s identity, doctrinal beliefs based on the 1689 Baptist Confession of Faith, sermons, Bible studies, and community activities. Includes responsive navigation, worship schedules, visitor information, and contact channel integration.',
        },
        tech: [
            'Next.js 16',
            'React 19',
            'TypeScript',
            'Tailwind CSS 4',
            'Lucide React',
            'Vercel',
        ],
        image: '/images/projects/SiteIgreja.jpeg',
        link: 'https://ibcc-cyan.vercel.app/',
        code: 'https://github.com/dev-ley/IBCC',
    },
    {
        title: 'FinanceFlow',
        description: {
            pt: 'Aplicação de gestão financeira pessoal com autenticação JWT, controlo de receitas e despesas, dashboard financeiro e dados isolados por utilizador.',
            en: 'Personal finance management application with JWT authentication, income and expense tracking, a financial dashboard, and user-specific data.',
        },
        tech: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'NestJS',
            'Prisma ORM',
            'PostgreSQL',
            'JWT',
            'Docker',
            'Jest',
            'Vercel',
            'Render',
            'Neon',
        ],
        image: '/images/projects/financeflow.jpeg',
        link: 'https://financeflow-nu-pearl.vercel.app/',
        code: 'https://github.com/dev-ley/FinanceFlow',
    },
    {
        title: 'AuthFlow',
        description: {
            pt: 'Sistema de autenticação com registo, verificação de e-mail, login, rotas privadas, perfil e logout. Utiliza JWT em cookies HttpOnly e envio de e-mails com Brevo.',
            en: 'Authentication system featuring registration, email verification, login, protected routes, user profiles, and logout. Uses JWT with HttpOnly cookies and email delivery through Brevo.',
        },
        tech: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'NestJS',
            'PostgreSQL',
            'Prisma ORM',
            'Passport.js',
            'JWT',
            'bcrypt',
            'Brevo',
            'Vercel',
            'Render',
            'Neon',
        ],
        image: '/images/projects/authflow.jpeg',
        link: 'https://auth-flow-mu-ten.vercel.app/',
        code: 'https://github.com/dev-ley/authflow',
    },
    {
        title: 'Workout React App',
        description: {
            pt: 'Aplicação web de fitness desenvolvida para proporcionar uma experiência moderna e responsiva. Integra autenticação com Google, Firebase Authentication, Cloud Firestore com persistência local e infraestrutura de notificações push com Firebase Cloud Messaging. Utiliza React, TypeScript e Progressive Web App (PWA).',
            en: 'Fitness web application designed to provide a modern and responsive experience. Integrates Google authentication, Firebase Authentication, Cloud Firestore with local persistence, and push notification infrastructure through Firebase Cloud Messaging. Built with React, TypeScript, and Progressive Web App (PWA) technologies.',
        },
        tech: [
            'React 19',
            'TypeScript',
            'Vite 8',
            'React Router 7',
            'Firebase Authentication',
            'Cloud Firestore',
            'Firebase Cloud Messaging',
            'Progressive Web App',
            'vite-plugin-pwa',
            'Workbox',
            'CSS',
        ],
        image: '/images/projects/WorkoutReactApp.jpeg',
        link: 'https://workout-app-react-l3t9.vercel.app/',
        code: 'https://github.com/dev-ley/workout-app-react',
    },
    {
        title: 'ReactFilmes',
        description: {
            pt: 'Aplicação web desenvolvida em React para explorar informações sobre filmes, utilizando a API TMDB. Permite visualizar filmes populares, em cartaz e próximos lançamentos, além de consultar detalhes como sinopse, elenco, avaliações e trailers. Conta com busca por título e reconhecimento de voz por meio da Web Speech API, proporcionando uma experiência de navegação mais interativa. A interface é estilizada com Styled Components e possui design responsivo.',
            en: 'Web application developed with React to explore movie information using the TMDB API. Allows users to browse popular movies, movies currently in theaters, and upcoming releases, as well as view details such as synopses, cast, ratings, and trailers. Features title-based search and voice recognition through the Web Speech API, providing a more interactive browsing experience. The interface is styled with Styled Components and features a responsive design.',
        },
        tech: [
            'React',
            'JavaScript',
            'Styled Components',
            'TMDB API',
            'Web Speech API',
            'REST API',
            'Vercel',
        ],
        image: '/images/projects/reactmovies.jpeg',
        link: 'https://react-filmes-lyart.vercel.app/',
        code: 'https://github.com/dev-ley/ReactFilmes',
    },
    {
        title: 'Serenatto Café & Bistrô',
        description: {
            pt: 'Website institucional desenvolvido para uma cafeteria moderna e aconchegante, com foco na apresentação de produtos, serviços e informações de contato. Possui design responsivo, navegação intuitiva, seções organizadas, modal interativo para explorar detalhes e alternância entre temas claro e escuro. Desenvolvido para proporcionar uma experiência agradável e acessível em diferentes dispositivos.',
            en: 'Institutional website developed for a modern and cozy café, focused on showcasing products, services, and contact information. Features responsive design, intuitive navigation, organized sections, an interactive modal for exploring details, and light and dark theme switching. Built to provide an enjoyable and accessible experience across different devices.',
        },
        tech: [
            'HTML5',
            'CSS3',
            'Bootstrap 5',
            'JavaScript',
            'Bootstrap Icons',
            'Google Fonts',
            'Barlow Condensed',
            'Vercel',
        ],
        image: '/images/projects/SerenattoCafe.jpeg',
        link: 'https://cafe-e-bistro.vercel.app/',
        code: 'https://github.com/dev-ley/Cafe-e-Bistro',
    },
    {
        title: 'Pokédex',
        description: {
            pt: 'Aplicação web desenvolvida com Vue.js que funciona como uma enciclopédia digital de Pokémon, consumindo dados da PokeAPI. Permite explorar espécies por meio de uma listagem com rolagem infinita e filtros por nome, ID, tipo e espécie. Oferece suporte a português, inglês e espanhol, além de cartões detalhados com sprites, golpes, cadeia de evolução e jogos em que cada Pokémon aparece.',
            en: 'Web application developed with Vue.js that works as a digital Pokémon encyclopedia, consuming data from the PokeAPI. Allows users to explore Pokémon through an infinite-scrolling list and filters by name, ID, type, and species. Supports Portuguese, English, and Spanish, and provides detailed Pokémon cards featuring sprites, moves, evolution chains, and games in which each Pokémon appears.',
        },
        tech: [
            'Vue.js',
            'JavaScript',
            'HTML5',
            'Bootstrap',
            'PokeAPI',
            'REST API',
            'Vercel',
        ],
        image: '/images/projects/Pokedex.jpeg',
        link: 'https://pokedex-six-zeta.vercel.app/',
        code: 'https://github.com/dev-ley/Pokedex',
    },
    {
        title: 'Calmaria Spa',
        description: {
            pt: 'Website desenvolvido para um spa, com foco na construção de uma interface moderna, interativa e acessível. Apresenta menu de navegação com submenu, modal para inscrição e obtenção de descontos, modal de contato e acordeão de perguntas frequentes. O projeto explora técnicas de manipulação do DOM, interatividade com JavaScript e boas práticas de acessibilidade, seguindo um layout concebido no Figma.',
            en: 'Website developed for a spa, focusing on a modern, interactive, and accessible interface. Features a navigation menu with submenus, a subscription modal for special discounts, a contact modal, and an FAQ accordion. The project explores DOM manipulation, JavaScript interactivity, and accessibility best practices, following a layout designed in Figma.',
        },
        tech: [
            'HTML5',
            'CSS3',
            'JavaScript',
            'Figma',
            'Accessibility',
            'Responsive Design',
            'Vercel',
        ],
        image: '/images/projects/Calmaria-spa.png',
        link: 'https://calmaria-spa-ruby.vercel.app/',
        code: 'https://github.com/dev-ley/Calmaria-Spa',
    },
    {
        title: 'VidFlow',
        description: {
            pt: 'Plataforma de compartilhamento de vídeos desenvolvida com foco em uma experiência de navegação simples e intuitiva. Consome uma API para buscar e exibir vídeos dinamicamente, conta com modo escuro e botões interativos. Utiliza JSON Server para disponibilizar uma API local durante o desenvolvimento, explorando conceitos de requisições, manipulação de dados e integração entre frontend e backend.',
            en: 'Video-sharing platform developed with a focus on a simple and intuitive browsing experience. Fetches and displays videos dynamically through an API, features dark mode and interactive buttons. Uses JSON Server to provide a local API during development, exploring concepts such as HTTP requests, data manipulation, and frontend-backend integration.',
        },
        tech: [
            'HTML5',
            'CSS3',
            'JavaScript',
            'JSON Server',
            'REST API',
            'Figma',
            'Vercel',
        ],
        image: '/images/projects/vidflow.png',
        link: 'https://vid-flow-one-kappa.vercel.app/',
        code: 'https://github.com/dev-ley/VidFlow',
    },
    {
        title: 'Lista de Compras',
        description: {
            pt: 'Aplicação web de lista de compras desenvolvida com JavaScript, permitindo adicionar, editar e excluir itens dinamicamente. Cada item registra seu nome, data e horário de criação, além de permitir marcar produtos como comprados por meio de checkbox. O projeto explora manipulação do DOM, atualização dinâmica de elementos e interação com o usuário.',
            en: 'Shopping list web application developed with JavaScript, allowing users to dynamically add, edit, and delete items. Each item records its name, creation date, and time, with the option to mark products as purchased using checkboxes. The project explores DOM manipulation, dynamic element updates, and user interaction.',
        },
        tech: [
            'HTML5',
            'CSS3',
            'JavaScript',
            'DOM Manipulation',
            'Live Server',
            'Vercel',
        ],
        image: '/images/projects/listaCompras.gif',
        link: 'https://lista-de-compras-tau-ecru.vercel.app/',
        code: 'https://github.com/dev-ley/Lista-de-Compras',
    },
    {
        title: 'Newsletter Tailwind',
        description: {
            pt: 'Interface de inscrição para uma newsletter voltada ao universo da tecnologia, desenvolvida com foco em simplicidade, modernidade e responsividade. Possui campo para inserção de e-mail, botão de inscrição estilizado e mensagens de confirmação, simulando uma experiência de cadastro. O projeto explora a construção de interfaces modernas, estruturação semântica com HTML e estilização utilizando classes utilitárias do Tailwind CSS.',
            en: 'Newsletter subscription interface focused on the technology industry, developed with an emphasis on simplicity, modern design, and responsiveness. Features an email input field, a styled subscription button, and confirmation messages, simulating a registration experience. The project explores modern interface development, semantic HTML structure, and utility-first styling with Tailwind CSS.',
        },
        tech: [
            'HTML5',
            'Tailwind CSS',
            'Responsive Design',
            'Vercel',
        ],
        image: '/images/projects/Newslettertailwind.jpeg',
        link: 'https://newsletter-tail-wind.vercel.app/',
        code: 'https://github.com/dev-ley/Newsletter-TailWind',
    },
    {
        title: 'FigmaLand',
        description: {
            pt: 'Landing page responsiva desenvolvida com HTML e CSS a partir de um layout criado no Figma, buscando fidelidade ao design original. Reproduz cuidadosamente elementos visuais como cores, tipografia, espaçamentos e estrutura dos componentes. Possui adaptação para desktops, tablets e smartphones, além de elementos interativos que proporcionam uma navegação fluida e agradável.',
            en: 'Responsive landing page developed with HTML and CSS based on a layout created in Figma, aiming for fidelity to the original design. Carefully recreates visual elements such as colors, typography, spacing, and component structure. Adapts to desktops, tablets, and smartphones, with interactive elements that provide a smooth and enjoyable browsing experience.',
        },
        tech: [
            'HTML5',
            'CSS3',
            'Responsive Design',
            'Figma',
            'Vercel',
        ],
        image: '/images/projects/Figmaland.jpeg',
        link: 'https://lp-dark.vercel.app/',
        code: 'https://github.com/dev-ley/Figma-Land',
    }

];

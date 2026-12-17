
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
];

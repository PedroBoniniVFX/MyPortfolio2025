// Portfolio data configuration
const portfolioData = [
    {
        id: 'mibr',
        title: 'MIBR',
        description: 'Edição de Vídeo - Projetos Exclusivos da Org',
        image: './assets/images/portfolio/mibr.jpg',
        category: 'gaming'
    },
    {
        id: 'riot-games',
        title: 'RIOT GAMES BRASIL',
        description: 'Edição de Vídeo - Valorant, LoL & Universo Riot',
        image: './assets/images/portfolio/riot-games.jpg',
        category: 'gaming'
    },
    {
        id: 'gaming',
        title: 'GAMING',
        description: 'Edição de Vídeo - Conteúdo Gaming',
        image: './assets/images/portfolio/gaming.png',
        category: 'gaming'
    },
    {
        id: 'the-last-of-us',
        title: 'THE LAST OF US',
        description: 'Edição de Vídeo - Efeitos Visuais',
        image: './assets/images/portfolio/the-last-of-us.jpeg',
        category: 'entertainment'
    },
    {
        id: 'matue',
        title: 'MATUÊ',
        description: 'Edição de Vídeo - Show Musical',
        image: './assets/images/portfolio/matue.jpg',
        category: 'music'
    },
    {
        id: 'mc-hariel',
        title: 'MC HARIEL',
        description: 'Edição de Vídeo - Documentário Musical',
        image: './assets/images/portfolio/mc-hariel.png',
        category: 'music'
    },
    {
        id: 'spotify',
        title: 'SPOTIFY',
        description: 'Edição de Vídeo - Conteúdo Musical',
        image: './assets/images/portfolio/spotify.jpg',
        category: 'music'
    },
    {
        id: 'heineken',
        title: 'HEINEKEN',
        description: 'Edição de Vídeo - Tributo Ayrton Senna',
        image: './assets/images/portfolio/heineken.jpg',
        category: 'commercial'
    },
    {
        id: 'outback',
        title: 'OUTBACK MULTISHOW',
        description: 'Edição de Vídeo - Experiência Gastronômica Musical',
        image: './assets/images/portfolio/outback.jpg',
        category: 'commercial'
    },
    {
        id: 'monster-energy',
        title: 'MONSTER ENERGY',
        description: 'Edição de Vídeo - Comercial 3D',
        image: './assets/images/portfolio/monster-energy.jpg',
        category: 'commercial'
    },
    {
        id: 'red-bull',
        title: 'RED BULL',
        description: 'Edição de Vídeo - Comercial 3D',
        image: './assets/images/portfolio/red-bull.jpg',
        category: 'commercial'
    },
    {
        id: 'coca-cola',
        title: 'COCA-COLA',
        description: 'Edição de Vídeo - Storytelling de Marca',
        image: './assets/images/portfolio/coca-cola.jpg',
        category: 'commercial'
    },
    {
        id: 'burger-king',
        title: 'BURGER KING',
        description: 'Edição de Vídeo - Conteúdo Criativo Fast Food',
        image: './assets/images/portfolio/burger-king.jpg',
        category: 'commercial'
    },
    {
        id: 'mcdonalds',
        title: 'MCDONALD\'S',
        description: 'Edição de Vídeo - Experiência Visual Gastronômica',
        image: './assets/images/portfolio/mcdonalds.jpg',
        category: 'commercial'
    },
    {
        id: 'liza',
        title: 'LIZA CASEIRA',
        description: 'Edição de Vídeo - Sabor em Movimento',
        image: './assets/images/portfolio/liza.png',
        category: 'commercial'
    },
    {
        id: 'adidas',
        title: 'ADIDAS',
        description: 'Edição de Vídeo - Performance & Lifestyle',
        image: './assets/images/portfolio/adidas.jpg',
        category: 'commercial'
    },
    {
        id: '3d',
        title: '3D',
        description: 'Edição de Vídeo - Modelagem & Animação 3D',
        image: './assets/images/portfolio/3d.png',
        category: 'vfx'
    },
    {
        id: 'puma',
        title: 'PUMA',
        description: 'Edição de Vídeo - Energia & Movimento',
        image: './assets/images/portfolio/puma.jpg',
        category: 'commercial'
    },
    {
        id: 'samsung',
        title: 'SAMSUNG',
        description: 'Edição de Vídeo - Tecnologia',
        image: './assets/images/portfolio/samsung.jpg',
        category: 'tech'
    },
    {
        id: 'vivo',
        title: 'VIVO',
        description: 'Edição de Vídeo - Conexão & Inovação Digital',
        image: './assets/images/portfolio/vivo.jpg',
        category: 'tech'
    },
    {
        id: 'apple',
        title: 'APPLE',
        description: 'Edição de Vídeo - Think Different Experience',
        image: './assets/images/portfolio/apple.jpg',
        category: 'tech'
    }
];

// Software data configuration
const softwareData = [
    {
        name: 'Adobe After Effects',
        logo: './assets/images/software/after-effects.png',
        class: 'after-effects'
    },
    {
        name: 'Adobe Premiere',
        logo: './assets/images/software/premiere.png',
        class: 'premiere'
    },
    {
        name: 'Adobe Photoshop',
        logo: './assets/images/software/photoshop.png',
        class: 'photoshop'
    },
    {
        name: 'DaVinci Resolve',
        logo: './assets/images/software/davinci.png',
        class: 'davinci'
    },
    {
        name: 'Blender',
        logo: './assets/images/software/blender.png',
        class: 'blender'
    },
    {
        name: 'Autodesk Maya',
        logo: './assets/images/software/maya.png',
        class: 'maya'
    }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { portfolioData, softwareData };
}
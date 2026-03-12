const speakers = [
    {
        name: 'Dr.Sarah Chen',
        title: 'Chief AI Researcher TechVision Labs',
        biography: 'Dr. Chen is a leading expert in machine learning with over 15 years of experience. She has published more than 50 papers on neural networks and AI ethics.',
        topic: 'The Future of Ethical AI Development',
        expertise: 'Machine Learning & AI Ethics',
        website: 'http://sarahchen.tech/',
        twitter: '@sarahchen_ai',
        linkedIn: 'linkedin.com/in/sarahchen'
    },

    {
        name: 'Marcus Rodriguez',
        title: 'Founder & CEO GreenTech Innovations',
        biography: 'Marcus is a serial entrepreneur passionate about sustainable technology. He has founded three successful startups focused on',
        topic: 'Building Sustainable Startups in a Digital Age',
        expertise: 'Entrepreneurs hip & Sustainability',
        website: 'http://greentech-innovations.com/',
        twitter: '@marcusrod',
        linkedIn: 'http://linkedin.com/in/marcusrodriguez'
    },

    {
        name: 'Dr.Amara Okafor',
        title: 'Director of Cybersecurity SecureNet Solutions',
        biography: 'clean energy solutions. Dr.Okafor specializes in cybersecurit y and threat intelligence. She advises governments and Fortune 500 companies on digital security strategies.',
        topic: 'Protecting Your Digital Assets: Modern Cybersecurity Strategies',
        expertise: 'Cybersecurity & Threat Intelligence',
        website: 'http://amaraokafor.com/',
        twitter: '@amara_security',
        linkedIn: 'http://linkedin.com/in/amaraokafor'
    },

    {
        name: 'James Patterson',
        title: 'Head of Product Design DesignFirst Studio',
        biography: 'James has led design teams at major tech companies for over a decade. His work has won multiple design awards and shaped user experiences for millions.',
        topic: 'Human- Centered Design in the Age of AI',
        expertise: 'UX Design & Product Strategy',
        website: 'http://jpatterson-design.com/',
        twitter: '@jpatterson_ux',
        linkedIn: 'linkedin.com/in/jamespatterson'
    },

    {
        name: 'Dr. Priya Sharma',
        title: 'VP of Data Science Analytics Corp',
        biography: 'Dr. Sharma leads data science initiatives that drive business transformati Data-Driven Decision Making: From Insights to Impact Data Science & Business Analytics priyasharma- analytics.com @priya_data linkedin.com/in/priyasharma on. Shes known for making complex data accessible and actionable.',
        topic: 'Data-Driven Decision Making: From Insights to Impact',
        expertise: 'Data Science & Business Analytics',
        website: 'http://priyasharma-analytics.com/',
        twitter: '@priya_data',
        linkedIn: 'linkedin.com/in/priyasharma'
    },

    {
        name: 'Alex Thompson',
        title: 'Blockchain Architect Crypto Chain Technologies',
        biography: 'Alex is a pioneer in blockchain technology and decentralize d systems. Hes contributed to several major blockchain protocols and advises on Web3 strategies.',
        topic: 'Blockchain Beyond Cryptocurren cy: Real- World Applications',
        expertise: 'Blockchain & Web3',
        website: 'http://alexthompson.io/',
        twitter: '@alexthompson_bc',
        linkedIn: 'linkedin.com/in/alexthompson'
    }
]
let help = document.getElementById('help')
let html = "";
speakers.forEach(speaker => {
        html += `
            <div class="cards">
            <h2> ${speaker.name} </h2>
            <p><${speaker.title}/p>
            <p>${speaker.biography}</p>
            <p>${speaker.topic}</p>
            <p>${speaker.expertise}</p>
            <p>${speaker.website}</p>
            <p>${speaker.twitter}</p>
            <p>${speaker.linkedIn}</p>
            </div>
        `;
    });



help.innerHTML = html;



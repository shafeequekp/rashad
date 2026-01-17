const portfolioData = {
    profile: {
        name: "MUHAMMED RASHAD KP",
        title: "Public Relations Officer (PRO)",
        bio: "Dynamic and bilingual Public Relations Officer (PRO) with specialized training in UAE & Qatar government regulations. Expert in managing visa lifecycles, labour contracts, and government documentation via TASHEEL, MOHRE, and GDRFA portals. Combines administrative precision with fluent Arabic/English communication to resolve complex government formalities efficiently.",
        location: "Abu Dhabi, UAE",
        phone: "+91 9562620517",
        email: "muhammedrashadelempara@gmail.com",
        linkedin: "https://linkedin.com/in/muhammedrashadkp517",
        profileImage: "https://ui-avatars.com/api/?name=Muhammed+Rashad+KP&size=400&background=FF6B6B&color=fff&bold=true&format=png",
        resumeUrl: "MUHAMMED_RASHAD_PRO.pdf"
    },
    skills: [
        { name: "Government Liaison", proficiency: 95, icon: "fas fa-building", category: "Professional" },
        { name: "Arabic-English Liaison", proficiency: 95, icon: "fas fa-language", category: "Professional" },
        { name: "Communication", proficiency: 90, icon: "fas fa-comments", category: "Professional" },
        { name: "Visa Processing", proficiency: 90, icon: "fas fa-passport", category: "Professional" },
        { name: "Document Control", proficiency: 88, icon: "fas fa-folder-open", category: "Professional" },
        { name: "Labour Law Compliance", proficiency: 85, icon: "fas fa-gavel", category: "Professional" },
        { name: "Problem Solving", proficiency: 90, icon: "fas fa-lightbulb", category: "Soft Skills" },
        { name: "MS Office Specialist", proficiency: 92, icon: "fas fa-file-excel", category: "Technical" },
        { name: "Time Management", proficiency: 88, icon: "fas fa-clock", category: "Soft Skills" },
        { name: "Data Management", proficiency: 85, icon: "fas fa-database", category: "Technical" },
        { name: "Process Optimization", proficiency: 82, icon: "fas fa-cogs", category: "Soft Skills" },
        { name: "Stakeholder Liaison", proficiency: 90, icon: "fas fa-handshake", category: "Professional" }
    ],
    experience: [
        {
            role: "Client Relation Officer (CRO)",
            company: "Top Plus Academy",
            period: "2025 – Present",
            location: "Kerala, India",
            description: "Acting as the primary liaison between the administration and clients, resolving documentation inquiries and ensuring procedural compliance. Managing complex databases using Advanced Excel to track client renewals, fee collections, and application statuses. Streamlining front-office procedures to reduce processing time for client requests and operational approvals."
        },
        {
            role: "Administrator",
            company: "Busthanul Uloom Arabic College",
            period: "2021 – 2025",
            location: "Kerala, India",
            description: "Oversaw institutional compliance with regulations, managing official correspondence with educational and government bodies. Managed comprehensive staff and student files, ensuring all legal documents (IDs, contracts) were up-to-date and digitized. Drafted and translated official memos, contracts, and reports in Arabic and English for management review."
        },
        {
            role: "Administrative Assistant",
            company: "Global India Public School (CBSE Affiliated, No. 931360)",
            period: "2020 – 2021",
            location: "Kerala, India",
            description: "Prepared and formatted academic and administrative reports for government inspections and internal audits. Coordinated staff schedules and virtual meetings, ensuring seamless communication across departments."
        }
    ],
    education: [
        {
            degree: "Professional Certification – Qatar & UAE PRO & Government Documentation Course",
            institution: "Hasel Academy of Training",
            year: "2024",
            description: "Specialized training in Visa Processing, Labour Documentation, Legal Compliance, and Government Platforms: MOHRE, GDRFA, MOI, MOL, and Hukoomi."
        },
        {
            degree: "NLP-based English Language Acquisition Course",
            institution: "Emtees Academy",
            year: "2025",
            description: "Advanced English language acquisition and communication skills."
        },
        {
            degree: "Masters in Islamic and Human Sciences",
            institution: "Darul Huda Islamic University",
            year: "2020",
            location: "Kerala, India"
        },
        {
            degree: "Bachelor of Arts in Sociology",
            institution: "Jamia Millia Islamia",
            year: "2019",
            location: "Delhi, India"
        }
    ],
    languages: [
        { name: "Arabic", level: "Fluent (Professional/Legal)", icon: "fas fa-star" },
        { name: "English", level: "Fluent (Professional)", icon: "fas fa-star" },
        { name: "Urdu", level: "Proficient", icon: "fas fa-star" },
        { name: "Malayalam", level: "Native", icon: "fas fa-star" }
    ],
    certifications: [
        {
            title: "Qatar & UAE PRO & Government Documentation",
            issuer: "Hasel Academy of Training",
            year: "2024",
            description: "Specialized training in Visa Processing, Labour Documentation, Legal Compliance"
        }
    ]
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}

export const site = { name: 'ARA Agency', origin: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL?'https://'+process.env.VERCEL_URL:'http://localhost:4173'), markets: ['South Africa', 'New Zealand'] };
export const services = [
 {slug:'seo',name:'Search engine optimisation',short:'SEO',icon:'search',intro:'Be found by the people already looking for what you do.',description:'A clear, useful website is the foundation. We connect technical SEO, service content and local visibility so your business is easier to discover and understand.',items:['Technical site review and priorities','Search intent and keyword research','Service page structure and on-page SEO','Internal links and useful content planning','Local business information consistency','Measurement and ongoing improvements'],faq:['Does SEO guarantee rankings?','No. Search engines decide which pages appear. We focus on improving the quality, accessibility and relevance of your website, and measuring progress against agreed goals.']},
 {slug:'geo',name:'Generative engine optimisation',short:'GEO & AI search',icon:'spark',intro:'Make your business easier to understand in the age of AI search.',description:'Customers are asking more detailed questions. We help your website answer them clearly, with accurate business information, useful content and a sound technical foundation.',items:['AI search visibility review','Clear descriptions of your business and services','Useful answers to real customer questions','Relevant structured data that matches page content','Credible sources and content review processes','A measurement plan for changing search behaviour'],faq:['Is GEO separate from SEO?','They overlap. Crawlable pages, helpful content and reliable business information support both. GEO brings particular attention to how your expertise is explained and discovered in AI search. No provider can promise an AI citation.']},
 {slug:'web-design',name:'Website design & redesign',short:'Web design',icon:'window',intro:'New websites and redesigns for local businesses and organisations.',description:'Give customers a clear path from first impression to enquiry, with considered design, readable content and an experience that works across devices.',items:['Discovery and page planning','Responsive website design','Clear service and enquiry journeys','Accessible navigation and forms','Performance and technical SEO foundations','Launch support and maintenance options'],faq:['Can you redesign an existing website?','Yes. We first review what is working, what customers need and what can be retained. The scope can range from focused improvements to a complete redesign.']},
 {slug:'social-media',name:'Social media management',short:'Social media',icon:'calendar',intro:'Stay visible while you get on with your business.',description:'Create a consistent presence with a practical content plan, recognisable visuals and an approval process that fits the way you work.',items:['Content strategy and monthly planning','Branded graphics and captions','Instagram and Facebook content','Short-form video editing by agreement','Content approval and scheduling','Reporting and practical next steps'],faq:['Will every platform be included?','Your proposal defines the platforms, content volume, approval steps and reporting. TikTok and other channels can be included when they suit your audience and the agreed scope.']},
 {slug:'automation',name:'Business & social automation',short:'Automation',icon:'flow',intro:'Less chasing. More time for the work that matters.',description:'Connect repetitive steps in your customer journey, from recording an enquiry to reminders and follow-ups. Every workflow starts with a clear purpose and appropriate human oversight.',items:['Enquiry acknowledgement workflows','Lead capture and CRM updates','Appointment confirmations and reminders','Customer follow-up sequences','Content approval and scheduling workflows','Workflow testing and handover'],faq:['Does the demo send real messages?','No. The public workflow is a simulation. Live integrations, permissions, subscriptions and message content are agreed and tested separately for each project.']},
 {slug:'branding',name:'Digital branding',short:'Branding',icon:'shape',intro:'Look like the business you are becoming.',description:'Build a coherent identity across your website, social channels and customer touchpoints, with practical brand assets your team can use.',items:['Visual direction and brand foundations','Colour and typography systems','Digital brand assets','Social media templates','Website brand application','Simple brand usage guidance'],faq:['Can you work with our existing identity?','Yes. We can retain a recognisable brand and improve its consistency, or agree a broader refresh when the business needs it.']},
 {slug:'maintenance',name:'Website maintenance & support',short:'Maintenance',icon:'shield',intro:'Keep your digital home in good shape.',description:'Support your website after launch with agreed updates, monitoring and practical help. The right plan depends on the site and the systems it uses.',items:['Agreed content updates','Software updates where applicable','Backup and recovery planning','Form and link checks','Performance reviews','Support and improvement planning'],faq:['Is hosting included?','Hosting, domains, software subscriptions and response times are defined in your proposal. They are not automatically included in every maintenance plan.']}
];
export const prices = [
 {name:'Website redesign',price:'R4,999',period:'once-off',text:'A fresh foundation for your digital presence.',features:['Discovery and agreed page plan','Responsive design','SEO foundations','Enquiry journey'],service:'web-design'},
 {name:'Website + automation',price:'R7,999',period:'once-off',text:'A better website. A smoother way to work.',features:['Website redesign scope','An agreed automation workflow','Integration testing','Practical handover'],service:'automation'},
 {name:'Social media essentials',price:'R1,499',period:'per month',text:'A consistent presence for a busy business.',features:['Agreed monthly content plan','Branded graphics and captions','Approval and scheduling','Monthly review'],service:'social-media'},
 {name:'Social + automation',price:'R2,999',period:'per month',text:'Consistent content with connected processes.',features:['Social media essentials scope','Agreed approval workflow','Scheduling support','Workflow review'],service:'automation'},
 {name:'Website maintenance',price:'R499',period:'per month',text:'Practical care after launch.',features:['Agreed update allowance','Routine website checks','Maintenance support','Improvement recommendations'],service:'maintenance'}
];
export const redesignProjects = [
  {
    "slug": "st-marys-church",
    "title": "St. Mary’s Church",
    "industry": "Church website",
    "summary": "A welcoming homepage that helps newcomers plan a first visit.",
    "problem": "The original concept places service times, events and navigation in competing areas of the homepage.",
    "solution": "The redesign gives first-time visitors a clear way to join a service, then brings service times, ministries and events together just below the welcome.",
    "beforeAlt": "St. Mary’s Church mockup with purple sidebar buttons and separate service times and events panels",
    "afterAlt": "St. Mary’s Church redesign with a church at sunset, a Join a Service button and links to service times and ministries"
  },
  {
    "slug": "african-hair-salon",
    "title": "African Hair Salon",
    "industry": "Hair salon website",
    "summary": "A design that puts the salon’s styling and appointment booking front and centre.",
    "problem": "In the original concept, busy backgrounds and competing callouts make it difficult to browse styles or see how to book.",
    "solution": "The redesign leads with a portrait that showcases the salon’s braiding. It groups services in a clear menu and makes booking easy to spot from the navigation and homepage.",
    "beforeAlt": "African Hair Salon mockup with a purple background, three hairstyle photos and a starburst booking callout",
    "afterAlt": "African Hair Salon redesign with a braided hairstyle portrait, gold booking button and service categories"
  },
  {
    "slug": "mhlanga-funeral-services",
    "title": "Mhlanga Funeral Services",
    "industry": "Funeral services website",
    "summary": "A calm homepage that helps families find support and contact details quickly.",
    "problem": "The original concept gives a lot of space to the sidebar and places contact details below the main navigation.",
    "solution": "The redesign brings contact information to the top and groups funeral arrangements, memorials, pre-planning and family support into clearly marked routes.",
    "beforeAlt": "Mhlanga Funeral Services mockup with a burgundy sidebar, contact panel and a photo of a hearse",
    "afterAlt": "Mhlanga Funeral Services redesign with a protea at sunset, prominent contact information and four service categories"
  }
];

export const legacyProjects = [
 {slug:'studio-luma',title:'Studio Luma',industry:'Beauty & wellness',kind:'salon',colour:'lilac',summary:'A calmer booking journey for a fictional beauty studio.',scope:['Website design','Booking journey','Service content'],problem:'A cluttered homepage made treatments difficult to compare and the appointment information hard to find.',solution:'A clear treatment menu, readable service details and a visible booking action give visitors a simpler path to the information they need.'},
 {slug:'forma-build',title:'Forma Build',industry:'Construction & renovation',kind:'build',colour:'blue',summary:'A confident digital home for a fictional construction company.',scope:['Website redesign','Project gallery','Enquiry form'],problem:'A collection of disconnected project images did not explain the company’s services or how to enquire.',solution:'Services, project types and an organised enquiry journey make the offering easier to understand on desktop and mobile.'},
 {slug:'the-groom-room',title:'The Groom Room',industry:'Barber & grooming',kind:'barber',colour:'peach',summary:'A sharper online presence for a fictional neighbourhood barber.',scope:['Digital branding','Website design','Social templates'],problem:'Inconsistent visual assets and unclear service information created a fragmented online presence.',solution:'A coherent identity, simple service information and reusable social templates connect the customer experience.'}
];
export const faqs = [
 ['What does ARA help businesses with?','Our focus is SEO and GEO, supported by website design, social media, branding and business automation. We agree priorities around your business, audience and current digital presence.'],
 ['Do you work in South Africa and New Zealand?','Yes. We serve businesses in both markets, with South Africa as our initial focus. We work remotely and confirm project scope, currency and delivery arrangements in your proposal.'],
 ['Can you guarantee Google rankings or AI recommendations?','No. Search rankings, indexing and AI citations are controlled by the platforms. We work on the quality, clarity and technical foundations that support discoverability.'],
 ['Where should my business start?','Start with a website review. We look at your goals and the customer journey, then recommend a practical sequence of improvements.'],
 ['Can I start with one service?','Yes. You can start with a focused website, SEO or content project and add support as your needs change.']
];

export const projects = [...redesignProjects, ...legacyProjects];

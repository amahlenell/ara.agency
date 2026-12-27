import { site, services, prices, projects, faqs } from './content.mjs';
import { caseStudies } from './case-studies.mjs';
import { photo, servicePhotos } from './photos.mjs';
import { esc, icon, button, label, comparison, calendar, automation, miniSite } from './ui.mjs';
const slugify = text => text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const faqBlock=(items=faqs)=>`<div class="faq-list">${items.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const checks=items=>`<ul class="check-list">${items.map(x=>`<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
const intro=(kicker,title,text,actions='')=>`<div class="page-intro">${label(kicker)}<h1>${title}</h1><p>${esc(text)}</p>${actions}</div>`;
const crumb=(text,parent='')=>`<div class="breadcrumbs"><a href="/">Home</a>${parent?`<span><a href="/${esc(parent.toLowerCase())}">${esc(parent)}</a></span>`:''}<span>${esc(text)}</span></div>`;
const cta=()=>`<section class="section wrap"><div class="cta-panel">${label('Your next chapter starts here')}<h2>Your business deserves<br>a better digital presence.</h2><p>Let’s find the opportunities in your website, your visibility and the way you work.</p><div class="actions">${button('Request a free website review','/website-review')}${button('Let’s talk','/contact','secondary')}</div></div></section>`;
function serviceCard(s,i){return `<a class="service-card ${i<2?'featured':''}" href="/services/${s.slug}"><span class="service-icon">${icon(s.icon)}</span><h3>${esc(s.short)}</h3><p>${esc(s.intro)}</p><span class="text-link">Explore ${esc(s.short)}</span></a>`;}
const liveDemos = [
  {
    "name": "Olympus Manor Estate",
    "industry": "Hospitality & events",
    "type": "Redesign concept",
    "summary": "A venue homepage that helps visitors compare event spaces and find the right enquiry route.",
    "url": "https://olympus-manor-ara-concept.vercel.app/"
  },
  {
    "name": "BFG Electrical & Construction",
    "industry": "Solar & trade services",
    "type": "Redesign concept",
    "summary": "Three service categories, a project gallery and a quote form that starts an email draft.",
    "url": "https://bfg-solar-ara-concept.vercel.app/"
  },
  {
    "name": "Shodo Civils",
    "industry": "Civil infrastructure",
    "type": "Redesign concept",
    "summary": "A contractor homepage with service categories, selected project experience and a quote enquiry flow.",
    "url": "https://shodo-civils-redesign.vercel.app/"
  },
  {
    "name": "Kerk Projects",
    "industry": "Property improvements",
    "type": "Redesign concept",
    "summary": "A local trades homepage with a service directory, project photography and an enquiry form.",
    "url": "https://kerk-projects-redesign.vercel.app/"
  },
  {
    "name": "Maxco Truss Systems",
    "industry": "Roofing & manufacturing",
    "type": "Redesign concept",
    "summary": "A truss supplier homepage with product categories, a project gallery and a quote request flow.",
    "url": "https://maxco-truss-redesign.vercel.app/"
  },
  {
    "name": "RoofCraft NZ",
    "industry": "Roofing",
    "type": "Website concept",
    "summary": "A multi-page roofing demo with service pages, a project portfolio and a quote enquiry route.",
    "url": "https://roofcraft-nz.vercel.app/"
  },
  {
    "name": "Motionly",
    "industry": "Creative studio",
    "type": "Studio website",
    "summary": "A studio website with a visual portfolio and service pages for campaigns, social content and promotional films.",
    "url": "https://motionly.design/"
  }
];

const businessPhone = '+27 64 299 2977';
const phoneHref = 'tel:+27642992977';
const whatsappBase = 'https://wa.me/27642992977';
const whatsappHref = message => whatsappBase + '?text=' + encodeURIComponent(message);

const workCovers = {
  'Shodo Civils': '/images/work/shodo-civils.jpg',
  'Kerk Projects': '/images/work/kerk-projects.webp',
  'Maxco Truss Systems': '/images/work/maxco-truss.webp',
  'RoofCraft NZ': 'https://roofcraft-nz.vercel.app/assets/hero-7ra7u8_F.jpg',
  'Motionly': 'https://motionly.design/media/forest-fragrance.webp',
};

function demoCard(demo) {
  return `<a class="project-card" href="${esc(demo.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(demo.name)} demo (opens in a new tab)">
    ${workCovers[demo.name] ? `<div class="demo-grid-cover"><img src="${esc(workCovers[demo.name])}" alt="" width="720" height="450" loading="lazy" decoding="async"></div>` : ''}
    <div class="project-meta"><span>${esc(demo.industry)}</span><span class="tag">${esc(demo.type)}</span></div>
    <h3>${esc(demo.name)}</h3>
    <p>${esc(demo.summary)}</p>
    <span class="text-link">Open live demo <span aria-hidden="true">↗</span></span>
  </a>`;
}

function demoGallery() {
  return `<section class="section" id="live-demos" aria-labelledby="live-demos-heading">
    <div class="section-heading"><div><h2 id="live-demos-heading">Live website demos</h2></div></div>
    <div class="project-grid">${liveDemos.map(demoCard).join('')}</div>
  </section>`;
}

function projectCard(p){return `<a class="project-card" href="/work/${p.slug}"><div class="project-visual ${p.colour}">${miniSite(p.kind)}</div><div class="project-meta"><span>${esc(p.industry)}</span><span class="tag">Concept project</span></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>`;}
function blogPhoto(post, className) {
  const key = post.category === 'Websites' ? 'creative' : post.category === 'SEO & GEO' ? 'collaboration' : 'architecture';
  return photo(key, { className, sizes: '(max-width: 620px) calc(100vw - 36px), 45vw' });
}

function blogCard(p){return `<article class="blog-card" data-blog-category="${esc(p.category)}" data-blog-search="${esc((p.title+' '+p.summary).toLowerCase())}"><a href="/blog/${esc(p.slug)}">${blogPhoto(p, 'blog-cover-photo')}<div class="blog-meta"><span>${esc(p.category)}</span><span>${esc(p.readTime||'5 min')} read</span></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="text-link">Read the article</span></a></article>`;}
function navigation(path){return `<a class="skip-link" href="#main">Skip to content</a><div class="header-wrap wrap"><header class="site-header"><a class="logo" href="/" aria-label="ARA Agency home"><b>a.r.a</b><span>AGENCY</span></a><nav class="desktop-nav" aria-label="Main navigation"><a class="nav-link" href="/" ${path==='/'?'aria-current="page"':''}>Home</a><details class="nav-services"><summary>Services</summary><div class="nav-dropdown"><a href="/services">Explore all services</a>${services.map(s=>`<a href="/services/${s.slug}">${esc(s.short)}</a>`).join('')}</div></details>${[['/work','Work'],['/pricing','Pricing'],['/blog','Blog'],['/about','About']].map(([url,text])=>`<a class="nav-link" href="${url}" ${path.startsWith(url)?'aria-current="page"':''}>${text}</a>`).join('')}</nav>${button('Get a quote','/contact','secondary header-cta')}<button class="mobile-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button></header><nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">${[['/','Home'],['/services','Services'],['/services/seo','SEO'],['/services/geo','GEO & AI search'],['/work','Work'],['/blog','Blog'],['/about','About'],['/pricing','Pricing'],['/website-review','Free website review']].map(([url,text])=>`<a href="${url}">${text}</a>`).join('')}</nav></div>`;}
function footer(){return `<footer class="site-footer wrap"><div class="footer-top"><div class="footer-brand"><a class="logo" href="/" aria-label="ARA Agency home"><b>a.r.a</b><span>AGENCY</span></a></div><div class="footer-col"><strong>What we do</strong>${services.slice(0,5).map(s=>`<a href="/services/${s.slug}">${esc(s.short)}</a>`).join('')}</div><div class="footer-col"><strong>Explore</strong><a href="/work">Our work</a><a href="/blog">The blog</a><a href="/about">About ARA</a><a href="/pricing">Pricing</a><a href="/contact">Contact</a></div><div class="footer-col"><strong>Let’s build something</strong><a href="/website-review">Free website review</a><span>South Africa</span><span>New Zealand</span><a href="${phoneHref}">${businessPhone}</a><a href="${whatsappHref('Hi Amy, I’d like to enquire about ARA Digital.')}">WhatsApp Amy</a></div></div><div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} ARA Agency. All rights reserved.</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></div></footer>`;}
const featuredDemos = [
  { ...liveDemos.find(demo => demo.name === 'Shodo Civils'), detail: 'Put capabilities and project experience in front of buyers.', alt: 'Shodo Civils crew handling a large pipe on site' },
  { ...liveDemos.find(demo => demo.name === 'Kerk Projects'), detail: 'Show the finish and make it easy to ask for a quote.', alt: 'Contemporary house exterior and paved driveway from the Kerk Projects demo' },
  { ...liveDemos.find(demo => demo.name === 'Maxco Truss Systems'), detail: 'Help customers choose a roofing service before enquiring.', alt: 'Timber roof structure from the Maxco Truss Systems demo' },
];

function featuredDemo(demo, index) {
  return `<a class="featured-demo" href="${esc(demo.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(demo.name)} demo (opens in a new tab)">
    <div class="featured-demo-visual"><img src="${esc(workCovers[demo.name])}" alt="${esc(demo.alt)}" width="800" height="500" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ''}></div>
    <div class="featured-demo-info">
      <div><span>${esc(demo.industry)} · Redesign concept</span><h2>${esc(demo.name)}</h2><p>${esc(demo.detail)}</p><span class="demo-open">View live demo <span aria-hidden="true">↗</span></span></div>
    </div>
  </a>`;
}

function redesignOffer() {
  const pkg = prices.find(item => item.name === 'Business website');
  const care = prices.find(item => item.name === 'Website care');
  return `<section class="section redesign-offer" id="redesign-package" aria-labelledby="redesign-heading"><div class="wrap redesign-offer-grid">
    <div>
      <h2 id="redesign-heading">The Business Website package</h2>
      <p class="offer-price">${esc(pkg.price)} <span>${esc(pkg.period)}</span></p>
      ${checks(pkg.features)}
      <div class="actions">${button('Get a redesign quote on WhatsApp', whatsappHref('Hi Amy, I’d like a quote for the Business Website redesign package.'))}</div>
    </div>
    <dl class="offer-details">
      <div><dt>What to send us</dt><dd>Your current website link, logo, service list and any project photos you can share.</dd></div>
      <div><dt>Domain and hosting</dt><dd>We confirm the hosting, domain and any migration costs in your quote.</dd></div>
      <div><dt>Optional ongoing support</dt><dd>Website Care is ${esc(care.price)} per month. It covers agreed minor updates, backups and routine checks.</dd></div>
    </dl>
  </div></section>`;
}

function home(posts) {
  const priorities = [
    { title: 'Get found', description: 'Help customers find you on Google and understand what you do when they discover you through AI search.', link: '/services/seo', action: 'Explore search visibility' },
    { title: 'Make a strong first impression', description: 'Build a consistent identity so customers recognise your business from the first encounter.', link: '/services/branding', action: 'Explore branding' },
    { title: 'Follow up with less admin', description: 'Give new enquiries a clear next step and reduce the manual work that comes with chasing them.', link: '/services/automation', action: 'Explore automation' },
  ];
  return `<div class="ara-home">
    <div class="home-stage redesign-stage">
      <section class="wrap redesign-intro" aria-labelledby="redesign-title">
        <h1 id="redesign-title">Website redesigns for Gauteng trades.</h1>
        <p>Give customers a clear view of your services, your best work and how to get a quote.</p>
        <div class="actions">${button('See the redesign package', '#redesign-package')}${button('WhatsApp Amy', whatsappHref('Hi Amy, I’d like to talk about redesigning my website.'), 'ghost')}</div>
      </section>
      <section class="wrap redesign-work" id="selected-work" aria-label="Live website redesign demos">
        <div class="featured-demos">${featuredDemos.map(featuredDemo).join('')}</div>
        <a class="text-link all-demo-link" href="/work#live-demos">See all website demos <span aria-hidden="true">↗</span></a>
      </section>
    </div>

    ${redesignOffer()}

    <section class="section home-priorities"><div class="wrap">
      <div class="section-heading"><div><h2>Where we can help</h2></div>${button('Explore all services', '/services', 'secondary')}</div>
      <div class="priority-grid">${priorities.map(({title, description, link, action}) => `<article class="home-priority"><h3>${esc(title)}</h3><p>${esc(description)}</p><a class="text-link" href="${esc(link)}">${esc(action)} <span aria-hidden="true">↗</span></a></article>`).join('')}</div>
    </div></section>

    <section class="section wrap home-founder" aria-labelledby="meet-amy-heading">
      <div><h2 id="meet-amy-heading">Meet Amy Nell</h2><p>I founded ARA to help small businesses show what they do and make enquiries easier to handle.</p>${button('About ARA', '/about', 'secondary')}</div>
      <div class="founder-next"><h3>How a project starts</h3><ol><li>Tell us about your business and what you want to improve.</li><li>We agree on the scope, timing and what to measure.</li><li>We deliver the work and review what to improve next.</li></ol></div>
    </section>

    ${posts.length ? `<section class="section section-tint"><div class="wrap"><div class="section-heading"><div><h2>Insights for business owners</h2></div>${button('Explore the blog', '/blog', 'secondary')}</div><div class="blog-grid">${posts.slice(0, 3).map(blogCard).join('')}</div></div></section>` : ''}

    <section class="dark-band home-next"><div class="wrap">
      <h2>Ready to discuss your redesign?</h2>
      <p>Send Amy your current website link or tell her about the business you’re building.</p>
      <div class="actions">${button('Message Amy on WhatsApp', whatsappHref('Hi Amy, I’m interested in a website redesign.'), 'white')}${button('Request a free website review', '/website-review', 'secondary')}</div>
    </div></section>
  </div>`;
}
function caseCard(study) {
  const project = projects.find(entry => entry.slug === study.project);
  return projectCard({
    ...project,
    title: study.title,
    industry: study.category,
    slug: study.slug,
    summary: study.challenge,
  });
}

function caseStudyPage(study) {
  const service = services.find(entry => entry.slug === study.service);
  const project = projects.find(entry => entry.slug === study.project);
  const details = [
    ['The challenge', study.challenge],
    ['Who it serves', study.audience],
    ['The approach', study.approach],
    ['What to try or measure', study.example],
  ];
  const demo = {
    'case-study-website-redesign': comparison,
    'case-study-social-media': calendar,
    'case-study-enquiry-automation': automation,
  }[study.slug];
  return `<div class="wrap">
    ${crumb(study.title, 'Work')}
    ${intro('Concept case study · ' + study.category, esc(study.title), study.challenge)}
    <div class="notice">Illustrative project. The examples show proposed work and ways to evaluate it.</div>
    ${demo ? `<section class="section">${demo()}</section>` : `<div class="project-hero ${esc(project.colour)}">${miniSite(project.kind)}</div>`}
    <section class="section split" aria-label="Case study details">
      ${details.map(([heading, copy]) => `<div><h2>${esc(heading)}</h2><p>${esc(copy)}</p></div>`).join('')}
    </section>
    <div class="actions">
      ${button('Discuss this service', '/contact?service=' + service.slug)}
      ${button('Explore ' + service.short, '/services/' + service.slug, 'secondary')}
    </div>
  </div>${cta()}`;
}

function serviceCaseStudies(service) {
  const examples = caseStudies.filter(study => study.service === service.slug);
  if (!examples.length) return '';
  return `<section class="section">
    <div class="section-heading"><div><h2>${examples.length === 1 ? 'Case study' : 'Case studies'}</h2></div></div>
    <div class="project-grid">${examples.map(caseCard).join('')}</div>
  </section>`;
}

function servicePage(s){let demo=s.slug==='web-design'?comparison():s.slug==='social-media'?calendar():s.slug==='automation'?automation():'';return `<div class="wrap">${crumb(s.short,'Services')}<div class="intro-split service-intro">${intro(s.short,s.intro,s.description,`<div class="actions">${button('Let’s talk about your business','/contact?service='+s.slug)}${button('Request a website review','/website-review','secondary')}</div>`)}<figure class="service-photo">${photo(servicePhotos[s.slug] || 'collaboration',{eager:true,sizes:'(max-width: 620px) calc(100vw - 36px), (max-width: 850px) 40vw, 45vw'})}<figcaption>${icon(s.icon)}<span>${esc(s.short)}. Built around your business.</span></figcaption></figure></div><section class="section"><div class="section-heading"><div>${label('Built around your business')}<h2>What we can work on.</h2></div><p>Your proposal defines the deliverables, priorities and measures that fit your business.</p></div><div class="features-grid">${s.items.map(x=>`<div class="feature-item">${icon('check')}<span>${esc(x)}</span></div>`).join('')}</div></section>${demo?`<section class="section"><div class="section-heading"><div>${label('Explore the experience')}<h2>See the thinking in action.</h2></div></div>${demo}</section>`:''}${s.slug === 'web-design' ? `<section class="section"><div class="section-heading"><div><h2>Explore live website demos</h2></div>${button('View live demos', '/work#live-demos', 'secondary')}</div></section>` : ''}${serviceCaseStudies(s)}<section class="section"><div class="split"><div>${label('A practical first step')}<h2>Start with where<br>you are today.</h2><p>We review your current presence, understand your goals and agree a sensible scope. You will know what is included before the work begins.</p>${button('Start a conversation','/contact?service='+s.slug,'secondary')}</div><div>${faqBlock([s.faq,...faqs.slice(1,3)])}</div></div></section></div>${cta()}`;}
function whatsappEnquiry(review) {
  const message = review ? 'Hi Amy, I’d like a review of my website.' : 'Hi Amy, I’d like to discuss a project.';
  return `<form class="form-card glass whatsapp-enquiry" action="${whatsappBase}" method="get" data-message="${esc(message)}">
    <h2>${review ? 'Request a website review' : 'Send a project enquiry'}</h2>
    <p>We’ll prepare your message in WhatsApp for you to review and send.</p>
    <input type="hidden" name="text" value="${esc(message)}">
    <div class="form-grid">
      <label class="field">Your name <input data-enquiry-field="Name" autocomplete="name" maxlength="100" required></label>
      <label class="field">Business name <input data-enquiry-field="Business" autocomplete="organization" maxlength="140"></label>
      <label class="field full">Website ${review ? '' : '<small>Optional</small>'}<input type="url" data-enquiry-field="Website" placeholder="https://example.co.za" maxlength="300" ${review ? 'required' : ''}></label>
      <label class="field full">What would you like to improve? <textarea data-enquiry-field="Project" rows="4" maxlength="500" required></textarea></label>
    </div>
    <div class="actions"><button class="button primary" type="submit">Continue to WhatsApp</button></div>
  </form>`;
}

function hasOnlineEnquiry() {
  return (process.env.NODE_ENV === 'development' && process.env.LOCAL_FORM_MODE === 'true') ||
    Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY &&
      process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.RATE_LIMIT_SECRET);
}

function formPage(review=false){const field=(name,text,type='text',required=true,full=false)=>`<label class="field ${full?'full':''}">${text}${required?' *':' <small>Optional</small>'}<input type="${type}" name="${name}" ${required?'required':''} maxlength="${name==='website'?'2048':'180'}" ${name==='email'?'autocomplete="email"':name==='name'?'autocomplete="name"':''}></label>`;return `<div class="wrap">${crumb(review?'Free website review':'Contact')}<div class="form-layout"><div>${intro(review?'Website review':'Contact ARA',review?'Get a free website review':'Discuss your project',review?'Share your website link and what you’d like to improve.':'Tell Amy what you need and how to reach you.')}<div class="contact-detail"><strong>Amy Nell</strong><p><a class="text-link" href="${phoneHref}">${businessPhone}</a></p><div class="actions">${button('Message Amy on WhatsApp', whatsappHref(review ? 'Hi Amy, I’d like a free website review.' : 'Hi Amy, I’d like to discuss a project.'), 'secondary')}</div></div></div><section class="section">${hasOnlineEnquiry() ? `<form class="form-card glass enquiry-form" data-kind="${review?'review':'contact'}"><div class="form-grid">${field('name','Full name')}${field('email','Email address','email')}${field('business','Business name')}<label class="field">Country *<select name="country" required><option value="">Select your country</option><option>South Africa</option><option>New Zealand</option><option>Other</option></select></label>${review?field('website','Website URL','url',true,true):`<label class="field">Service required *<select name="service" required><option value="">Choose a service</option>${services.map(s=>`<option value="${s.slug}">${esc(s.short)}</option>`).join('')}<option value="unsure">Help me decide</option></select></label><label class="field">Project budget <small>Optional</small><select name="budget"><option value="">Prefer to discuss</option><option>Under R5,000</option><option>R5,000–R10,000</option><option>R10,000–R25,000</option><option>R25,000+</option><option>New Zealand project — quote in NZD</option></select></label>`}${field('phone','Phone number','tel',false)}${review?field('industry','Industry','text',false):field('website','Current website','url',false)}<label class="field full">${review?'What would you most like to improve?':'Tell us about your project'} *<textarea name="message" required maxlength="4000" rows="5"></textarea></label>${review?field('social','Social media links','text',false,true):''}</div><label class="honey" aria-hidden="true">Company website confirmation<input name="company_confirm" tabindex="-1" autocomplete="off"></label><label class="privacy-check"><input type="checkbox" name="consent" required><span>I agree that ARA may use these details to respond to my enquiry, as described in the <a href="/privacy">privacy notice</a>.</span></label><div class="actions"><button class="button primary" type="submit">${review?'Request my website review':'Send my enquiry'}</button></div><p class="small-note">Fields marked * are required. Please do not include sensitive personal information.</p><div class="form-status" role="status" aria-live="polite"></div></form>` : whatsappEnquiry(review)}</section></div></div>`;}
function blogIndex(posts){return `<div class="wrap">${crumb('Blog')}${intro('The ARA blog','A clearer view of<br>your digital world.','Practical thinking on SEO, AI search, websites and the everyday details that help businesses move forward.')}<section class="section" style="padding-top:10px"><div class="filter-bar"><div class="filters" aria-label="Filter articles">${['All articles',...new Set(posts.map(p=>p.category))].map((c,i)=>`<button class="${i===0?'selected':''}" data-category="${esc(i===0?'all':c)}" type="button" aria-pressed="${i===0}">${esc(c)}</button>`).join('')}</div><input class="search-input" type="search" id="blog-search" aria-label="Search articles" placeholder="Search the blog"></div><p class="small-note" id="blog-count" role="status">${posts.length} articles</p><div class="blog-grid">${posts.map(blogCard).join('')}<p class="empty-state" id="blog-empty" hidden>No articles match. Try another search or topic.</p></div></section></div>${cta()}`;}
function article(p,posts){return `<div class="wrap">${crumb(p.title,'Blog')}<header class="article-header">${label(p.category)}<h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p><div class="article-byline"><span>By ${esc(p.author)}</span><time datetime="${esc(p.date)}">${new Date(p.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time><span>${esc(p.readTime||'5 min')} read</span></div></header>${blogPhoto(p, 'article-cover-photo')}<div class="article-layout"><aside class="article-toc"><strong>In this article</strong>${p.sections.map(s=>`<a href="#${slugify(s.heading)}">${esc(s.heading)}</a>`).join('')}</aside><article class="article-body"><div class="answer-box"><strong>The starting point</strong><p>${esc(p.answer)}</p></div>${p.sections.map(s=>`<section id="${slugify(s.heading)}"><h2>${esc(s.heading)}</h2>${s.paragraphs.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`).join('')}${p.sources?.length?`<div class="source-list"><strong>Sources & further reading</strong><ul>${p.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`).join('')}</ul><p class="small-note">Reviewed ${esc(p.date)}. Platform guidance can change.</p></div>`:''}<div class="notice">Interested in applying this to your own business? <a class="text-link" href="/services/${esc(p.relatedService)}">Explore the service</a>.</div></article></div><section class="section"><div class="section-heading"><div>${label('Keep exploring')}<h2>A little more clarity.</h2></div></div><div class="blog-grid">${posts.filter(x=>x.slug!==p.slug).slice(0,2).map(blogCard).join('')}</div></section></div>${cta()}`;}
const legal=(privacy)=>`<div class="wrap legal">${crumb(privacy?'Privacy':'Terms')}${intro('Business information',privacy?'Privacy notice':'Terms of service','Draft for business and legal review. Updated 19 November 2026.')}<div class="notice">This draft needs review before a public launch. The responsible legal entity, privacy contact, retention period and any third-party provider details must be confirmed.</div>${(privacy?[
 ['What we collect','When you send an enquiry or request a website review, we collect the information you provide, including contact details, business information, country, website and your message.'],
 ['How we use enquiry details','We use your information to respond to your request, understand the work you are interested in and maintain a record of the enquiry. Sending an enquiry does not subscribe you to marketing.'],
 ['Storage and access','Enquiries are stored server-side. They are not displayed publicly. Authorised agency administrators can access the records to manage requests. Hosting providers may process data outside your country; provider arrangements need confirmation before public launch.'],
 ['Retention and your choices','A final retention schedule and privacy contact will be added before public launch. You may request access, correction or deletion of enquiry information, subject to applicable obligations.'],
 ['Analytics and cookies','Optional analytics, when configured, load only after you accept. You can change your choice using Cookie preferences. Enquiry details are excluded from analytics events. Spam verification may use Cloudflare Turnstile. The final provider arrangements will be confirmed before public launch.'],
 ['Questions','Use the contact enquiry form for privacy questions. Do not send identity documents or sensitive information through the public form.']
 ]:[
 ['Using this website','This website describes ARA services and provides educational content. Information is general and does not replace a project-specific assessment or professional advice.'],
 ['Project scope and pricing','Prices shown are indicative starting prices in South African rand. Deliverables, revision limits, timelines, setup fees, third-party costs and payment terms must be agreed in a written proposal. New Zealand work is quoted separately in NZD.'],
 ['Search visibility','Search engines and AI platforms control indexing, rankings and citations. ARA does not guarantee specific rankings, traffic, recommendations or revenue.'],
 ['Concepts and demonstrations','Portfolio concepts use fictional businesses. Interactive workflows are simulations and do not send messages, publish posts or create appointments. No client outcome is implied.'],
 ['Content and intellectual property','Rights to project deliverables, pre-existing assets, third-party materials and client-supplied content must be set out in the project agreement.'],
 ['Before public launch','The responsible legal entity, governing law, contact information and appropriate liability provisions need confirmation and legal review. These draft website terms do not replace a signed project agreement.']
 ]).map(([h,p])=>`<section><h2>${h}</h2><p>${p}</p></section>`).join('')}</div>`;
export const publicPaths=posts=>['/','/services',...services.map(s=>'/services/'+s.slug),'/work',...projects.map(p=>'/work/'+p.slug),...caseStudies.map(study=>'/work/'+study.slug),'/about','/pricing','/contact','/website-review','/blog',...posts.map(p=>'/blog/'+p.slug),'/privacy','/terms'];
export function render(path,posts){let content,title,description,schemaExtra=[];let status=200;const service=services.find(s=>path==='/services/'+s.slug),post=posts.find(p=>path==='/blog/'+p.slug),project=projects.find(p=>path==='/work/'+p.slug),caseStudy=caseStudies.find(study=>path==='/work/'+study.slug);
 if(path==='/'){content=home(posts);title='Website Redesign for Gauteng Trades & Service Businesses';description='Explore live website redesign demos for Gauteng trades and service businesses. See what the ARA Business Website package includes and enquire directly with Amy.';}
 else if(service){content=servicePage(service);title=service.name;description=service.description;schemaExtra.push({'@type':'Service',name:service.name,description:service.description,provider:{'@id':site.origin+'/#organization'},areaServed:site.markets.map(name=>({'@type':'Country',name}))});}
 else if(path==='/services'){title='Our services';description='SEO and GEO at the centre, supported by website design, social media, branding and automation.';content=`<div class="wrap">${crumb('Services')}<div class="intro-split service-intro">${intro('A connected approach','Be found.<br>Look the part.<br>Work smarter.',description)}<figure class="service-photo">${photo('collaboration',{eager:true,sizes:'(max-width: 620px) calc(100vw - 36px), (max-width: 850px) 40vw, 45vw'})}<figcaption>${icon('shape')}<span>One connected digital presence.</span></figcaption></figure></div><section class="section" style="padding-top:10px"><div class="service-grid">${services.map(serviceCard).join('')}</div></section></div>${cta()}`;}
 else if(path==='/blog'){title='The ARA Blog';description='Practical guides to SEO, GEO, website design and digital growth for businesses in South Africa and New Zealand.';content=blogIndex(posts);schemaExtra.push({'@type':'Blog',name:'The ARA Blog',url:site.origin+'/blog'});}
 else if(post){title=post.title;description=post.summary;content=article(post,posts);schemaExtra.push({'@type':'BlogPosting',headline:post.title,description:post.summary,datePublished:post.date,dateModified:post.date,author:{'@type':'Organization',name:post.author,url:site.origin+'/about'},publisher:{'@id':site.origin+'/#organization'},mainEntityOfPage:site.origin+path});}
 else if(path==='/work'){title='Our Work & Case Studies';description='Explore live website demos and ARA’s concept case studies across design, search, social media, branding, automation and maintenance.';content=`<div class="wrap">${crumb('Work')}${intro('Portfolio','Our work','Explore working websites, fictional design concepts and case studies.')}${demoGallery()}<section class="section"><div class="section-heading"><div><h2>Fictional design concepts</h2></div></div><div class="project-grid">${projects.map(projectCard).join('')}</div></section><section class="section"><div class="section-heading"><div><h2>Case studies by service</h2></div></div><div class="project-grid">${caseStudies.map(caseCard).join('')}</div></section></div>${cta()}`;}
 else if(caseStudy){title=caseStudy.title+' — Concept Case Study';description=caseStudy.challenge;content=caseStudyPage(caseStudy);}
 else if(project){title=project.title+' — Concept Design';description=project.summary;content=`<div class="wrap">${crumb(project.title,'Work')}${intro('Fictional concept · '+project.industry,esc(project.title),project.summary)}<div class="project-hero ${project.colour}">${miniSite(project.kind)}</div><section class="section split"><div>${label('The starting point')}<h2>The challenge.</h2><p>${esc(project.problem)}</p></div><div>${label('The design thinking')}<h2>A clearer experience.</h2><p>${esc(project.solution)}</p>${checks(project.scope)}</div></section><div class="notice">This is a fictional demonstration, not a completed client project. No measured performance results are claimed.</div>${project.kind==='salon'?`<section class="section">${comparison()}</section>`:''}</div>${cta()}`;}
 else if(path==='/about'){title='About ARA';description='An independent digital agency helping businesses in South Africa and New Zealand build a clearer, more connected online presence.';content=`<div class="wrap">${crumb('About')}${intro('A little about us','Thoughtful work.<br>A connected vision.',description)}<div class="about-photo-grid">${photo('team',{eager:true,sizes:'(max-width: 620px) calc(100vw - 36px), 60vw'})}${photo('collaboration',{className:'about-collaboration',sizes:'(max-width: 620px) calc(100vw - 36px), 35vw'})}</div><section class="section split"><div>${label('What we believe')}<h2>A good business<br>deserves a clear voice.</h2><p>Your website, your content and the way you work should tell the same story. We help bring those pieces together.</p><p>SEO and GEO are central to our approach. Website design, social media, branding and automation support a presence that is easier to discover and easier to use.</p></div><div class="glass" style="padding:35px">${label('Our approach')}<h3>Clarity before complexity.</h3><p>Start with the customer, agree the priorities and build something your business can maintain.</p>${checks(['A clear scope before work begins','Honest expectations about search visibility','Design that serves a real purpose','Practical support as your needs grow'])}</div></section><section class="section split about-markets">${photo('architecture')}<div><div class="section-heading"><div>${label('Where we work')}<h2>Two markets.<br>One considered approach.</h2></div></div><p>Serving South Africa and New Zealand through remote collaboration, with delivery arrangements confirmed for each project.</p>${faqBlock()}</div></section></div>${cta()}`;}
 else if(path==='/pricing'){title='Pricing & Packages';description='Indicative South African pricing for websites, automation, social media and maintenance. SEO and GEO are scoped to your business.';content=`<div class="wrap">${crumb('Pricing')}${intro('A practical starting point','Transparent pricing.<br>Real value.','Start with what your business needs now. These indicative South African starting prices help begin the conversation; your proposal confirms the final scope.')}<section class="section" style="padding-top:10px"><div class="glass" style="padding:30px;margin-bottom:28px"><div class="split"><div>${label('Our core focus')}<h3>SEO & GEO, scoped to your business.</h3><p>We review your current website, content and goals before recommending an engagement. Request a tailored quote for search and AI visibility work.</p></div><div>${button('Discuss SEO & GEO','/contact?service=seo')}${checks(['Agreed deliverables and priorities','Clear reporting expectations','No ranking or AI citation guarantees'])}</div></div></div><div class="pricing-grid">${prices.map(p=>`<div class="price-card"><span class="price-label">${p.name==='Business website'?'RECOMMENDED · STARTING FROM':'STARTING FROM'}</span><h3>${p.name}</h3><div class="price">${p.price}</div><span class="price-label">${p.period} · ZAR</span><p>${p.text}</p>${checks(p.features)}${button('Discuss this package','/contact?service='+p.service,'secondary')}</div>`).join('')}</div><div class="section-heading" style="margin-top:48px"><div><h2>Grow beyond your website.</h2></div><p>Optional services, tailored to your goals.</p></div><div class="pricing-grid">${[['Website redesign','From R2,500'],['Landing page development','R1,000–R2,500'],['SEO management','R1,500–R4,000/month'],['Google Ads management','R1,500–R4,000/month'],['Meta Ads management','R1,500–R4,000/month'],['Google Business Profile optimisation','R750–R1,500'],['Website content updates','R350–R750/hour'],['AI chatbot integration','From R1,500'],['Business automation','Custom quotation']].map(([name,price])=>`<div class="price-card"><h3>${name}</h3><p><strong>${price}</strong></p>${button('Request a quote','/contact','secondary')}</div>`).join('')}</div><div class="notice">Website projects require a 50% deposit before work begins, with the balance due before launch or handover. Provisional starting prices. Page counts, content volume, integrations, revision limits, timelines, taxes, setup fees and ongoing costs are confirmed in your proposal. Domain names, hosting, third-party subscriptions, paid media and major content production are excluded unless expressly included. New Zealand projects are quoted separately in NZD; no automatic currency conversion is used.</div></section></div>${cta()}`;}
 else if(path==='/contact'||path==='/website-review'){title=path==='/contact'?'Contact ARA':'Free Website Review';description=path==='/contact'?'Tell ARA about your business and your goals for SEO, GEO, websites, social media or automation.':'Request a free review of your business website and discuss opportunities to improve clarity, usability and visibility.';content=formPage(path==='/website-review');}
 else if(path==='/privacy'||path==='/terms'){title=path==='/privacy'?'Privacy Notice':'Terms of Service';description='Draft '+title.toLowerCase()+' for ARA Agency, pending final business and legal review.';content=legal(path==='/privacy');}
 else{status=404;title='Page Not Found';description='This page could not be found. Explore ARA services or return home.';content=`<div class="wrap error-page">${label('A little detour')}<h1>This page isn’t here.</h1><p>Let’s get you back to somewhere useful.</p><div class="actions">${button('Back to home','/')}${button('Explore our services','/services','secondary')}</div></div>`;}
 const url=site.origin+(path==='/'?'/':path);const schemas=[{'@type':'Organization','@id':site.origin+'/#organization',name:site.name,url:site.origin,areaServed:site.markets.map(name=>({'@type':'Country',name}))},{'@type':'WebSite','@id':site.origin+'/#website',name:site.name,url:site.origin},...schemaExtra];if(path!=='/'&&status===200)schemas.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:site.origin+'/'},{'@type':'ListItem',position:2,name:title,item:url}]});
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | ARA Agency</title><meta name="description" content="${esc(description)}"><meta name="robots" content="${status===404?'noindex,follow':'index,follow'}"><link rel="canonical" href="${esc(url)}"><meta name="theme-color" content="#101110"><meta property="og:site_name" content="ARA Agency"><meta property="og:type" content="${post?'article':'website'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${site.origin}/share.svg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><link rel="alternate" type="application/rss+xml" title="The ARA Blog" href="/feed.xml"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schemas}).replace(/</g,'\\u003c')}</script><script src="/client.js" defer></script></head><body>${navigation(path)}<main id="main">${content}</main>${footer()}</body></html>`;
 return {html,status,title,description};
}

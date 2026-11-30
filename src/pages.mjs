import { site, services, prices, projects, redesignProjects, faqs } from './content.mjs';
import { photo, servicePhotos } from './photos.mjs';
import { esc, icon, button, label, heroVisual, calendar, automation, miniSite } from './ui.mjs';
const slugify = text => text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const faqBlock=(items=faqs)=>`<div class="faq-list">${items.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const checks=items=>`<ul class="check-list">${items.map(x=>`<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
const intro=(kicker,title,text,actions='')=>`<div class="page-intro">${label(kicker)}<h1>${title}</h1><p>${esc(text)}</p>${actions}</div>`;
const crumb=(text,parent='')=>`<div class="breadcrumbs"><a href="/">Home</a>${parent?`<span><a href="/${esc(parent.toLowerCase())}">${esc(parent)}</a></span>`:''}<span>${esc(text)}</span></div>`;

const cta=()=>`<section class="section wrap"><div class="cta-panel">
  <h2>Let’s talk about your website.</h2>
  <p>Tell us what you need, or share your current site for a free review.</p>
  <div class="actions">${button('Get a website quote','/contact?service=web-design')}${button('Request a free website review','/website-review','secondary')}</div>
</div></section>`;

function serviceCard(s,i){return `<a class="service-card ${i<2?'featured':''}" href="/services/${s.slug}"><span class="service-icon">${icon(s.icon)}</span><h3>${esc(s.short)}</h3><p>${esc(s.intro)}</p><span class="text-link">Explore ${esc(s.short)}</span></a>`;}

function redesignImage(project, stage, thumbnail = false) {
  const image = '/images/redesigns/' + project.slug + '-' + stage;
  const alt = esc(stage === 'before' ? project.beforeAlt : project.afterAlt);
  const sizes = '(max-width: 620px) calc(100vw - 36px), (max-width: 850px) 50vw, 33vw';
  const sources = thumbnail ? ` srcset="${image}-640.webp 640w, ${image}.webp 1440w" sizes="${sizes}"` : '';
  return `<img src="${image}${thumbnail ? '-640' : ''}.webp"${sources} width="1440" height="960" alt="${alt}" loading="lazy" decoding="async">`;
}

function projectCard(project) {
  return `<a class="project-card redesign-card" href="/work/${project.slug}">
    <div class="project-visual">${redesignImage(project, 'after', true)}</div>
    <div class="project-meta">${esc(project.industry)}</div>
    <h3>${esc(project.title)}</h3>
    <p>${esc(project.summary)}</p>
    <span class="text-link">See before and after</span>
  </a>`;
}

function redesignCaseStudy(project) {
  return `<div class="wrap">${crumb(project.title, 'Work')}
    ${intro('Redesign concept · '+project.industry, esc(project.title), project.summary)}
    <div class="redesign-pair">
      ${[['before', 'Before'], ['after', 'After']].map(([stage, caption]) => `
        <figure>
          <figcaption>${caption}</figcaption>
          <a href="/images/redesigns/${project.slug}-${stage}.webp" aria-label="View full-size ${stage} mockup">
            ${redesignImage(project, stage)}
          </a>
        </figure>`).join('')}
    </div>
    <section class="section split redesign-notes">
      <div><h2>The starting point</h2><p>${esc(project.problem)}</p></div>
      <div><h2>What changed</h2><p>${esc(project.solution)}</p></div>
    </section>
    <div class="actions">${button('See all redesigns', '/work', 'secondary')}</div>
  </div>${cta()}`;
}

function blogCard(p){return `<article class="blog-card" data-blog-category="${esc(p.category)}" data-blog-search="${esc((p.title+' '+p.summary).toLowerCase())}"><a href="/blog/${esc(p.slug)}"><div class="blog-art ${esc(p.theme||'lilac')}">${icon(p.category==='SEO & GEO'?'spark':p.category==='Websites'?'window':'search')}</div><div class="blog-meta"><span>${esc(p.category)}</span><span>${esc(p.readTime||'5 min')} read</span></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="text-link">Read the article</span></a></article>`;}

function navigation(path) {
  const links = [
    ['/services/web-design', 'Web design'],
    ['/work', 'Work'],
    ['/about', 'About'],
  ];
  const navLinks = links.map(([url, name]) => `<a class="nav-link" href="${url}"${path.startsWith(url) ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  return `<a class="skip-link" href="#main">Skip to content</a>
    <div class="header-wrap wrap">
      <header class="site-header">
        <a class="logo" href="/" aria-label="ARA Agency home"><b>a.r.a</b><span>AGENCY</span></a>
        <nav class="desktop-nav" aria-label="Main navigation">${navLinks}</nav>
        ${button('Get a quote', '/contact?service=web-design', 'secondary header-cta')}
        <button class="mobile-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button>
      </header>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">${navLinks}<a href="/contact?service=web-design">Get a quote</a></nav>
    </div>`;
}

function footer() {
  return `<footer class="site-footer wrap">
    <div class="footer-top">
      <div class="footer-brand"><a class="logo" href="/" aria-label="ARA Agency home"><b>a.r.a</b><span>AGENCY</span></a><p>Website design and redesign</p></div>
      <div class="footer-col"><strong>Websites</strong><a href="/services/web-design">Web design</a><a href="/work">Redesign examples</a><a href="/website-review">Free website review</a></div>
      <div class="footer-col"><strong>Explore</strong><a href="/about">About ARA</a><a href="/services">All services</a><a href="/blog">Blog</a></div>
      <div class="footer-col"><strong>Get in touch</strong><a href="/contact?service=web-design">Get a quote</a><a href="/pricing">Pricing</a><span>South Africa &amp; New Zealand</span></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} ARA Agency</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></div>
  </footer>`;
}


function home() {
  return `<div class="home-stage"><div class="wrap">
    <section class="hero website-hero">
      <div class="hero-copy">
        ${label('Website design studio')}
        <h1>Websites that work for <em>local businesses.</em></h1>
        <p>ARA builds new websites and redesigns existing ones for salons, churches, funeral homes and other local organisations. Make it easy for people to book, visit or get in touch.</p>
        <div class="actions">${button('Get a website quote','/contact?service=web-design')}${button('See before and after','#transformation','ghost')}</div>
      </div>
      ${heroVisual()}
    </section>
  </div></div>
  <section class="section wrap" id="transformation">
    <div class="section-heading"><div><h2>Before and after</h2></div><p>Three redesign concepts built around what visitors come to do.</p></div>
    <div class="project-grid">${redesignProjects.map(projectCard).join('')}</div>
  </section>
  <section class="section section-tint">
    <div class="wrap split website-offers">
      ${photo('website-planning')}
      <div class="split-copy">
        <h2>New websites and redesigns</h2>
        <h3>Build your first site</h3>
        <p>Give people one place to learn what you do, see your work and take the next step. We design for phones and desktops from the start.</p>
        <h3>Refresh your existing site</h3>
        <p>Update the look, simplify the pages and make key details easier to find, from opening hours and service times to booking or contact buttons.</p>
        ${button('Explore web design','/services/web-design','secondary')}
      </div>
    </div>
  </section>
  <section class="section wrap website-process">
    <div class="section-heading"><div><h2>How we work</h2></div></div>
    <div class="process-grid">
      <div class="process-item"><h3>Agree the scope</h3><p>Tell us what people need to do on your site. We’ll agree on pages, features and what goes into the quote.</p></div>
      <div class="process-item"><h3>Design and build</h3><p>See the direction before launch and give feedback on the layout, copy and calls to action.</p></div>
      <div class="process-item"><h3>Test and launch</h3><p>We check the site on mobile and desktop and test the key links and forms before it goes live.</p></div>
    </div>
  </section>
  ${cta()}`;
}

function servicePage(s){let demo=s.slug==='web-design'?`<div class="project-grid">${redesignProjects.map(projectCard).join('')}</div>`:s.slug==='social-media'?calendar():s.slug==='automation'?automation():'';return `<div class="wrap">${crumb(s.short,'Services')}<div class="intro-split service-intro">${intro(s.short,s.intro,s.description,`<div class="actions">${button('Let’s talk about your business','/contact?service='+s.slug)}${button('Request a website review','/website-review','secondary')}</div>`)}<figure class="service-photo">${photo(servicePhotos[s.slug] || 'collaboration',{eager:true,sizes:'(max-width: 620px) calc(100vw - 36px), (max-width: 850px) 40vw, 45vw'})}<figcaption>${icon(s.icon)}<span>${esc(s.short)}. Built around your business.</span></figcaption></figure></div><section class="section"><div class="section-heading"><div>${label('Built around your business')}<h2>What we can work on.</h2></div><p>Your proposal defines the deliverables, priorities and measures that fit your business.</p></div><div class="features-grid">${s.items.map(x=>`<div class="feature-item">${icon('check')}<span>${esc(x)}</span></div>`).join('')}</div></section>${demo?`<section class="section"><div class="section-heading"><div>${label(s.slug==='web-design'?'Redesign concepts':'Explore the experience')}<h2>${s.slug==='web-design'?'Before and after':'See the thinking in action.'}</h2></div></div>${demo}</section>`:''}<section class="section"><div class="split"><div>${label('A practical first step')}<h2>Start with where<br>you are today.</h2><p>We review your current presence, understand your goals and agree a sensible scope. You will know what is included before the work begins.</p>${button('Start a conversation','/contact?service='+s.slug,'secondary')}</div><div>${faqBlock([s.faq,...faqs.slice(1,3)])}</div></div></section></div>${cta()}`;}
function formPage(review=false){const field=(name,text,type='text',required=true,full=false)=>`<label class="field ${full?'full':''}">${text}${required?' *':' <small>Optional</small>'}<input type="${type}" name="${name}" ${required?'required':''} maxlength="${name==='website'?'2048':'180'}" ${name==='email'?'autocomplete="email"':name==='name'?'autocomplete="name"':''}></label>`;return `<div class="wrap">${crumb(review?'Free website review':'Contact')}<div class="form-layout"><div>${intro(review?'A fresh perspective':'Let’s build your next chapter',review?'Your website.<br>A fresh pair of eyes.':'Good things start<br>with a conversation.',review?'Tell us about your website and where you would like it to work harder. We will use your enquiry to understand your goals and discuss the next step.':'Tell us what you do and what you need from your website or digital project.')}<div class="contact-detail"><strong>Where we work</strong><p>South Africa & New Zealand<br>Remote collaboration, considered delivery.</p></div><div class="contact-detail"><strong>${review?'What happens next?':'Not sure where to start?'}</strong><p>${review?'Your request is recorded for the agency to review. Any further work and delivery arrangements will be agreed with you.':'A website review is a useful place to begin. We can help you identify the priorities before committing to a wider project.'}</p>${review?'':`<a class="text-link" href="/website-review">Request a website review</a>`}</div>${photo('partnership',{className:'contact-photo'})}</div><section class="section"><form class="form-card glass enquiry-form" data-kind="${review?'review':'contact'}"><div class="form-grid">${field('name','Full name')}${field('email','Email address','email')}${field('business','Business name')}<label class="field">Country *<select name="country" required><option value="">Select your country</option><option>South Africa</option><option>New Zealand</option><option>Other</option></select></label>${review?field('website','Website URL','url',true,true):`<label class="field">Service required *<select name="service" required><option value="">Choose a service</option>${services.map(s=>`<option value="${s.slug}">${esc(s.short)}</option>`).join('')}<option value="unsure">Help me decide</option></select></label><label class="field">Project budget <small>Optional</small><select name="budget"><option value="">Prefer to discuss</option><option>Under R5,000</option><option>R5,000–R10,000</option><option>R10,000–R25,000</option><option>R25,000+</option><option>New Zealand project — quote in NZD</option></select></label>`}${field('phone','Phone number','tel',false)}${review?field('industry','Industry','text',false):field('website','Current website','url',false)}<label class="field full">${review?'What would you most like to improve?':'Tell us about your project'} *<textarea name="message" required maxlength="4000" rows="5"></textarea></label>${review?field('social','Social media links','text',false,true):''}</div><label class="honey" aria-hidden="true">Company website confirmation<input name="company_confirm" tabindex="-1" autocomplete="off"></label><label class="privacy-check"><input type="checkbox" name="consent" required><span>I agree that ARA may use these details to respond to my enquiry, as described in the <a href="/privacy">privacy notice</a>.</span></label><div class="actions"><button class="button primary" type="submit">${review?'Request my website review':'Send my enquiry'}</button></div><p class="small-note">Fields marked * are required. Please do not include sensitive personal information.</p><div class="form-status" role="status" aria-live="polite"></div></form></section></div></div>`;}
function blogIndex(posts){return `<div class="wrap">${crumb('Blog')}${intro('The ARA blog','A clearer view of<br>your digital world.','Practical thinking on SEO, AI search, websites and the everyday details that help businesses move forward.')}<section class="section" style="padding-top:10px"><div class="filter-bar"><div class="filters" aria-label="Filter articles">${['All articles',...new Set(posts.map(p=>p.category))].map((c,i)=>`<button class="${i===0?'selected':''}" data-category="${esc(i===0?'all':c)}" type="button" aria-pressed="${i===0}">${esc(c)}</button>`).join('')}</div><input class="search-input" type="search" id="blog-search" aria-label="Search articles" placeholder="Search the blog"></div><p class="small-note" id="blog-count" role="status">${posts.length} articles</p><div class="blog-grid">${posts.map(blogCard).join('')}<p class="empty-state" id="blog-empty" hidden>No articles match. Try another search or topic.</p></div></section></div>${cta()}`;}
function article(p,posts){return `<div class="wrap">${crumb(p.title,'Blog')}<header class="article-header">${label(p.category)}<h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p><div class="article-byline"><span>By ${esc(p.author)}</span><time datetime="${esc(p.date)}">${new Date(p.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time><span>${esc(p.readTime||'5 min')} read</span></div></header><div class="article-layout"><aside class="article-toc"><strong>In this article</strong>${p.sections.map(s=>`<a href="#${slugify(s.heading)}">${esc(s.heading)}</a>`).join('')}</aside><article class="article-body"><div class="answer-box"><strong>The starting point</strong><p>${esc(p.answer)}</p></div>${p.sections.map(s=>`<section id="${slugify(s.heading)}"><h2>${esc(s.heading)}</h2>${s.paragraphs.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`).join('')}${p.sources?.length?`<div class="source-list"><strong>Sources & further reading</strong><ul>${p.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`).join('')}</ul><p class="small-note">Reviewed ${esc(p.date)}. Platform guidance can change.</p></div>`:''}<div class="notice">Interested in applying this to your own business? <a class="text-link" href="/services/${esc(p.relatedService)}">Explore the service</a>.</div></article></div><section class="section"><div class="section-heading"><div>${label('Keep exploring')}<h2>A little more clarity.</h2></div></div><div class="blog-grid">${posts.filter(x=>x.slug!==p.slug).slice(0,2).map(blogCard).join('')}</div></section></div>${cta()}`;}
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
export const publicPaths=posts=>['/','/services',...services.map(s=>'/services/'+s.slug),'/work',...redesignProjects.map(p=>'/work/'+p.slug),'/about','/pricing','/contact','/website-review','/blog',...posts.map(p=>'/blog/'+p.slug),'/privacy','/terms'];
export function render(path,posts){let content,title,description,schemaExtra=[];let status=200;const service=services.find(s=>path==='/services/'+s.slug),post=posts.find(p=>path==='/blog/'+p.slug),project=projects.find(p=>path==='/work/'+p.slug);
 if(path==='/'){content=home();title='Website Design & Redesign';description='ARA builds and redesigns websites for local businesses and organisations, including salons, churches and funeral homes.';}
 else if(service){content=servicePage(service);title=service.name;description=service.description;schemaExtra.push({'@type':'Service',name:service.name,description:service.description,provider:{'@id':site.origin+'/#organization'},areaServed:site.markets.map(name=>({'@type':'Country',name}))});}
 else if(path==='/services'){title='Our services';description='SEO and GEO at the centre, supported by website design, social media, branding and automation.';content=`<div class="wrap">${crumb('Services')}<div class="intro-split service-intro">${intro('A connected approach','Be found.<br>Look the part.<br>Work smarter.',description)}<figure class="service-photo">${photo('collaboration',{eager:true,sizes:'(max-width: 620px) calc(100vw - 36px), (max-width: 850px) 40vw, 45vw'})}<figcaption>${icon('shape')}<span>One connected digital presence.</span></figcaption></figure></div><section class="section" style="padding-top:10px"><div class="service-grid">${services.map(serviceCard).join('')}</div></section></div>${cta()}`;}
 else if(path==='/blog'){title='The ARA Blog';description='Practical guides to SEO, GEO, website design and digital growth for businesses in South Africa and New Zealand.';content=blogIndex(posts);schemaExtra.push({'@type':'Blog',name:'The ARA Blog',url:site.origin+'/blog'});}
 else if(post){title=post.title;description=post.summary;content=article(post,posts);schemaExtra.push({'@type':'BlogPosting',headline:post.title,description:post.summary,datePublished:post.date,dateModified:post.date,author:{'@type':'Organization',name:post.author,url:site.origin+'/about'},publisher:{'@id':site.origin+'/#organization'},mainEntityOfPage:site.origin+path});}

 else if(path==='/work'){
   title='Website Redesign Case Studies';
   description='See before-and-after website redesign concepts for a church, a hair salon and a funeral home.';
   content=`<div class="wrap">${crumb('Work')}${intro('Design portfolio','Website redesign case studies',description)}
     <section class="section redesign-index"><div class="project-grid">${redesignProjects.map(projectCard).join('')}</div></section>
   </div>${cta()}`;
 }
 else if(project && redesignProjects.includes(project)){
   title=project.title+' | Website Redesign Concept';
   description=project.summary;
   content=redesignCaseStudy(project);
 }
 else if(project){
   title=project.title+' | Concept Design';
   description=project.summary;
   content=`<div class="wrap">${crumb(project.title,'Work')}${intro('Redesign concept · '+project.industry,esc(project.title),project.summary)}
     <div class="project-hero ${project.colour}">${miniSite(project.kind)}</div>
     <section class="section split"><div><h2>The starting point</h2><p>${esc(project.problem)}</p></div><div><h2>What changed</h2><p>${esc(project.solution)}</p>${checks(project.scope)}</div></section>
   </div>${cta()}`;
 }

 else if(path==='/about'){title='About ARA';description='An independent digital agency helping businesses in South Africa and New Zealand build a clearer, more connected online presence.';content=`<div class="wrap">${crumb('About')}${intro('A little about us','Thoughtful work.<br>A connected vision.',description)}<div class="about-photo-grid">${photo('team',{eager:true,sizes:'(max-width: 620px) calc(100vw - 36px), 60vw'})}${photo('collaboration',{className:'about-collaboration',sizes:'(max-width: 620px) calc(100vw - 36px), 35vw'})}</div><section class="section split"><div>${label('What we believe')}<h2>A good business<br>deserves a clear voice.</h2><p>Your website, your content and the way you work should tell the same story. We help bring those pieces together.</p><p>Website design is at the heart of our work. We help local organisations make the information people need easy to find, with search, content and ongoing support available as needed.</p></div><div class="glass" style="padding:35px">${label('Our approach')}<h3>Clarity before complexity.</h3><p>Start with the customer, agree the priorities and build something your business can maintain.</p>${checks(['A clear scope before work begins','Honest expectations about search visibility','Design that serves a real purpose','Practical support as your needs grow'])}</div></section><section class="section split about-markets">${photo('community')}<div><div class="section-heading"><div>${label('Where we work')}<h2>Two markets.<br>One considered approach.</h2></div></div><p>Serving South Africa and New Zealand through remote collaboration, with delivery arrangements confirmed for each project.</p>${faqBlock()}</div></section></div>${cta()}`;}
 else if(path==='/pricing'){title='Pricing & Packages';description='Indicative South African pricing for websites, automation, social media and maintenance. SEO and GEO are scoped to your business.';content=`<div class="wrap">${crumb('Pricing')}${intro('A practical starting point','The right scope.<br>A clear next step.','Start with what your business needs now. These indicative South African starting prices help begin the conversation; your proposal confirms the final scope.')}<section class="section" style="padding-top:10px"><div class="glass" style="padding:30px;margin-bottom:28px"><div class="split"><div>${label('Our core focus')}<h3>SEO & GEO, scoped to your business.</h3><p>We review your current website, content and goals before recommending an engagement. Request a tailored quote for search and AI visibility work.</p></div><div>${button('Discuss SEO & GEO','/contact?service=seo')}${checks(['Agreed deliverables and priorities','Clear reporting expectations','No ranking or AI citation guarantees'])}</div></div></div><div class="pricing-grid">${prices.map(p=>`<div class="price-card"><span class="price-label">STARTING FROM</span><h3>${p.name}</h3><div class="price">${p.price}</div><span class="price-label">${p.period} · ZAR</span><p>${p.text}</p>${checks(p.features)}${button('Discuss this package','/contact?service='+p.service,'secondary')}</div>`).join('')}</div><div class="notice">Provisional starting prices. Page counts, content volume, integrations, revision limits, timelines, taxes, setup fees and ongoing costs are confirmed in your proposal. Domain names, hosting, third-party subscriptions, paid media and major content production are excluded unless expressly included. New Zealand projects are quoted separately in NZD; no automatic currency conversion is used.</div></section></div>${cta()}`;}
 else if(path==='/contact'||path==='/website-review'){title=path==='/contact'?'Contact ARA':'Free Website Review';description=path==='/contact'?'Tell ARA about your business and your goals for SEO, GEO, websites, social media or automation.':'Request a free review of your business website and discuss opportunities to improve clarity, usability and visibility.';content=formPage(path==='/website-review');}
 else if(path==='/privacy'||path==='/terms'){title=path==='/privacy'?'Privacy Notice':'Terms of Service';description='Draft '+title.toLowerCase()+' for ARA Agency, pending final business and legal review.';content=legal(path==='/privacy');}
 else{status=404;title='Page Not Found';description='This page could not be found. Explore ARA services or return home.';content=`<div class="wrap error-page">${label('A little detour')}<h1>This page isn’t here.</h1><p>Let’s get you back to somewhere useful.</p><div class="actions">${button('Back to home','/')}${button('Explore our services','/services','secondary')}</div></div>`;}
 const url=site.origin+(path==='/'?'/':path);const schemas=[{'@type':'Organization','@id':site.origin+'/#organization',name:site.name,url:site.origin,areaServed:site.markets.map(name=>({'@type':'Country',name}))},{'@type':'WebSite','@id':site.origin+'/#website',name:site.name,url:site.origin},...schemaExtra];if(path!=='/'&&status===200)schemas.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:site.origin+'/'},{'@type':'ListItem',position:2,name:title,item:url}]});
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | ARA Agency</title><meta name="description" content="${esc(description)}"><meta name="robots" content="${status===404?'noindex,follow':'index,follow'}"><link rel="canonical" href="${esc(url)}"><meta name="theme-color" content="#101110"><meta property="og:site_name" content="ARA Agency"><meta property="og:type" content="${post?'article':'website'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${site.origin}/share.svg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><link rel="alternate" type="application/rss+xml" title="The ARA Blog" href="/feed.xml"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schemas}).replace(/</g,'\\u003c')}</script><script src="/client.js" defer></script></head><body>${navigation(path)}<main id="main">${content}</main>${footer()}</body></html>`;
 return {html,status,title,description};
}

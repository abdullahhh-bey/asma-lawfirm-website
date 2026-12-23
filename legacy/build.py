import re,base64,io,json,glob,os
from PIL import Image
S=glob.glob('/home/claude/w/stitch*')[0]
SITE_URL=''  # set to your live domain to add canonical/og:url
P={'home':('index','Home','home','Law Firm in Pakistan','Multidisciplinary Pakistani law firm in Faisalabad, Lahore, Karachi and Islamabad. Family, property, banking, cyber, civil and criminal matters.'),
'about':('about','About Us','about_us','About the Firm','About Asma Law Associates, advocates and legal consultants serving Pakistan and overseas clients.'),
'services':('services','Our Services','our_services','Legal Services','Explore 14 practice areas, from family and property law to banking, cyber crime and immigration.'),
'team':('team','Our Team','our_team','Our Advocates','Meet Advocate Asma Tanveer Randhawa and the legal team.'),
'clients':('clients','Clients','clients','Clients & Reviews','Why clients choose Asma Law Associates, and what they say.'),
'faq':('faq','FAQ’s','faq_s','Frequently Asked Questions','Answers on consultations, court coverage, overseas documentation and confidentiality.'),
'contact':('contact','Contact','contact','Contact & Consultation','Call, WhatsApp or send a consultation request to Asma Law Associates.')}
src={k:open(f'{S}/asma_law_associates_{v[2]}/code.html').read() for k,v in P.items()}
def webp(data,name,w):
    im=Image.open(data); im.thumbnail((w,w*2)); im.save(f'assets/{name}.webp',quality=82); return f'<img src="assets/{name}.webp" width="{im.width}" height="{im.height}"'
logo=webp(io.BytesIO(base64.b64decode(re.search(r'data:image/png;base64,([^"]+)',src['about']).group(1))),'logo',240)
hero=webp(f'{S}/asma_law_associates_home/images/image_1.png','chambers',1200)
por=webp(f'{S}/asma_law_associates_home/images/image_2.png','advocate',900)
WA='https://wa.me/923006622189?text=Hello%20Asma%20Law%20Associates'
def nav(cur):
    return ''.join(f'<a href="{v[0]}.html" data-nav="{k}"{" aria-current=page" if k==cur else ""}><span>{v[1]}</span></a>' for k,v in P.items())
def header(k):
    return f'''<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><a href="tel:+923006622189">+92 300 6622189</a><a class="hide-sm" href="mailto:asma@asmalawyersinpakistan.com">asma@asmalawyersinpakistan.com</a><button id="lang-toggle" type="button"><span id="lang-label">اردو</span></button></div>
<header class="site-head"><a class="brand" href="index.html">{logo} alt=""><span>Asma Law Associates<small>Advocates &amp; Legal Consultants</small></span></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
<nav id="menu" aria-label="Main">{nav(k)}<a class="cta" href="contact.html#contact-form">Book a Consultation</a></nav></header>'''
OFF=[('Faisalabad','Asma & Urwa Advocates, Chamber #1, District Courts'),('Karachi','Asma & M Iqbal Khan Advocates, 431 4th Floor, Odean Center, Regal Chowk, Sadar'),('Lahore','Asma & Waseem Sindhu Advocates, 9 1st Floor, Cheema Law Associates Building, The Mall'),('Islamabad','Asma & Ahmad Nawaz Bhatti Advocates, Office 8, F-8 Markaz')]
slug=lambda t:re.sub(r'[^a-z]+','-',t.lower()).strip('-')
SV=['Family Law','Property Law','Banking Law','Cyber Crimes','Immigration Law','Criminal Law']
footer=f'''<footer class="site-foot"><div class="cols">
<div><h2>Asma Law Associates</h2><p>A multidisciplinary Pakistani law firm committed to integrity, professionalism and dedication.</p><p><a href="tel:+923006622189">+92 300 6622189</a><br><a href="mailto:asma@asmalawyersinpakistan.com">asma@asmalawyersinpakistan.com</a><br><a href="{WA}">WhatsApp</a><br>7 days a week, 24 hours</p></div>
<div><h2>Explore</h2>{"".join(f'<a href="{v[0]}.html">{v[1]}</a>' for v in P.values())}</div>
<div><h2>Legal services</h2>{"".join(f'<a href="services.html#{slug(s)}">{s}</a>' for s in SV)}</div>
<div><h2>Offices</h2>{"".join(f"<p><strong>{c}</strong><br>{a.replace('&','&amp;')}</p>" for c,a in OFF)}</div></div>
<p class="legal">© Asma Law Associates. All rights reserved. <a href="privacy.html">Privacy Policy</a> <a href="terms.html">Terms and Conditions</a></p></footer>
<a class="wa-float" href="{WA}">WhatsApp</a><script src="js/site.js" defer></script>'''
ld=json.dumps({"@context":"https://schema.org","@type":"LegalService","name":"Asma Law Associates","telephone":"+923006622189","email":"asma@asmalawyersinpakistan.com","openingHours":"Mo-Su 00:00-23:59","areaServed":"Pakistan","address":[{"@type":"PostalAddress","streetAddress":a,"addressLocality":c,"addressCountry":"PK"} for c,a in OFF]},ensure_ascii=False)
fonts='<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'+''.join(l for l in re.findall(r'<link[^>]*fonts\.googleapis[^>]*>',src['home']) if 'Source+Code' not in l)
def page(file,title,desc,head,main,extra=''):
    url=f'<link rel="canonical" href="{SITE_URL}/{file}.html"><meta property="og:url" content="{SITE_URL}/{file}.html">' if SITE_URL else ''
    open(file+'.html','w').write(f'''<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title} | Asma Law Associates</title><meta name="description" content="{desc}"><meta property="og:type" content="website"><meta property="og:title" content="{title} | Asma Law Associates"><meta property="og:description" content="{desc}">{url}{fonts}<link rel="stylesheet" href="css/tw.css"><link rel="stylesheet" href="css/site.css">{extra}</head>
<body class="bg-light-background text-light-on-background font-body antialiased">{head}<main id="main">{main}</main>{footer}</body></html>''')
def main_of(s): return s[s.find('>',s.find('<main'))+1:s.rfind('</main>')]
faq=re.findall(r'<details.*?</details>',main_of(src['faq']),re.S)
for k,v in P.items():
    m=main_of(src[k])
    m=re.sub(r'<img[^>]*data:image[^>]*>',logo+' alt="Asma Law Associates logo">',m)
    m=re.sub(r'<img src="images/image_1.png"',(por if k=='team' else hero+' fetchpriority="high"'),m)
    m=re.sub(r'<img src="images/image_2.png"',por+' loading="lazy"',m)
    for a,b in [('home','index'),('about','about'),('services','services'),('team','team'),('clients','clients'),('faq','faq'),('contact','contact')]:
        m=re.sub(rf'href="\.\./{a}/\w+\.html',f'href="{b}.html',m)
    m=re.sub(r'href="(About|Services|Team|Clients|FAQ|Contact|Home)\.html',lambda x:'href="'+('index' if x[1]=='Home' else x[1].lower())+'.html',m)
    if k=='home':
        for a,b in [('#about','about.html'),('#all-services','services.html'),('#clients','clients.html'),('#faq','faq.html'),('#contact','contact.html#contact-form'),('#home','index.html')]:
            m=m.replace(f'href="{a}"',f'href="{b}"')
        for a,b in [('family-law','family-law'),('property-law','property-law'),('banking-law','banking-law'),('cyber-crimes','cyber-crimes'),('nadra','age-name-change-nadra'),('custody','custody-guardianship')]:
            m=m.replace(f'href="#service-{a}"',f'href="services.html#{b}"')
        # hero headline and buttons
        m=re.sub(r'(<h1[^>]*>).*?(</h1>)',r'\1Your Legal Rights. Our Commitment.\2',m,1,re.S)
        m=m.replace('<h1','<h1 id="hero-title"',1) if 'id="hero-title"' not in m else m
        hb=iter([('contact.html#contact-form','Book a Consultation','btn'),('services.html','Explore Our Services','btn ghost')])
        first=m[:m.find('</section>')]
        an=re.findall(r'<a\b.*?</a>',first,re.S)[:2]
        for old in an:
            h,t,c=next(hb); m=m.replace(old,f'<a class="{c}" href="{h}">{t}</a>',1)
        i=m.rfind('<section',0,m.find('<!-- Contact & Consultation'.replace('<!--','<!--')) +600)
        i=m.find('<!-- Contact & Consultation')
        m=m[:i]+'<section class="faq-preview"><h2>Common questions</h2>'+''.join(faq[:3]).replace('<details open','<details')+'<p><a class="btn ghost" href="faq.html">See all questions</a></p></section>'+m[i:]
    if k=='faq':
        for i,t in [(0,'Consultations'),(1,'Courts and overseas clients'),(3,'Confidentiality')]:
            m=m.replace(faq[i],f'<h2 class="faq-cat">{t}</h2>'+faq[i].replace('<h2','<h3').replace('</h2>','</h3>'),1)
        m+='<section class="band"><h2>Still have a question?</h2><a class="btn" href="contact.html#contact-form">Book a Consultation</a></section>'
    if '<form' in m:
        m=m.replace('<form id="contact-form"','<form id="contact-form" data-endpoint=""')
        m=re.sub(r'(<form[^>]*>)',r'\1<div class="hp" aria-hidden="true"><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="full"><label for="contact-subject">Subject</label><input id="contact-subject" name="subject" type="text" required maxlength="120"></div>',m,1)
        m=re.sub(r'Send Consultation Request',' Send via WhatsApp',m)
        m=m.replace('</form>','<button type="button" id="by-email" class="btn ghost full">Send by email instead</button></form>')
    page(v[0],v[3],v[4],header(k),m,f'<script type="application/ld+json">{ld}</script>' if k in('home','contact') else '')
note='<p><strong>Draft. Have the firm review this before publishing.</strong></p>'
page('privacy','Privacy Policy','How enquiry details are handled.',header(''),f'<article class="doc"><h1>Privacy Policy</h1>{note}<p>When you contact us we receive the details you choose to send: name, email, phone, country, subject and message. We use them to respond to your enquiry. The form opens WhatsApp or your email app, whose own privacy terms apply. This site also loads fonts from Google Fonts.</p><p>To ask about or delete your information, email asma@asmalawyersinpakistan.com.</p></article>')
page('terms','Terms and Conditions','Terms for using this website.',header(''),f'<article class="doc"><h1>Terms and Conditions</h1>{note}<p>Content on this website is general information and is not legal advice. Sending an enquiry does not create an advocate and client relationship. That begins only once the firm agrees to act for you.</p></article>')
cfg=re.search(r'<script id="tailwind-config">(.*?)</script>',src['about'],re.S).group(1)
cfg=cfg.replace("'#C6A56A'","'#4E8C73'").replace("'#755A27'","'#2F6B52'").replace("'#FFDB9C'","'#CDEBDD'").replace("'#412D00'","'#003426'")
open('src/tailwind.config.js','w').write(cfg+"\nmodule.exports={...globalThis.tailwind.config,content:['./*.html'],plugins:[require('@tailwindcss/forms'),require('@tailwindcss/container-queries')]};")
open('src/tw.css','w').write('@tailwind base;@tailwind components;@tailwind utilities;')
for s in re.findall(r'<style>(.*?)</style>',src['home'],re.S): open('src/base.css','w').write(s)

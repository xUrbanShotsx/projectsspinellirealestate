/* ------------------------------------------------------------------
   SITE + PROJECT CONTENT  — edit this file only.
   Nothing here is placeholder copy: leave a field empty and it is hidden.
   ------------------------------------------------------------------ */
window.SITE = {
  name: 'Spinelli Real Estate',
  tagline: 'Projects Division',
  email: 'projects@spinellire.com',
  phone: '02 4296 0047',
  offices: [{ name:'Spinelli Real Estate Projects', address:['Shellharbour City Centre','NSW 2529'], phone:'02 4296 0047', email:'projects@spinellire.com' }],
  heroImage: 'img/elevation-77.jpg'
};

/* One object per project you market. Fields:
   slug, name, suburb, status ('selling' | 'soon' | 'sold' | 'managed'),
   type ('duplex' | 'townhouse' | 'apartments' | 'mixed' | 'land'),
   image ('img/name.jpg' — optional), description: ['paragraph', 'paragraph'] */
window.PROJECTS = [
  { slug:'cascadia', name:'Cascadia', suburb:'Calderwood Valley', status:'selling', type:'land', image:'img/cascadia.jpg',
    description:['Shawood by Sekisui House at Cascadia, Calderwood Valley. Architecturally crafted homes and elevated land lots with escarpment-to-ocean views, surrounded by parks, reserves and tree-lined walks.'] },
  { slug:'elevation-77', name:'Elevation 77', suburb:'Shellharbour City Centre', status:'sold', type:'apartments', image:'img/elevation-77.jpg',
    description:['A landmark mixed-use tower in the heart of Shellharbour City Centre. Over 50 apartments sold off the plan, premium residences above an activated ground-floor retail precinct.','Eight storeys, 50 homes. Practical completion achieved December 2022, with secure basement parking, lift access and ground-floor retail tenancies.'] },
  { slug:'bluewater', name:'Bluewater', suburb:'Kiama', status:'sold', type:'apartments', image:'img/bluewater.jpg',
    description:['A boutique coastal apartment building capturing panoramic ocean and harbour views across Kiama\u2019s iconic blowhole headland. 23 residences designed for the discerning coastal buyer.','Full-width glazing and north-facing terraces open every residence to the sea. Sold out in March 2021, completed November 2022.'] },
  { slug:'greenacre', name:'Greenacre', suburb:'Wollongong', status:'managed', type:'duplex', image:'img/greenacre.jpg',
    description:['A considered duplex residence on a tree-lined street in Wollongong: space, light, and a neighbourhood that actually feels like one.','Close to the ocean, the arts precinct and the train to Sydney. Completed March 2023 and now under management.'] }
];

window.STATUSES = { selling: 'Now Selling', soon: 'Coming Soon', sold: 'Sold Out', managed: 'Under Management' };
window.TYPES = { duplex:'Duplexes', townhouse:'Townhouses', apartments:'Multi-level Apartments', mixed:'Mixed Use & Commercial', land:'Land Subdivision' };

/* Services (from the existing Project Marketing page) */
window.SERVICES = [
 {
  "title": "Feasibility & Pricing Advice",
  "body": "Before a single brick is laid, we give developers an honest read on what the market will bear. We analyse comparable sales, current buyer demand, and absorption rates to help you price your project confidently and structure an offering that sells.",
  "detail": [
   "Comparable sales analysis and current absorption data",
   "Product mix and price-per-sqm recommendations by type",
   "Staged release strategy to protect long-term price integrity"
  ]
 },
 {
  "title": "Project Naming & Branding",
  "body": "A project needs an identity buyers can connect with. We work with you on the name, visual brand, colour palette, and tone of voice — the foundation everything else sits on. Done right, it drives enquiry before the renders are finished.",
  "detail": [
   "Name, tagline, and project narrative development",
   "Logo, type hierarchy, colour palette, and tone of voice",
   "Full brand standards applied across every touchpoint"
  ]
 },
 {
  "title": "Renders & Marketing Collateral",
  "body": "We brief and manage your render team, ensuring the imagery captures what buyers actually want to see — natural light, proportions, finishes, and lifestyle. We then build a full suite of collateral: brochures, digital assets, signage, and display materials.",
  "detail": [
   "End-to-end briefing and management of your render studio",
   "Lifestyle-led imagery focused on light, proportion, and finish",
   "Full suite: brochures, digital assets, signage, display materials"
  ]
 },
 {
  "title": "Project Website & Landing Page",
  "body": "Every project gets its own dedicated digital presence — built to convert. Clean design, compelling copy, floor plan downloads, and a seamless enquiry flow. We handle the build and keep it live through the entire campaign.",
  "detail": [
   "Purpose-built site with floor plan downloads and enquiry flow",
   "Conversion-focused design and copywriting throughout",
   "Maintained and updated live for the duration of the campaign"
  ]
 },
 {
  "title": "Off-the-Plan Sales Campaign",
  "body": "We run end-to-end sales campaigns across digital, social, database, and signage. Our active Illawarra buyer database means genuine enquiry from day one — not just impressions. We manage all inbound leads, conduct inspections, and present contracts.",
  "detail": [
   "Multi-channel campaign: digital, social, database, and signage",
   "Access to Spinelli's active Illawarra buyer database from day one",
   "Full lead management, inspections, and contract presentation"
  ]
 },
 {
  "title": "Buyer Qualification",
  "body": "Volume of enquiry means nothing if buyers can't settle. We pre-qualify every buyer against finance position, intent, and timeline before a contract is issued. This keeps your solicitor's time focused on deals that will actually proceed.",
  "detail": [
   "Finance position, intent, and timeline checked before every contract",
   "Reduces fall-through risk and keeps solicitor time on live deals",
   "Regular status updates on every buyer in the pipeline"
  ]
 },
 {
  "title": "Settlements Management",
  "body": "We stay engaged from exchange all the way through to keys in hand. Buyer communication, finance check-ins, pre-settlement inspections, and defect co-ordination — we manage the relationship so your builder can focus on delivery.",
  "detail": [
   "Buyer communication and finance check-ins throughout",
   "Pre-settlement inspections and defect co-ordination",
   "We manage the buyer relationship so your builder stays focused"
  ]
 },
 {
  "title": "Reporting & Developer Updates",
  "body": "Transparent, regular reporting throughout the campaign — enquiry volumes, lead quality, contract status, and market feedback. You always know exactly where the project stands.",
  "detail": [
   "Weekly enquiry volumes, lead quality, and contract status",
   "Real-time market feedback from active buyers",
   "Full transparency on where every deal stands at all times"
  ]
 }
];

/* Short summaries + phase for the homepage overview */
(function(){
  var short=['An honest read on what the market will bear, from comparable sales to staged release.',
   'An identity buyers connect with: name, visual brand and tone of voice.',
   'Briefing your render team, then building brochures, signage and display materials.',
   'A dedicated project site, built to convert and kept live through the campaign.',
   'Digital, social, database and signage, with every lead managed through to contract.',
   'Finance, intent and timeline checked before any contract is issued.',
   'Buyer communication, finance check-ins and inspections through to keys in hand.',
   'Regular reporting on enquiry volume, lead quality and contract status.'];
  var phase=['Plan','Launch','Launch','Launch','Sell','Sell','Settle','Settle'];
  SERVICES.forEach(function(s,i){s.short=short[i];s.phase=phase[i]});
})();

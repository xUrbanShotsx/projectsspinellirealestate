/* ------------------------------------------------------------------
   SITE + PROJECT CONTENT  — edit this file only.
   Nothing here is placeholder copy: leave a field empty and it is hidden.
   ------------------------------------------------------------------ */
window.SITE = {
  name: 'Spinelli Real Estate',
  tagline: 'Projects Division',
  email: '',          // e.g. projects@yourdomain.com.au
  phone: '',
  offices: [],        // [{ name:'', address:['line 1','line 2'], phone:'', email:'' }]
  heroImage: ''       // path to a photo, e.g. 'img/hero.jpg'. Empty = illustration
};

/* One object per project you market. Fields:
   slug, name, suburb, status ('selling' | 'soon' | 'sold'),
   type ('duplex' | 'townhouse' | 'apartments' | 'mixed' | 'land'),
   image ('img/name.jpg' — optional), description: ['paragraph', 'paragraph'] */
window.PROJECTS = [];

window.STATUSES = { selling: 'Now Selling', soon: 'Coming Soon', sold: 'Sold' };
window.TYPES = { duplex:'Duplexes', townhouse:'Townhouses', apartments:'Multi-level Apartments', mixed:'Mixed Use & Commercial', land:'Land Subdivision' };

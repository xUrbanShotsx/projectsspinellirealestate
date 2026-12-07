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
  { slug:'elevation-77', name:'Elevation 77', suburb:'Shellharbour City Centre', status:'sold', type:'apartments', image:'img/elevation-77.jpg',
    description:['A landmark mixed-use tower in the heart of Shellharbour City Centre. Over 50 apartments sold off the plan, premium residences above an activated ground-floor retail precinct.','Eight storeys, 50 homes. Practical completion achieved December 2022, with secure basement parking, lift access and ground-floor retail tenancies.'] },
  { slug:'bluewater', name:'Bluewater', suburb:'Kiama', status:'sold', type:'apartments', image:'img/bluewater.jpg',
    description:['A boutique coastal apartment building capturing panoramic ocean and harbour views across Kiama\u2019s iconic blowhole headland. 23 residences designed for the discerning coastal buyer.','Full-width glazing and north-facing terraces open every residence to the sea. Sold out in March 2021, completed November 2022.'] },
  { slug:'greenacre', name:'Greenacre', suburb:'Wollongong', status:'managed', type:'duplex', image:'img/greenacre.jpg',
    description:['A considered duplex residence on a tree-lined street in Wollongong: space, light, and a neighbourhood that actually feels like one.','Close to the ocean, the arts precinct and the train to Sydney. Completed March 2023 and now under management.'] }
];

window.STATUSES = { selling: 'Now Selling', soon: 'Coming Soon', sold: 'Sold Out', managed: 'Under Management' };
window.TYPES = { duplex:'Duplexes', townhouse:'Townhouses', apartments:'Multi-level Apartments', mixed:'Mixed Use & Commercial', land:'Land Subdivision' };

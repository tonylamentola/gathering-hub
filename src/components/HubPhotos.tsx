export const ownerPhotos = [
  {
    "n": 1,
    "title": "Weekly lunch flyer",
    "src": "/images/owner-food/1.webp",
    "width": 1280,
    "height": 591
  },
  {
    "n": 2,
    "title": "Croissant sandwiches",
    "src": "/images/owner-food/2.webp",
    "width": 960,
    "height": 720
  },
  {
    "n": 3,
    "title": "Chicken noodle soup",
    "src": "/images/owner-food/3.webp",
    "width": 960,
    "height": 1070
  },
  {
    "n": 4,
    "title": "Cupcakes and cookies",
    "src": "/images/owner-food/4.webp",
    "width": 1280,
    "height": 500
  },
  {
    "n": 5,
    "title": "Scrambled eggs",
    "src": "/images/owner-food/5.webp",
    "width": 870,
    "height": 1110
  },
  {
    "n": 6,
    "title": "French toast bake",
    "src": "/images/owner-food/6.webp",
    "width": 920,
    "height": 1190
  },
  {
    "n": 7,
    "title": "Breakfast potatoes",
    "src": "/images/owner-food/7.webp",
    "width": 890,
    "height": 1200
  },
  {
    "n": 8,
    "title": "Bacon",
    "src": "/images/owner-food/8.webp",
    "width": 900,
    "height": 1190
  },
  {
    "n": 9,
    "title": "Sausage Mostaccoli",
    "src": "/images/owner-food/9.webp",
    "width": 920,
    "height": 1200
  },
  {
    "n": 10,
    "title": "Chicken Carbonara",
    "src": "/images/owner-food/10.webp",
    "width": 910,
    "height": 1230
  },
  {
    "n": 11,
    "title": "Garlic bread",
    "src": "/images/owner-food/11.webp",
    "width": 820,
    "height": 1220
  },
  {
    "n": 12,
    "title": "Salad",
    "src": "/images/owner-food/12.webp",
    "width": 960,
    "height": 1100
  },
  {
    "n": 13,
    "title": "Potato salad",
    "src": "/images/owner-food/13.webp",
    "width": 920,
    "height": 1220
  },
  {
    "n": 14,
    "title": "Pasta salad",
    "src": "/images/owner-food/14.webp",
    "width": 920,
    "height": 1220
  },
  {
    "n": 15,
    "title": "Fresh fruit platter",
    "src": "/images/owner-food/15.webp",
    "width": 960,
    "height": 1240
  },
  {
    "n": 16,
    "title": "Make your own bouquet",
    "src": "/images/owner-food/16.webp",
    "width": 930,
    "height": 1040
  },
  {
    "n": 17,
    "title": "Sandwich tray",
    "src": "/images/owner-food/17.webp",
    "width": 1280,
    "height": 850
  },
  {
    "n": 18,
    "title": "Halloween celebration backdrop",
    "src": "/images/owner-food/18.webp",
    "width": 1280,
    "height": 1140
  },
  {
    "n": 19,
    "title": "Snack board and table setting",
    "src": "/images/owner-food/19.webp",
    "width": 1100,
    "height": 620
  },
  {
    "n": 20,
    "title": "Dinner rolls",
    "src": "/images/owner-food/20.webp",
    "width": 960,
    "height": 1280
  },
  {
    "n": 21,
    "title": "Broccoli soup",
    "src": "/images/owner-food/21.webp",
    "width": 960,
    "height": 1040
  },
  {
    "n": 22,
    "title": "Dessert display",
    "src": "/images/owner-food/22.webp",
    "width": 1280,
    "height": 580
  },
  {
    "n": 23,
    "title": "Vegetables and dip",
    "src": "/images/owner-food/23.webp",
    "width": 940,
    "height": 940
  },
  {
    "n": 24,
    "title": "Mixed vegetables",
    "src": "/images/owner-food/24.webp",
    "width": 920,
    "height": 1180
  },
  {
    "n": 25,
    "title": "Mac and cheese",
    "src": "/images/owner-food/25.webp",
    "width": 920,
    "height": 1150
  },
  {
    "n": 26,
    "title": "Chicken with cheese sauce",
    "src": "/images/owner-food/26.webp",
    "width": 920,
    "height": 1150
  },
  {
    "n": 27,
    "title": "Sliced ham",
    "src": "/images/owner-food/27.webp",
    "width": 920,
    "height": 1170
  },
  {
    "n": 28,
    "title": "Lattice-topped savory pie",
    "src": "/images/owner-food/28.webp",
    "width": 930,
    "height": 1240
  }
];
ownerPhotos.push({ n:29, title:"Raspberry cheesecake", src:"/uploads/1775364755624-17c88k7fp79.jpeg", width:1230, height:1230 });
ownerPhotos.push(
 {n:30,title:"Lasagna",src:"/images/owner-food/30.webp",width:1047,height:1280},
 {n:31,title:"Cheesecake bites",src:"/images/owner-food/31.webp",width:1170,height:1118},
 {n:32,title:"Birthday party décor",src:"/images/owner-food/32.webp",width:1120,height:915},
 {n:33,title:"Caesar salad",src:"/images/owner-food/33.webp",width:960,height:1280}
);
export function FoodPhotos({ ids }: { ids: number[] }) {
  return <div className="dish-photo-row">{ids.map(id => { const photo=ownerPhotos.find(p=>p.n===id)!; return <figure key={id}><a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={"View full photo: " + photo.title}><img src={photo.src} alt={photo.title} width={photo.width} height={photo.height} loading="lazy" /></a><figcaption>{photo.title}</figcaption></figure>; })}</div>;
}
export function WeeklyLunch() {
 return <section className="weekly-lunch" id="weekly-lunch" aria-labelledby="weekly-lunch-title"><div className="weekly-lunch-inner"><div className="weekly-lunch-photo"><img src="/images/lunch/lunch-landscape.webp" alt="Lunch illustration featuring salad, soup, a loaded baked potato, cheesecake, a cookie and a brownie" width="1672" height="941" loading="lazy" /></div><div className="weekly-lunch-copy"><p className="lunch-eyebrow">YOUR WEEKLY LUNCH PLANS</p><h2 id="weekly-lunch-title">Join Us for Lunch</h2><p className="lunch-hours">Every Monday &amp; Thursday · 11 AM–2 PM</p><p className="lunch-service">Dine in or take out</p><div className="lunch-days"><div><h3>Monday</h3><p>Build your own salad &amp; soup</p><span>Cheesecake by the slice</span></div><div><h3>Thursday</h3><p>Build your own Hub Spud</p><span>Cookie / brownie</span></div></div><div className="lunch-links"><a href="tel:9894002175"><span>Call with questions</span></a><a href="https://maps.google.com/?q=121+S+Pine+River+St,+Ithaca,+MI+48847" target="_blank" rel="noopener noreferrer"><span>Get directions</span><svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 12 12 4M4 4h8v8" /></svg></a></div><p className="lunch-address">121 S Pine River Street · Ithaca, MI</p></div></div></section>;
}
export function OwnerPhotoGallery() {
 return <section className="owner-gallery" id="food-gallery"><div className="owner-gallery-heading"><p className="lunch-eyebrow">FROM OUR KITCHEN</p><h2>Food Worth Gathering For</h2><p>Explore food and dessert photos from The Gathering Hub. Tap a photo for a closer look.</p><a href="/menu">Browse the catering menu →</a></div>{[{title:"Breakfast",ids:[6,5,8,7]},{title:"Lunch, dinner & sides",ids:[17,2,3,9,10,30,33,12,14,13,21,25,26,27,28,24,11,20]},{title:"Appetizers & desserts",ids:[15,23,31,4,22]}].map(group=><details className="food-gallery-group" key={group.title} open={group.title==="Breakfast"}><summary>{group.title}<span>{group.ids.length} photos</span></summary><FoodPhotos ids={group.ids}/></details>)}</section>;
}

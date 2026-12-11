// Add real events here. Example (remove the leading //):
// { title: "2026 Annual Conference", date: "December 2026", photos: ["event-01.jpg", "event-02.jpg"] },
const events = [
];
const list=document.querySelector('#event-list'), dialog=document.querySelector('#lightbox');
if(events.length)document.querySelector('#events-empty').hidden=true;
for(const event of events){const section=document.createElement('section');section.className='event';const h=document.createElement('h2');h.textContent=event.title;section.append(h);const p=document.createElement('p');p.textContent=event.date||'';section.append(p);const grid=document.createElement('div');grid.className='grid eventgrid';for(const file of event.photos){const b=document.createElement('button');b.setAttribute('aria-label','Open '+event.title+' photo');const img=new Image();img.src='../images/events/'+file;img.alt=event.title;img.loading='lazy';img.addEventListener('error',()=>b.hidden=true);b.append(img);b.addEventListener('click',()=>{dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;dialog.querySelector('p').textContent=event.title;dialog.showModal();});grid.append(b);}section.append(grid);list.append(section);}
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
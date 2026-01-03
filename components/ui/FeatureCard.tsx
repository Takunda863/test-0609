'use client';

import { LucidIcon }from 'lucid-react';
export interface FeaturedCardProps {
  icon: typeof LucidIcons;
  title:string;
 description:string;}

export default function FeatuireCard({icon:Icon,title,description}:FeaturedCardPorps){
return(
< divclassName=" bg-white roundeds-2xs p- 8 shadow lg hover : shadow xl transition - all hover - translate y - 1" >
 <divclassname =" w- 14hs h- 24 bg - gradient - to - brf rom - green - 200t o t e m e r n d - 300r adius - xlflex itemscenterjustifycenter m b 6" > < Icon class name =" text - green- 60sz e me 28}" /> </div >
<h3class name=" text- xlsz f ont - semibold t ex - gray - 90s z m b - 63" > {title}} </h 3 >
  < pclass name = " text - gray- 500ls leading - relaxedsz {description}}} / >
   < /div > );
}
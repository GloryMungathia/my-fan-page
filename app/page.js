 

import {items} from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home(){
  return(
     <main>
      <Hero title="My Best Football Club Squad"
      tagline="London is Red and its only for the gunners.The only football club that keeps pushing till the end.ARSENAL"
      />
      <CardGrid items={items}/>
     </main>

    
  );
}



import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import { StarRating } from './StarRating.jsx'
import { TextExpander } from './TextExpander.jsx';
import { Movies } from './Movies.jsx';
import leo from './assets/leo1.jpg'
import puspha from './assets/puspha.jpg'
import { TabExercise } from './TabExercise.jsx';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    {/* <div style={{display:'flex',flexDirection:'column',gap:'20px'}}>
    <StarRating maxRating={5} color='orange' size={22} messages={['very Bad','Bad','Okay','Good','Amazing']} />
    </div> */}
    {/* <TextExpander
      words={10}
      seemore="See more"
      seeless="See less"
      source={leo}
      height={300}
      width={500}
    >
      Leo (also marketed as Leo: Bloody Sweet) is a 2023 Indian Tamil-language
      action thriller film[8] directed by Lokesh Kanagaraj. Produced by Seven
      Screen Studio, it is the third instalment in the Lokesh Cinematic
      Universe. Partially inspired by the David Cronenberg film A History of
      Violence, Leo stars Vijay in the titular role, alongside Sanjay Dutt,
      Arjun, Trisha, Gautham Vasudev Menon, Mysskin, Madonna Sebastian, George
      Maryan, Mansoor Ali Khan, Priya Anand and Mathew Thomas. In the film,
      Parthiban, an outwardly humble man, draws the attention of gangsters
      Antony and Harold Das who insist he is Antony's long-lost son, Leo Das.
    </TextExpander>
    <TextExpander words={20} seemore='See More' seeless='See less' source={puspha} height={500} width={500}>
      Pushpa 2: The Rule is a 2024 Indian Telugu-language action drama film[4]
      written and directed by Sukumar and produced by Mythri Movie Makers in
      association with Sukumar Writings. A sequel to Pushpa: The Rise (2021), it
      is the second installment in the Pushpa film series. The film stars Allu
      Arjun in the titular role, alongside Rashmika Mandanna, Fahadh Faasil,
      Jagapathi Babu, Sunil and Rao Ramesh. It follows Pushpa Raj, a
      labourer-turned-red sandalwood smuggler, as he faces growing threats from
      his enemies, including SP Bhanwar Singh Shekhawat.
    </TextExpander>
    <Movies/> */}
    <TabExercise/>
  </StrictMode>,
);

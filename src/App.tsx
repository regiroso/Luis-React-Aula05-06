import './styles/theme.css'
import './styles/global.css'
import {Heading} from './component/Heading.tsx'
export function App() {
  console.log('Oi');
  
  return(
    <>     
      <h1>Hello 👌</h1>
      <Heading>Olá Mundo🌍</Heading>
      <Heading><h1>Olá Mundo</h1></Heading>
      <Heading><p>Criança</p></Heading>
    </>
  )
}



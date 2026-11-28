import Botao from "./components/Botao";
import Cabecalho from "./components/Cabecalho"
import Secao from "./components/Secao";
import Card from "./components/Card";
import Header from "./components/Header";

export default function App() { 
  return (
    <div className="app"> 
      <Header />

      <Cabecalho 
        titulo="Aula React — Componentes e Hooks" 
        subtitulo="Grupo Anchieta · Arquitetura orientada a componentes" 
      /> 

      <Secao 

        titulo="1. Componente com props"
        descricao="O mesmo Botao reutilizado com estilos diferentes."

      >
      <Card titulo="Camiseta" preco={59.9} />
      
        <Botao aoClicar={() => alert('Olá do React!')}>Primário</Botao>
        <Botao variante="amarelo" aoClicar={() => alert('Anchieta')}>Amarelo</Botao>
        <Botao variante="contorno" aoClicar={() => alert('Contorno')}>Contorno</Botao>

      </Secao>
    </div> 
  )
}
export default function Card({ titulo, preco }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>
      <p>R$ {preco}</p>
    </div>
  );
}
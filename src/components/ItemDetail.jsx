export default function ItemDetail({ item }) {
  if (!item) return null;
  return (
    <section>
      <h2>Details</h2>
      <p>Price: {item.price}</p>
    </section>
  );
}
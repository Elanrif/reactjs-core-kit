const products = [
  {
    title: "Chou",
    name: "Brassica oleracea",
    description: "Un légume vert feuillu",
    isFruit: false,
    id: 1,
  },
  {
    title: "Ail",
    name: "Allium sativum",
    description: "Une plante utilisée comme condiment",
    isFruit: false,
    id: 2,
  },
  {
    title: "Pomme",
    name: "Malus domestica",
    description: "Un fruit sucré et croquant",
    isFruit: true,
    id: 3,
  },
];

export default function ShoppingList() {
  const listItems = products.map((product) => (
    <li
      key={product.id}
      className={`p-4 rounded-md shadow-md mb-4 ${
        product.isFruit
          ? "bg-pink-100 text-magenta"
          : "bg-green-100 text-darkgreen"
      }`}
    >
      <h3 className="text-lg font-bold">{product.title}</h3>
      <p className="text-sm italic">{product.name}</p>
      <p className="text-sm text-gray-600">{product.description}</p>
    </li>
  ));

  return (
    <div className="p-4 bg-gray-50 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">Shopping List</h2>
      <ul className="space-y-4">{listItems}</ul>
    </div>
  );
}

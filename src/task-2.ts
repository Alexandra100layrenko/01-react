//Задача 2. Інтерфейси 

interface Products {
    id: number;
    title: string;
    description: string;
}

const product: Products = {
  id: 1,
  title: "Tablet",
  description: "Compact and fast",
};

console.log(`Product: ${JSON.stringify(product)}`);

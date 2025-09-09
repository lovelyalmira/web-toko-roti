export interface PortofolioItem {
  id: number;
  name: string;
  image: string;
  description: string;
  category: string;
}

export const arrayPorto: PortofolioItem[] = [
   { id: 2, 
    name: "Fruity Bread and Cakes",
    image: "cake.jpg", 
    description: "Cake with topping fruit sweet .", category: "Cake" },

  { id: 3, 
    name: "Sweet Symphony Bakery", 
    image: "Bakery.jpg", 
    description: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classica", 
    category: "Bakery" },

  { id: 4, 
    name: "Gluten-Free Goodies", 
    image: "pudding.jpg", 
    description: "Contrary to popular belief, Lorem Ipsum is not simply", 
    category: "Pudding art" },

  { id: 5, 
    name: "cake like cloud", 
    image: "cake2.jpg", 
    description: "It has roots in a piece of classica", 
    category: "cake" },
  { id: 6, 
    name: "glue jelly", 
    image: "jelly2.jpg", 
    description: "Lorem Ipsum is not simply random text. It has roots in a piece of classica", category: "Pudding art" },
  { id: 7, 
    name: "Gluten-Free Goodies", 
    image: "cake3.jpg", 
    description: "Contrary to popular belief, Lorem Ipsum is not simply", 
    category: "Cake" },
  { id: 8, 
    name: "Gluten-Free Goodies", 
    image: "Bakery2.jpg", 
    description: "Contrary to popular belief, Lorem Ipsum is not simply", 
    category: "Bakery" },
];



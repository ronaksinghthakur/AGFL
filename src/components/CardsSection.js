import Card from "./Cards";
import wheat from '../assets/wheat.jpg';
import rice from '../assets/rice.webp';
import potato from '../assets/potato.jpg';
import tomato from '../assets/tomato.webp';
export default function CardsSection() {
  const cards = [
    { title: "WHEAT", img: wheat, description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi dolore voluptatem laborum quasi." },
    { title: "RICE", img: rice, description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi dolore voluptatem laborum quasi." },
    { title: "TOMATO", img: potato, description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi dolore voluaptatem laborum quasi." },
    { title: "POTATO", img: tomato, description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi dolore voluptatem laborum quasi." },
  ];

  return (
    <div className="my-10">
      <h1 className="text-4xl font-bold text-center m-5">CARDS</h1>
      <div className="flex justify-center">
        {cards.map((card, idx) => (
          <Card key={idx} {...card} />
        ))}
      </div>
    </div>
  );
}

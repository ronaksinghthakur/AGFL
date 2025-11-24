export default function Card({ title, img, description }) {
  return (
    <div className="w-80 p-6 mx-4 my-2 rounded-lg bg-white shadow-md hover:shadow-xl transition" data-aos="fade-up">
      <img src={img} alt={title} className="w-full h-48 object-cover rounded-md" />
      <h2 className="text-2xl font-bold text-green-700 mt-4">{title}</h2>
      <p className="text-red-700 font-bold mt-2">{description}</p>
    </div>
  );
}

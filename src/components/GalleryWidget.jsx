import { useState } from "react";
import { Plus, ArrowLeft, ArrowRight } from "lucide-react";

export default function GalleryWidget() {
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  ]);

  const addImage = () => {
    const url = prompt("Enter image URL:");
    if (url) setImages([...images, url]);
  };

  const scroll = (direction) => {
    const container = document.getElementById("gallery-scroll");
    if (direction === "left")
      container.scrollBy({ left: -150, behavior: "smooth" });
    else container.scrollBy({ left: 150, behavior: "smooth" });
  };

  return (
    <div className="bg-card rounded-2xl p-6 shadow-soft w-[500px] mt-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button className="bg-[#111] px-4 py-2 rounded-full font-medium">
          Gallery
        </button>

        <div className="flex gap-2 items-center">
          <button
            onClick={addImage}
            className="flex items-center bg-accent px-3 py-1 rounded-full text-sm"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Image
          </button>
          <button
            onClick={() => scroll("left")}
            className="p-2 bg-accent rounded-full"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 bg-accent rounded-full"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Image gallery */}
      <div
        id="gallery-scroll"
        className="flex gap-4 overflow-x-auto scrollbar-hide"
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden group cursor-pointer"
          >
            <img
              src={img}
              alt="gallery item"
              className="w-full h-full object-cover transform transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-25 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white font-semibold">
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


// import { useState } from "react";
// import { Plus, ArrowLeft, ArrowRight } from "lucide-react";

// export default function GalleryWidget() {
//   const [images, setImages] = useState([
//     "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
//     "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
//     "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
//   ]);

//   const addImage = () => {
//     const url = prompt("Enter image URL:");
//     if (url) setImages([...images, url]);
//   };

//   return (
//     <div className="bg-card rounded-2xl p-6 shadow-soft w-[500px] mt-6">
//       <div className="flex justify-between items-center mb-4">
//         <button className="bg-[#111] px-4 py-2 rounded-full font-medium">
//           Gallery
//         </button>

//         <div className="flex gap-2 items-center">
//           <button
//             onClick={addImage}
//             className="flex items-center bg-accent px-3 py-1 rounded-full text-sm"
//           >
//             <Plus className="w-4 h-4 mr-1" /> Add Image
//           </button>
//           <button className="p-2 bg-accent rounded-full">
//             <ArrowLeft className="w-4 h-4" />
//           </button>
//           <button className="p-2 bg-accent rounded-full">
//             <ArrowRight className="w-4 h-4" />
//           </button>
//         </div>
//       </div>

//       <div className="flex gap-4 overflow-x-auto scrollbar-hide">
//         {images.map((img, i) => (
//           <img
//             key={i}
//             src={img}
//             alt="gallery item"
//             className="w-32 h-32 rounded-xl object-cover flex-shrink-0"
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

import { recipes } from "/src/pages/utils/data.js";
import ImageWithFallback from "./ImageWithFallback";

export const GalleryCard = ({id,prevImage,image,name,onClick,featured = false}) => {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Image */}
      <div className="relative aspect-square">
        <ImageWithFallback
          id={id}
          src={image}
          alt={name}
          
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 overflow-hidden"
        /><p className="flex flex-1 justify-center items-center font-['Poppins'] font-medium mb-2 line-clamp-1"
          style={{
            color: "var(--text-primary)",
            fontSize: featured ? "1.125rem" : "1rem",
          }}>{name}</p>

        
      </div>
    </div>
  );
};

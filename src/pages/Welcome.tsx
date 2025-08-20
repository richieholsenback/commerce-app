import { useEffect, useState } from "react";
import romanMelnychukImg from "../assets/photos/roman-melnychuk-KIVqJrp1y1M-unsplash.jpg";
import getData from "../providers/clothingProvider";
import type { ClothingObj } from "../utilities/clothingUtilities";
import ProductCard from "../components/productCard";

const WelcomePage = () => {
  const [clothing, setClothing] = useState<ClothingObj[]>([]);
  const [clothingLoading, setClothingLoading] = useState(false);

  async function fetchClothingData() {
    try {
      const data = await getData();
      console.log(data);
      setClothing(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setClothingLoading(false);
    }
  }

  useEffect(() => {
    fetchClothingData();
  }, []);

  return (
    <>
      <div className="flex flex-col">
        <div className="mx-auto flex max-w-sm items-center gap-x-4 my-8">
          <h1>Shopsite</h1>
        </div>

        <div className="w-full h-[800px] overflow-hidden">
          <img
            src={romanMelnychukImg}
            className="w-full h-full object-cover"
            alt="Banner"
          />
        </div>
      </div>
      <div>
        {clothing.map((cloth) => (
          <ProductCard cloth={cloth} />
        ))}
      </div>
    </>
  );
};

export default WelcomePage;

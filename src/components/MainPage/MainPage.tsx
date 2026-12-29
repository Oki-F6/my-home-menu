import { Recipe, foodTypes } from "@/types";
import { recipes as allRecipes } from "@/data/recipes.json";
import { FoodSection } from "./FoodSection";
import { Nav } from "./Nav";
import Image from "next/image";

const recipes = allRecipes as Recipe[];

export const MainPage = () => {
  return (
    <div>
      <Nav />

      <div>
        {foodTypes.map((type) => {
          const filteredRecipes = recipes.filter((r) => r.type === type);

          return (
            <FoodSection key={type} title={type} foods={filteredRecipes} />
          );
        })}
      </div>

      <div className="bottom-cat">
        <Image
          src="/images/Cats.png"
          alt="Cats"
          width={396}
          height={574}
          sizes="(max-width: 490px) 100vw, 396px"
        />
      </div>
    </div>
  );
};

import React, { useState } from 'react';

const ingredientsList = [
    'Cotton','Linen', 'Bamboo','Hemp', 'Wool', "Lyocell", 'Tallow', "Stainless Steel", 'Olive', //'Silk'
    'Coconut', 'Jojoba', 'Avocado Oil', 'Shea Butter', 'Olive','Ghee','Goat Milk',"Cacao","Palo Santo",
    'Vitamin E', 'Beeswax', 'Manuka', 'Honey', 'Castor','Almond','Cinnamon','COQ10','Seabuckthorn',
    'Hydroxyapatite','MCT','Magnesium','Arrowroot', 'Kaolin','Shikaki', "Hyaluronic Acid","Shilajit",
    "Lavender", "Zinc Oxide", "Rosemary", "Tea Tree","Camellia Oil",'Methylene Blue','Antler Powder','Charcoal',
    "Konjac Root", "Aloe", "Spearmint", "Peppermint", "Pomegranate Seed Oil", "Geranium","Argan","Grape Alcohol",
    "Cocoa", "Menthol", "Bentonite","Bergamot","Chamomile",'Cucumber Oil','Zinc Citrate',"Watermelon", "Cucumber", "Marshmallow",
    "Baking Soda",'Sodium Bicarbonate',"Lemongrass","Lemon Oil","Corn Starch","Tocepherol","Egg Shell",
    "Anise","Grape Juice","Grapefruit","Eucalyptus","Sandalwood","Rose",'Ylang Ylang',"Hydrosol",
    "Colloidal Silver","Coffee","Ginger","Turmeric", "Hibiscus","Bison Tallow","Emu Oil","Tamanu Oil",
    "Seaweed","Oregano","Thyme","French Green Clay",'Palmarosa','Rosalina','Neroli','Witch Hazel',"Carrot Seed",
    "Baobab", "Mango Butter","Apricot Kernel Oil", "Calendula", "Rosehip","Frankincense",'Bone Marrow','Propolis','Pollen',
    "Organic", "Fair Trade", "Non-GMO", 'Polyester-Free', 'Plastic-Free', 'Cold Pressed', 'Sea Salt','Neem Oil','Cypress',
    'BPA-free', 'Certified Organic','USDA Organic',"Calendula", 'Red Raspberry','Dandelion Root', 'Licorice Root',
    'Prickly Pear','Fluoride-Free', "Extra Virgin", "Recyclable","Biodegradable","Blue Tansy", "Extra Virgin",'Royal Jelly',"Black Seed Oil","Vitamin C"
  ];


interface ProductCardProps {
  product: any;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const calculateECOScore = () => {
    const ingredients = product?.ingredients?.toLowerCase() || '';
    const descriptionWords = product?.description?.toLowerCase() || '';
    const combinedData = ingredients + descriptionWords
    let score = 0;
    let contributingIngredients: string[] = [];

    ingredientsList.forEach(ingredient => {
      if (combinedData.includes(ingredient.toLowerCase()) && !contributingIngredients.includes(ingredient)) {
        score++;
        contributingIngredients.push(ingredient);
      }
    });

    return { score, contributingIngredients };
  };

  const { score, contributingIngredients } = calculateECOScore();
  console.log("Product data:", product);

  return (
    <div className="score">
      <div className="tooltip-container"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {score}
        {showTooltip && (
          <div className="custom-tooltip">
            {contributingIngredients.join(', ')}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;


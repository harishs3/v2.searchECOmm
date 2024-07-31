
import React, { useEffect, useState } from 'react';
import { FaComment, FaExclamationTriangle , FaFlag ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaPersonBooth, FaArrowDown, FaArrowRight } from 'react-icons/fa';


interface FiltersType {
  priceFilter: { min: number; max: number; };
  reviewRatioFilter: { min: number; max: number; };
  reviewScoreFilter: { min: number; max: number; };
  reviewNumberFilter: { min: number; max: number; };
}

const ingredients =   [
  'Cotton','Linen', 'Bamboo','Hemp', 'Silk', 'Wool', "Lyocell", "Rubber", "Silicone", "Silicon", 'Tallow', "Stainless Steel", "Wood", 'Olive', 
   'Coconut', 'Jojoba', 'Avocado Oil', 'Shea Butter', 'Water',
   'Vitamin E', 'Beeswax', 'Manuka', 'Honey', 'Castor','Almond', "Hemp Seed",
   'Hydroxyapatite','MCT','Magnesium','Arrowroot', 'Kaolin','Shikakai',"Citric Acid", "Palo Santo", "Vetiver", "Cayenne ",
   "Lavender Oil", "Sea Salt", "Zinc Oxide", "Rosemary", "Tea Tree","Camellia Oil","Glycerin",
   "Konjac Root", "Aloe", 'Lavender',"Spearmint", "Peppermint", "Pomegranate Seed Oil", "Geranium","Argan",
   "Grapeseed Oil", "Cocoa Butter", "Menthol", "Bentonite","Palm Oil","Bergamot","Chamomile", "Palmarosa ",
   "Baking Soda","Lemongrass","Lemon Oil","Corn Starch","Tocepherol","Egg Shell",
   "Anise","Grape Juice","Guar Gum","Grapefruit","Eucalyptus","Charcoal","Sandalwood","Rose",
   "Coffee","Ginger","Turmeric","Hibiscus","Emu Oil","Tamanu Oil",'Bone Marrow',
   "Seaweed","Oregano","Thyme","Milk","Flower Petals","French Green Clay","Edible Pigment",
   "Baobab","Apricot Kernel Oil", "Calendula", "Rosehip","Frankincense","Jasmine","Jade","Lemon",
   "Marula","Grapefruit","Neroli","Pear Seed Oil","Lavandula","Stearic Acid","Lauric Acid","Camellia Sinensis",
   "Lauryl Glucoside","Potassium Palm Kernelate","Mentha Arvensis","Ociumum Sanctum Leaf","Linalool",
   "Potassium Shea Butterate","Water","Aqua","Benzoin","Blue Tansy Body Oil",'Sateen',"Lanolin", "Mango", "Ashwaganda",
   "Boar Bristles", 'Boar Hair', 'Boar',"Hydrosol",
   "Blue Tansy","Vanilla", "Grape Seed","Propolis","Marshmallow Root"

   
];

const ECOfilters =   [
  "Organic", "Certified Organic", "USDA","Fair Trade", "Non-GMO", 'Polyester-Free', "Polyester Free",'Plastic-Free', 'Plastic Free', 'Cold Pressed', 
  "Fluoride Free", "Extra Virgin", "Wild Picked","ECOCERT","Recyclable","Biodegradable",'Preservative-Free',"No Plastic",'Talc-Free'
];


interface SidebarProps {
  onFiltersChange: (filters: FiltersType, selectedIngredients?: Set<string>) => void;
  compiledIngredientsDescriptions: string;
}

const Sidebar = ({ onFiltersChange, compiledIngredientsDescriptions }: SidebarProps) => {

  const [selectedIngredients, setSelectedIngredients] = useState(new Set<string>());
  const [selectedEcofilters, setSelectedEcofilters] = useState(new Set<string>());

  const [isFilterDataExpanded, setIsFilterDataExpanded] = useState(false);
  const [isIngredientsExpanded, setIsIngredientsExpanded] = useState(false);
  const [isEcoFiltersExpanded, setIsEcoFiltersExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState('Ingredients');

  const [ingredientSearch, setIngredientSearch] = useState('');
  const [ecoFilterSearch, setEcoFilterSearch] = useState('');

  const [priceFilter, setPriceFilter] = useState({ min: 0, max: Infinity });
  const [reviewRatioFilter, setReviewRatioFilter] = useState({ min: 0, max: Infinity });
  const [reviewScoreFilter, setReviewScoreFilter] = useState({ min: 0, max: Infinity });
  const [reviewNumberFilter, setReviewNumberFilter] = useState({ min: 0, max: Infinity });


    // Use uniqueIngredients for rendering filters

  const [filteredIngredients, setFilteredIngredients] = useState<string[]>([]);
  const [filteredEcoFilters, setFilteredEcoFilters] = useState<string[]>([]);

  //console.log(compiledIngredientsDescriptions)

  useEffect(() => {
    const lowerCaseDescriptions = compiledIngredientsDescriptions.toLowerCase();
    const searchLower = ingredientSearch.toLowerCase();

    const initialFilteredIngredients = ingredients.filter(ingredient =>
      lowerCaseDescriptions.includes(ingredient.toLowerCase()) && ingredient.toLowerCase().includes(searchLower)
    );
    setFilteredIngredients(initialFilteredIngredients);
  }, [compiledIngredientsDescriptions, ingredientSearch]);
  

  useEffect(() => {
    const lowerCaseDescriptions = compiledIngredientsDescriptions.toLowerCase();
    const searchLower = ecoFilterSearch.toLowerCase();

    const initialFilteredEcoFilters = ECOfilters.filter(ecofilter =>
      lowerCaseDescriptions.includes(ecofilter.toLowerCase()) && ecofilter.toLowerCase().includes(searchLower)
    );
    setFilteredEcoFilters(initialFilteredEcoFilters);
  }, [compiledIngredientsDescriptions, ecoFilterSearch]);
  

  /*
  let filteredIngredients = ingredients.filter(ingredient =>
    compiledIngredientsDescriptions.includes(ingredient.toLowerCase())
  );
  
  filteredIngredients = ingredients.filter(ingredient =>
    ingredient.toLowerCase().includes(ingredientSearch.toLowerCase())
  );
  */

  

  //const filteredEcoFilters = ECOfilters.filter(ecoFilter =>
  //  ecoFilter.toLowerCase().includes(ecoFilterSearch.toLowerCase())
  //);

  

  // Update filters and notify parent component
  const handleFilterChange = () => {
    onFiltersChange({
      priceFilter,
      reviewRatioFilter,
      reviewScoreFilter,
      reviewNumberFilter
    }, selectedIngredients);
  };

  const handlePriceMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? 0 : parseFloat(e.target.value);
    setPriceFilter({ ...priceFilter, min: value });
  };

  const handlePriceMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? Infinity : parseFloat(e.target.value);
    setPriceFilter({ ...priceFilter, max: value });
  };

  const handleRatioMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? 0 : parseFloat(e.target.value);
    setReviewRatioFilter({ ...reviewRatioFilter, min: value });
  };

  const handleRatioMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? Infinity : parseFloat(e.target.value);
    setReviewRatioFilter({ ...reviewRatioFilter, max: value });
  };

  const handleScoreMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? 0 : parseFloat(e.target.value);
    setReviewScoreFilter({ ...reviewScoreFilter, min: value });
  };

  const handleScoreMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? Infinity : parseFloat(e.target.value);
    setReviewScoreFilter({ ...reviewScoreFilter, max: value });
  };

  const handleNumberMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? 0 : parseFloat(e.target.value);
    setReviewNumberFilter({ ...reviewNumberFilter, min: value });
  };

  const handleNumberMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? Infinity : parseFloat(e.target.value);
    setReviewNumberFilter({ ...reviewNumberFilter, max: value });
  };

  const toggleSection = (section: string) => {
    if (section === 'FilterData') {
      setIsFilterDataExpanded(!isFilterDataExpanded);
      setSelectedTab(isFilterDataExpanded ? '' : 'FilterData');
      if (isFilterDataExpanded) setIsIngredientsExpanded(false);
      if (isFilterDataExpanded) setIsEcoFiltersExpanded(false);
    } else if (section === 'Ingredients') {
      setIsIngredientsExpanded(!isIngredientsExpanded);
      setSelectedTab(isIngredientsExpanded ? '' : 'Ingredients');
      if (isIngredientsExpanded) setIsFilterDataExpanded(false);
      if (isIngredientsExpanded) setIsEcoFiltersExpanded(false);
    } else if (section === 'ECOfilters') {
      setIsEcoFiltersExpanded(!isEcoFiltersExpanded);
      setSelectedTab(isEcoFiltersExpanded ? '' : 'ECOfilters');
      if (isEcoFiltersExpanded) setIsFilterDataExpanded(false);
      if (isEcoFiltersExpanded) setIsIngredientsExpanded(false);
    }
  };

  const handleIngredientChange = (ingredient: string) => {
    setSelectedIngredients(prevIngredients => {
      const updatedIngredients = new Set(prevIngredients);
      if (updatedIngredients.has(ingredient)) {
        updatedIngredients.delete(ingredient);
      } else {
        updatedIngredients.add(ingredient);
      }

      onFiltersChange({
        priceFilter,
        reviewRatioFilter,
        reviewScoreFilter,
        reviewNumberFilter
      }, updatedIngredients);
      return updatedIngredients;
    });
  };

  const handleEcoFilterChange = (ecofilter: string) => {
    setSelectedEcofilters(prevEcoFilters => {
      const updatedEcoFilters = new Set(prevEcoFilters);
      if (updatedEcoFilters.has(ecofilter)) {
        updatedEcoFilters.delete(ecofilter);
      } else {
        updatedEcoFilters.add(ecofilter);
      }

      onFiltersChange({
        priceFilter,
        reviewRatioFilter,
        reviewScoreFilter,
        reviewNumberFilter
      }, updatedEcoFilters);
      return updatedEcoFilters;
    });
  };
  

  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-between items-center p-4 bg-white shadow-md">
        {/* Filter Data Section */}
        <div className="relative">
          <button
            className={`button-sidebar button ${selectedTab === 'FilterData' ? 'active' : ''}`}
            onClick={() => toggleSection('FilterData')}
          >
            Filter Data {isFilterDataExpanded ? <FaArrowDown /> : <FaArrowRight />}
          </button>
          {isFilterDataExpanded && (
            <div className="filter-dropdown">
              <div className="space-y-4">
                <div>
                  <label>Price ($):</label>
                  <input 
                    type="number" 
                    className="input-sidebar border px-2 py-1 w-20" 
                    placeholder="Min" 
                    onChange={handlePriceMinChange}
                    value={priceFilter.min} 

                    onBlur={handleFilterChange} 
                  />
                  <input 
                    type="number" 
                    className="input-sidebar border px-2 py-1 w-20" 
                    placeholder="Max" 
                    value={priceFilter.max} 

                    onChange={handlePriceMaxChange}
                    onBlur={handleFilterChange} 
                  />
                </div>
                <div>
                  <label>Review Ratio:</label>
                  <input 
                  type="number" 
                  className="input-sidebar border px-2 py-1 w-20" 
                  placeholder="Min" 
                  value={reviewRatioFilter.min} 

                  onChange={handleRatioMinChange}
                  onBlur={handleFilterChange}
                />
                <input 
                  type="number" 
                  className="input-sidebar border px-2 py-1 w-20" 
                  placeholder="Max" 
                  value={reviewRatioFilter.max} 

                  onChange={handleRatioMaxChange}
                  onBlur={handleFilterChange}
                />
                </div>
                <div>
                  <label>Review Score:</label>
                  <input 
                  type="number" 
                  className="input-sidebar border px-2 py-1 w-20" 
                  placeholder="Min" 
                  value={reviewScoreFilter.min} 

                  onChange={handleScoreMinChange}
                  onBlur={handleFilterChange}
                />
                <input 
                  type="number" 
                  className="input-sidebar border px-2 py-1 w-20" 
                  placeholder="Max" 
                  value={reviewScoreFilter.max} 
                  onChange={handleScoreMaxChange}
                  onBlur={handleFilterChange}
                />
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="relative">
          <button
            className={`button-sidebar button ${selectedTab === 'ECOfilters' ? 'active' : ''}`}
            onClick={() => toggleSection('ECOfilters')}
          >
            ECOfilters {isEcoFiltersExpanded ? <FaArrowDown /> : <FaArrowRight />}
          </button>
          {isEcoFiltersExpanded && (
            <div className="filter-dropdown">
              <input 
                type="text"
                placeholder="Search filters"
                value={ecoFilterSearch}
                onChange={e => setEcoFilterSearch(e.target.value)}
                className="input-sidebar input mb-2"
              />
              <div className="space-y-2">
                {filteredEcoFilters.map((ecofilter, index) => (
                  <div key={index} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedEcofilters.has(ecofilter)}
                      onChange={() => handleEcoFilterChange(ecofilter)}
                      className="mr-2"
                    />
                    <label>{ecofilter}</label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>  

        {/* Ingredients Section */}
        <div className="relative">
          <button
            className={`button-sidebar button ${selectedTab === 'Ingredients' ? 'active' : ''}`}
            onClick={() => toggleSection('Ingredients')}
          >
            Ingredients & Materials {isIngredientsExpanded ? <FaArrowDown /> : <FaArrowRight />}
          </button>
          {isIngredientsExpanded && (
            <div className="filter-dropdown">
              <input 
                type="text"
                placeholder="Search Ingredients"
                value={ingredientSearch}
                onChange={e => setIngredientSearch(e.target.value)}
                className="input-sidebar input mb-2"
              />
              <div className="space-y-2">
                {filteredIngredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedIngredients.has(ingredient)}
                      onChange={() => handleIngredientChange(ingredient)}
                      className="mr-2"
                    />
                    <label>{ingredient}</label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        {selectedTab === 'ReRank' && (
        <div className="re-rank-content">
        </div>
      )}

      {selectedTab === 'FilterData' && (
        <div className="filter-data-content">
        </div>
      )}

      {selectedTab === 'Ingredients' && (
        <div className="ingredients-content">
        </div>
      )}
            {selectedTab === 'ECOfilters' && (
        <div className="ingredients-content">
        </div>
      )}
      </div>
    </div>
  );
  
};

export default Sidebar;



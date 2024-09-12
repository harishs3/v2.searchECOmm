
import React, { useEffect, useState } from 'react';
import { FaComment, FaExclamationTriangle , FaFlag ,  FaList, FaInfoCircle, FaLeaf, FaShippingFast, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaPersonBooth, FaArrowDown, FaArrowRight } from 'react-icons/fa';
import { FaDollarSign, FaStar, FaUser, FaChevronDown, FaChevronUp } from 'react-icons/fa';


interface FiltersType {
  priceFilter: { min: number; max: number; };
  reviewRatioFilter: { min: number; max: number; };
  reviewScoreFilter: { min: number; max: number; };
  reviewNumberFilter: { min: number; max: number; };
}

const ingredients =   [
  'Cotton','Linen', 'Bamboo','Hemp', 'Silk', 'Wool', "Lyocell", "Rubber", "Silicone", 'Tallow', "Stainless Steel", "Wood", 'Olive', 
   'Coconut Oil', 'Jojoba', 'Avocado Oil', 'Shea Butter', 'Water',"Shilajit",
   'Vitamin E', 'Beeswax', 'Manuka', 'Honey', 'Castor Oil','Almond', "Hemp Seed","Grape Alcohol",
   'Hydroxyapatite','MCT Oil','Magnesium','Arrowroot', 'Kaolin Clay','Shikakai',"Citric Acid", "Palo Santo", "Vetiver", "Cayenne ",
    "Sea Salt", "Zinc Oxide", "Rosemary", "Tea Tree","Camellia Oil",
   "Konjac Root", "Aloe", 'Lavender',"Spearmint", "Peppermint", "Pomegranate Seed Oil", "Geranium","Argan",
    "Cocoa Butter", "Menthol", "Bentonite","Bergamot","Chamomile", "Palmarosa ",
   "Baking Soda","Lemongrass","Lemon Oil","Corn Starch","Tocepherol","Egg Shell",
   "Anise","Grape Juice","Grapefruit","Eucalyptus","Charcoal","Sandalwood","Rose ",
   "Coffee","Ginger","Turmeric","Hibiscus","Emu Oil","Tamanu Oil",'Bone Marrow',"Carrot Seed",
   "Seaweed","Oregano","Thyme","Milk","Flower Petals","French Green Clay",
   "Baobab","Apricot Kernel Oil", "Calendula", "Rosehip","Frankincense","Jasmine","Jade","Lemon",
   "Marula","Grapefruit","Neroli","Pear Seed Oil","Lavandula","Stearic Acid",

  "Water","Lanolin", "Mango", "Ashwaganda",
   "Boar Bristles", 'Boar Hair',"Hydrosol", "Hyaluronic Acid",
   "Blue Tansy","Vanilla", "Propolis","Marshmallow Root","Collagen"

   
];

const ECOfilters =   [
  "Organic", "Certified Organic", "USDA","Fair Trade", "Non-GMO", "Polyester Free", 'Plastic Free', 'Cold Pressed', "Halal",
  "Fluoride Free", "Extra Virgin", "Wild Picked","ECOCERT","Recyclable","Biodegradable",'Preservative-Free',"No Plastic",'Talc-Free'
];


interface SidebarProps {
  onFiltersChange: (filters: FiltersType, selectedIngredients?: Set<string>) => void;
  compiledIngredientsDescriptions: string;
  hasSidebar: boolean;
}

const Sidebar = ({ onFiltersChange, compiledIngredientsDescriptions, hasSidebar }: SidebarProps) => {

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
    <div className="sidebar p-5 border-r-2 border-gray-200">
        {/* Filter Data Section */}
        <p className="filter-text text-2xl mb-4">
          Filter
        </p>
        <div className="filter-section mb-4">
          <div>
            <label>Price ($):</label>
            <div className="input-icon-wrapper">
            <FaDollarSign className="icon" />
            <input 
              type="number" 
              className="input-sidebar border px-2 py-1 w-20" 
              placeholder="Min" 
              onChange={handlePriceMinChange}
              value={priceFilter.min} 

              onBlur={handleFilterChange} 
            />
            </div>
            <div className="input-icon-wrapper">
            <FaDollarSign className="icon" />
            <input 
              type="number" 
              className="input-sidebar border px-2 py-1 w-20" 
              placeholder="Max" 
              value={priceFilter.max} 

              onChange={handlePriceMaxChange}
              onBlur={handleFilterChange} 
            />
            </div>
          </div>
        </div>
        <div className='filter-section'>
          <div>
            <label>Review Score:</label>
            <div className="input-icon-wrapper">
            <FaStar className="icon" />
            <input 
            type="number" 
            className="input-sidebar border px-2 py-1 w-20" 
            placeholder="Min" 
            value={reviewScoreFilter.min} 

            onChange={handleScoreMinChange}
            onBlur={handleFilterChange}
            />
            </div>
            <div className="input-icon-wrapper">
            <FaStar className="icon" />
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
        <div className="filter-section">
          <div className="space-y-4">

        <div>

           <label>Reviews:</label>
           <div className="input-icon-wrapper">
           <FaUser className="icon" />
              <input 
              type="number" 
              className="input-sidebar border px-2 py-1 w-20" 
              placeholder="Min" 
              value={reviewNumberFilter.min} 

              onChange={handleNumberMinChange}
              onBlur={handleFilterChange}
            />
            </div>
            <div className="input-icon-wrapper">
            <FaUser className="icon" />
            <input 
              type="number" 
              className="input-sidebar border px-2 py-1 w-20" 
              placeholder="Max" 
              value={reviewNumberFilter.max} 
              onChange={handleNumberMaxChange}
              onBlur={handleFilterChange}
            />
            </div>

            </div>
        </div>

        </div>


        {/*ECOfilter Section*/}
        {(hasSidebar &&
        <div>
          <div className="filter-section">
            
            <button
              className={`flex items-center mb-4 button-sidebar button ${selectedTab === 'ECOfilters' ? 'active' : ''}`}
              onClick={() => toggleSection('ECOfilters')}
            >
              ECOfilters 
            </button>
            <input 
              type="text"
              placeholder=" Search filters"
              value={ecoFilterSearch}
              onChange={e => setEcoFilterSearch(e.target.value)}
              className="input-sidebar input mb-4"
            />
            <div className="ecofilter-section mb-4 space-y-2">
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

          <div className="filter-section ">
            <button
              className={`flex items-center mb-4 button-sidebar button ${selectedTab === 'Ingredients' ? 'active' : ''}`}
              onClick={() => toggleSection('Ingredients')}
            >
              Ingredients & Materials 
            </button>
            <input 
                  type="text"
                  placeholder="Search Ingredients"
                  value={ingredientSearch}
                  onChange={e => setIngredientSearch(e.target.value)}
                  className="input-sidebar input mb-4"
                />
                <div className="ingredients-section mb-2 space-y-2">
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
        </div> 
        )}
      </div>
  );
  
};

export default Sidebar;



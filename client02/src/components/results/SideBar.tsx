import React, { useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { FaComment, FaExclamationTriangle , FaFlag ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaPersonBooth, FaArrowDown, FaArrowRight } from 'react-icons/fa';


interface FiltersType {
  priceFilter: { min: number; max: number; };
  reviewRatioFilter: { min: number; max: number; };
  reviewScoreFilter: { min: number; max: number; };
  reviewNumberFilter: { min: number; max: number; };
}


const users = [
  {
    id: 1,
    name: "Adrian Schubert",
    avatar: "https://pickaface.net/gallery/avatar/unr_sample_161118_2054_ynlrg.png"
  },
  {
    id: 2,
    name: "Violet Gates",
    avatar: "https://pickaface.net/gallery/avatar/freud51c8b3f65e7dc.png"
  },
  // Add more users
];

const ingredients =   [
  'Cotton','Linen', 'Bamboo','Hemp', 'Silk', 'Wool', 'Tallow', 'Olive',
   'Coconut', 'Jojoba', 'Avocado Oil', 'Shea Butter', 
   'Vitamin E', 'Beeswax', 'Manuka', 'Honey', 'Castor','Almond',
   'Hydroxyapatite','MCT','Magnesium','Arrowroot', 'Kaolin', 'Sucrose','Shikaki',"Citric Acid",
   "Lavender Oil", "Sea Salt", "Zinc Oxide", "Rosemary", "Tea Tree","Camellia Oil","Glycerin",
   "Konjac Root", "Aloe", "Spearmint", "Peppermint", "Pomegranate Seed Oil", "Geranium","Argan",
   "Grapeseed Oil"
   
];

const ECOfilters =   [
  "Organic", "Fair Trade", "Non-GMO", 'Polyester-Free', 'Plastic-Free', 'Cold Pressed', 
   'BPA-free', 'Paraben-Free', 'Pthalate-Free',
  'Fluoride-Free', "Extra Virgin"
];





const Sidebar = ({ onFiltersChange }: { onFiltersChange: (filters: FiltersType) => void }) => {
  //const [selectedTab, setSelectedTab] = useState('ReRank');
  const [userOrder, setUserOrder] = useState(users.map((_, index) => index));


  const [isFilterDataExpanded, setIsFilterDataExpanded] = useState(false);
  const [isIngredientsExpanded, setIsIngredientsExpanded] = useState(false);
  const [isEcoFiltersExpanded, setIsEcoFiltersExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState('');

  const [ingredientSearch, setIngredientSearch] = useState('');
  const [ecoFilterSearch, setEcoFilterSearch] = useState('');

  const filteredIngredients = ingredients.filter(ingredient =>
    ingredient.toLowerCase().includes(ingredientSearch.toLowerCase())
  );

  const filteredEcoFilters = ECOfilters.filter(ecoFilter =>
    ecoFilter.toLowerCase().includes(ecoFilterSearch.toLowerCase())
  );



  const [priceFilter, setPriceFilter] = useState({ min: 0, max: Infinity });
  const [reviewRatioFilter, setReviewRatioFilter] = useState({ min: 0, max: Infinity });
  const [reviewScoreFilter, setReviewScoreFilter] = useState({ min: 0, max: Infinity });
  const [reviewNumberFilter, setReviewNumberFilter] = useState({ min: 0, max: Infinity });

  // Update filters and notify parent component
  const handleFilterChange = () => {
    onFiltersChange({
      priceFilter,
      reviewRatioFilter,
      reviewScoreFilter,
      reviewNumberFilter
    });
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

  return (
    <div className="flex flex-col sidebar border">
      <h2 className="text-lg font-semibold mb-4">Click on each section to filter the data</h2>

      <div className="tabs space-y-4">
          <button 
              className={`text-left w-full flex justify-between items-center ${selectedTab === 'FilterData' ? 'text-green-500' : ''}`}
              onClick={() => {
                toggleSection('FilterData');
              }}
            >
            Filter Data
            {isFilterDataExpanded ? <FaArrowDown /> : <FaArrowRight />}
          </button>

          {selectedTab === 'FilterData' && (

            <div className="mt-2 space-y-4">

                <div>
                  <label>Price ($): </label><br></br>
                  <input 
                    type="number" 
                    className="border px-2 py-1 w-20" 
                    placeholder="Min" 
                    onChange={handlePriceMinChange}
                    onBlur={handleFilterChange} 
                  />
                  <input 
                    type="number" 
                    className="border px-2 py-1 w-20" 
                    placeholder="Max" 
                    onChange={handlePriceMaxChange}
                    onBlur={handleFilterChange} 
                  />
                </div>
                <br></br>
                <div>
                <h4>Review Ratio <FaPercent /><br></br></h4>
                <input 
                  type="number" 
                  className="border px-2 py-1 w-20" 
                  placeholder="Min" 
                  onChange={handleRatioMinChange}
                  onBlur={handleFilterChange}
                />
                <input 
                  type="number" 
                  className="border px-2 py-1 w-20" 
                  placeholder="Max" 
                  onChange={handleRatioMaxChange}
                  onBlur={handleFilterChange}
                />
              </div>
                <br></br>
                <br></br>
              <div>
                <h4>Review Score <FaStar /><br></br></h4>
                <input 
                  type="number" 
                  className="border px-2 py-1 w-20" 
                  placeholder="Min" 
                  onChange={handleScoreMinChange}
                  onBlur={handleFilterChange}
                />
                <input 
                  type="number" 
                  className="border px-2 py-1 w-20" 
                  placeholder="Max" 
                  value={reviewScoreFilter.max} 
                  onChange={handleScoreMaxChange}
                  onBlur={handleFilterChange}
                />
              </div>
              <br></br>
              <div>
                <h4>Review Number <FaUser /><br></br></h4>
                <input 
                  type="number" 
                  className="border px-2 py-1 w-20" 
                  placeholder="Min" 
                  onChange={handleNumberMinChange}
                  onBlur={handleFilterChange}
                />
                <input 
                  type="number" 
                  className="border px-2 py-1 w-20" 
                  placeholder="Max" 
                  value={reviewNumberFilter.max} 
                  onChange={handleNumberMaxChange}
                  onBlur={handleFilterChange}
                />
              </div>
            </div>
          )}

          

        <div className="mb-4">
        
        <div className={`${selectedTab === 'Ingredients' ? 'border-t pt-4' : ''}`}>
        <button
          className={`text-left w-full flex justify-between items-center ${selectedTab === 'Ingredients' ? 'text-green-500' : ''}`}
          onClick={() => toggleSection('Ingredients')}
        >
            Ingredients
            {isIngredientsExpanded ? <FaArrowDown /> : <FaArrowRight />}

          </button>
          {selectedTab === 'Ingredients' && (
            <div className="mt-2 space-y-2">
            <input
                type="text"
                placeholder="Search Ingredients"
                className="border px-2 py-1 w-full mb-2"
                value={ingredientSearch}
                onChange={e => setIngredientSearch(e.target.value)}
              />
              <div className="overflow-y-scroll h-40">
                {filteredIngredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center">
                    <input
                      id={`ingredient-checkbox-${index}`}
                      type="checkbox"
                      value={ingredient}
                      className="mr-2"
                    />
                    <label htmlFor={`ingredient-checkbox-${index}`}>
                      {ingredient}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mb-4">
      <div className={`${selectedTab === 'ECOfilters' ? 'border-t pt-4' : ''}`}>
        <button 
          className={`text-left w-full flex justify-between items-center ${selectedTab === 'ECOfilters' ? 'text-green-500' : ''}`}
          onClick={() => toggleSection('ECOfilters')}
        >
          ECOfilters
          {isEcoFiltersExpanded ? <FaArrowDown /> : <FaArrowRight />}
        </button>
        {selectedTab === 'ECOfilters' && (
          <div className="mt-2 space-y-2">
          <input
              type="text"
              placeholder="Search ECOfilters"
              className="border px-2 py-1 w-full mb-2"
              value={ecoFilterSearch}
              onChange={e => setEcoFilterSearch(e.target.value)}
            />
            <div className="overflow-y-scroll h-40">
              {filteredEcoFilters.map((ecoFilter, index) => (
                <div key={index} className="flex items-center">
                  <input
                    id={`eco-filter-checkbox-${index}`}
                    type="checkbox"
                    value={ecoFilter}
                    className="mr-2"
                  />
                  <label htmlFor={`eco-filter-checkbox-${index}`}>
                    {ecoFilter}
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>

        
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
  );
};

export default Sidebar;



{/*
        <div
          className={`tab ${selectedTab === 'ReRank' ? 'active' : ''}`}
          onClick={() => handleTabClick('ReRank')}
        >
          ReRank
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="userList">
              {(provided) => (
                <ul
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="w-full max-w-md"
                >
                  {userOrder.map((index, userIndex) => (
                    <Draggable key={users[index].id} draggableId={users[index].id.toString()} index={userIndex}>
                      {(provided) => (
                        <li
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="p-4 mb-3 flex justify-between items-center bg-white shadow rounded-lg cursor-move"
                        >
                          <div>
                            <img src={users[index].avatar} alt={users[index].name} />
                            <span>{users[index].name}</span>
                          </div>
                        </li>
                      )}
                    </Draggable>
                  ))}
                </ul>
              )}
            </Droppable>
          </DragDropContext>
        </div>
        */}

import React, { useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { FaComment, FaExclamationTriangle , FaFlag ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaPersonBooth } from 'react-icons/fa';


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
   "Konjac Root", "Aloe", "Spearmint", "Peppermint", "Pomegranate Oil", "Geranium","Argan",
   "Grapeseed Oil"
   
];

const ECOfilters =   [
  'Polyester-Free', 'Plastic-Free', 'Cold Pressed', 
   'BPA-free', 'Paraben-Free', 'Pthalate-Free',
  'Fluoride-Free', "Extra Virgin"
];

const Sidebar = ({ onFiltersChange }: { onFiltersChange: (filters: FiltersType) => void }) => {
  const [selectedTab, setSelectedTab] = useState('ReRank');
  const [userOrder, setUserOrder] = useState(users.map((_, index) => index));

  const handleTabClick = (tab: string) => {
    setSelectedTab(tab);
  };

  const handleDragEnd = (result: { destination: { index: number; }; source: { index: number; }; }) => {
    if (!result.destination) {
      return;
    }

    const reorderedUsers = [...userOrder];
    const [removed] = reorderedUsers.splice(result.source.index, 1);
    reorderedUsers.splice(result.destination.index, 0, removed);

    setUserOrder(reorderedUsers);
  };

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


  return (
    <div className="flex flex-col sidebar border">
      <div className="tabs">
        
        <div
          className={`tab ${selectedTab === 'FilterData' ? 'active' : ''}`}
          onClick={() => handleTabClick('FilterData')}

        >
          <u>Filter Data</u><br></br><br></br>
          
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
        <div
          className={`tab ${selectedTab === 'Ingredients' ? 'active' : ''}`}
          onClick={() => handleTabClick('Ingredients')}
        >
          <u>Ingredients</u><br /><br />
          {ingredients.map((ingredient, index) => (
            <div key={index} className="flex items-center">
              <input
                id={`ingredient-checkbox-${index}`}
                type="checkbox"
                value={ingredient}
                className='w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600'
              />
              <label
                htmlFor={`ingredient-checkbox-${index}`}
                className="ml-2 text-sm font-medium text-white-900 dark:text-gray-300"
              >
                {ingredient}
              </label>
            </div>
          ))}
        </div>
        <div
          className={`tab ${selectedTab === 'ECOfilters' ? 'active' : ''}`}
          onClick={() => handleTabClick('ECOfilters')}
        >
          <u>ECOfilters</u><br /><br />
          {ECOfilters.map((ingredient, index) => (
            <div key={index} className="flex items-center">
              <input
                id={`ingredient-checkbox-${index}`}
                type="checkbox"
                value={ingredient}
                className='w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600'
              />
              <label
                htmlFor={`ingredient-checkbox-${index}`}
                className="ml-2 text-sm font-medium text-white-900 dark:text-gray-300"
              >
                {ingredient}
              </label>
            </div>
          ))}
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

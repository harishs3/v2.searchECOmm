import React, { useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { FaComment, FaExclamationTriangle , FaFlag ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaPersonBooth } from 'react-icons/fa';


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
   'Coconut', 'Jojoba', 'Avocado', 'Shea', 'Stearic Acid',
   'Vitamin E', 'Beeswax', 'Manuka', 'Honey', 'Castor','Almond',
   'Hydroxyapatite','MCT','Magnesium','Arrowroot','Lauric Acid', 'Kaolin'
];

const ECOfilters =   [
  'Polyester-Free', 'Plastic-Free', 'Cold Pressed', 
   'BPA-free', 'Paraben-Free', 'Pthalate-Free',
  'Fluoride-Free'
];

const Sidebar = () => {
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



  return (
    <div className="sidebar">
      <div className="tabs">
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
        <div
          className={`tab ${selectedTab === 'FilterData' ? 'active' : ''}`}
          onClick={() => handleTabClick('FilterData')}

        >
          Filter Data<br></br><br></br>
          
          <h6 className="font-medium">Price: 
            <label id="bottom-price" className="text-black-900 w-10"> $ </label>
            <input id="bottom-price" type="price" className="text-black-900 w-10"></input> 
            <label id="top-price" className="text-black-900 w-10"> - </label>
            <input id="top-price" type="price" className="text-black-900 w-10"></input>

          </h6>
          <br></br>
          <h6 className="font-medium">Review Ratio: <br></br>
            <label id="bottom-price" className="text-black-900 w-10"> <FaPercent /> </label>
            <input id="bottom-price" type="price" className="text-black-900 w-10"></input> 
            <label id="top-price" className="text-black-900 w-10"> - </label>
            <input id="top-price" type="price" className="text-black-900 w-10"></input>
          </h6>
          <br></br>
          <h6 className="font-medium">Review Score: <br></br>
            <label id="bottom-price" className="text-black-900 w-10"> </label>
            <input id="bottom-price" type="price" className="text-black-900 w-10"></input> 
            <label id="top-price" className="text-black-900 w-10"> - </label>
            <input id="top-price" type="price" className="text-black-900 w-10"></input>
            <FaStar></FaStar>
          </h6>
          <h6 className="font-medium">Review Number: <br></br>
            <label id="bottom-price" className="text-black-900 w-10"> </label>
            <input id="bottom-price" type="price" className="text-black-900 w-10"></input> 
            <label id="top-price" className="text-black-900 w-10"> - </label>
            <input id="top-price" type="price" className="text-black-900 w-10"></input>
            <FaUser></FaUser>
            
          </h6>
        </div>
        <div
          className={`tab ${selectedTab === 'Ingredients' ? 'active' : ''}`}
          onClick={() => handleTabClick('Ingredients')}
        >
          Ingredients<br /><br />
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
          className={`tab ${selectedTab === 'Ingredients' ? 'active' : ''}`}
          onClick={() => handleTabClick('Ingredients')}
        >
          ECOfilters<br /><br />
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


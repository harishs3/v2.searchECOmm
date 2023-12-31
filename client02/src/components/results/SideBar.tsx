/*
import React, { useState } from 'react';
import { FaComment, FaExclamationTriangle , FaFlag ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaPersonBooth } from 'react-icons/fa';

const Sidebar = () => {
  const [selectedTab, setSelectedTab] = useState('ReRank');

  const handleTabClick = (tab: React.SetStateAction<string>) => {
    setSelectedTab(tab);
  };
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
    {
      id: 3,
      name: "Steve Jobs",
      avatar: "https://pickaface.net/gallery/avatar/Opi51c74d0125fd4.png"
    },
    {
      id: 4,
      name: "Yassine Smith",
      avatar: "https://pickaface.net/gallery/avatar/unr_yassine_191124_2012_3gngr.png"
    },
    {
      id: 5,
      name: "Senior Saez",
      avatar: "https://pickaface.net/gallery/avatar/elmedinilla541c03412955c.png"
    }
  ]

  return (
    <div className="sidebar">

      <div className="tabs">
        <div
          className={`tab ${selectedTab === 'ReRank' ? 'active' : ''}`}
          onClick={() => handleTabClick('ReRank')}
        >
          ReRank
          <ul 
          className="w-full max-w-md">
          {users.map((name, index) => (

            <li key="user.id" className="p-4 mb-3 flex justify-between items-center bg-white shadow rounded-lg cursor-move">
            </li>
          ))}
          </ul>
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
          <h6 className="font-medium">Review Score: <br></br>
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
          Ingredients<br></br><br></br>

          <input id="default-checkbox" type="checkbox" value="" className='w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600'></input>
          <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-white-900 dark:text-gray-300"></label>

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
    </div>
  );
};

export default Sidebar;






import React, { useState } from 'react';
import { FaPercent, FaStar, FaUser } from 'react-icons/fa';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';

const defaultOrder = ['Price', 'Review Ratio', 'ECOscore', 'Price drop'];

const Sidebar = () => {
  const [selectedTab, setSelectedTab] = useState(null); // Change initial state to null
  const [order, setOrder] = useState(defaultOrder);

  const handleTabClick = (tab: string | React.SetStateAction<null>) => {
    setSelectedTab(tab);
  };

  const handleDragEnd = (result: { destination: { index: number; }; source: { index: number; }; }) => {
    if (!result.destination) return; // dropped outside the list
    const newOrder = [...order];
    const [reorderedItem] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, reorderedItem);
    setOrder(newOrder);
  };

  return (
    <div className="sidebar">
      <div className="tabs">
        <div className={`tab ${selectedTab === 'ReRank' ? 'active' : ''}`} onClick={() => handleTabClick('ReRank')}>
          ReRank
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="reorder">
              {(provided) => (
                <ul {...provided.droppableProps} ref={provided.innerRef}>
                  {order.map((label, index) => (
                    <Draggable key={label} draggableId={label} index={index}>
                      {(provided) => (
                        <li
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`p-4 mb-3 flex justify-between items-center bg-white shadow rounded-lg cursor-move ${
                            selectedTab === 'ReRank' ? 're-rank' : ''
                          }`}
                          onClick={() => {
                            // Handle click to toggle grey background and make draggable
                            setSelectedTab(selectedTab === 'ReRank' ? null : 'ReRank');
                          }}
                        >
                          {label}
                        </li>
                      )}
                    </Draggable>
                  ))}
                </ul>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;
*/
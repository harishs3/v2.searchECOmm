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

      {/* Content for the selected tab */}
      {selectedTab === 'ReRank' && (
        <div className="re-rank-content">
          {/* Draggable boxes and other content for ReRank */}
        </div>
      )}

      {selectedTab === 'FilterData' && (
        <div className="filter-data-content">
          {/* Input boxes and symbols for Filter Data */}
        </div>
      )}

      {selectedTab === 'Ingredients' && (
        <div className="ingredients-content">
          {/* List of ingredients with checkboxes and search bar */}
        </div>
      )}
    </div>
  );
};

export default Sidebar;

// components/Sidebar.tsx
const Sidebar = () => {
    return (
      <div className="w-1/4 bg-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-4">Select and Drag Metrics</h2>
        <p className="text-sm mb-2">
          Throw away metrics you don't want! <br></br>
          Drag and drop <i>your</i> hierarchy of importance.
        </p>
        {/* Additional components for draggable metrics can be added here */}
      </div>
    );
  };
  
  export default Sidebar;
  
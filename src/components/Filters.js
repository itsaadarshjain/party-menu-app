import { FaArrowLeft, FaSearch } from "react-icons/fa";

function Filters({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange,
}) {
  const tabs = ["STARTER", "MAIN COURSE", "DESERT", "SIDES"];

  return (
    <div>
      <div className="search-container">
        <button className="back-btn">
          <FaArrowLeft />
        </button>

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search dish for your party..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
      </div>

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeCategory === tab ? "tab-active" : "tab"}
            onClick={() => onCategoryChange(tab)}
          >
            `${tab} ${activeCategory}.length`
          </button>
        ))}
      </div>

      <div className="toggle-and-category-title-container">
        {tabs.map((tab) => (
          <h1 className="category-title">`${tab}s Selected (${activeCategory.length})`</h1>
        ))}
        <div className="toggle-container">
          <div>
            <button className="toggle-btn">
              <input
                type="checkbox"
                className="switch-input"
                checked={vegOnly}
                onChange={() => onVegOnlyChange(vegOnly)}
              />
            </button>
            <span className="slider"></span>
          </div>
          <div>
            <button className="toggle-btn">
              <input
                type="checkbox"
                className="switch-input"
                checked={!vegOnly}
                onChange={() => onVegOnlyChange(!vegOnly)}
              />
            </button>
            <span className="slider"></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filters

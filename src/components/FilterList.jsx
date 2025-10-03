const FILTER_ITEMS = [
  {
    id: "all",
    name: "All",
    icon: "✌️",
  },
  {
    id: "important",
    name: "Important",
    icon: "⭐",
  },
  {
    id: "completed",
    name: "Completed",
    icon: "✅",
  },
  {
    id: "deleted",
    name: "Deleted",
    icon: "🚮",
  },
];

function FilterList({ counts, setActiveItemId, activeItemId }) {
  return (
    <div className="filter-container">
      {FILTER_ITEMS.map((item) => {
        return (
          <div
            key={item.id}
            className={`filter-item ${
              item.id === activeItemId ? "active" : ""
            }`}
            onClick={() => {
              setActiveItemId(item.id);
            }}
          >
            <div className="filter-name">
              <p>{item.icon}</p>

              <p>{item.name}</p>
            </div>
            <p>{counts[item.id]}</p>
          </div>
        );
      })}
    </div>
  );
}

export default FilterList;

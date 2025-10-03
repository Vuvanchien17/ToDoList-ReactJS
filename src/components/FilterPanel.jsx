import CategoryList from "./CategoryList";
import FilterList from "./FilterList";
import "./FilterPanel.css";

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

function FilterPanel({
  activeItemId,
  setActiveItemId,
  counts,
  inputPanel,
  setInputPanel,
  countCategory,
}) {
  //   const [activeItemId, setActiveItemId] = useState("all");

  return (
    <div className="filter-panel">
      <input
        type="text"
        name="search-text"
        placeholder="Search"
        value={inputPanel}
        onChange={(e) => {
          setInputPanel(e.target.value);
        }}
      />
      <FilterList
        counts={counts}
        activeItemId={activeItemId}
        setActiveItemId={setActiveItemId}
      />
      <CategoryList countCategory={countCategory} />
    </div>
  );
}

export default FilterPanel;

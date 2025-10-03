import { useContext } from "react";
import "./CategoryList.css";
import { AppContext } from "../context/AppProvider";

const CATEGORIES_ITEMS = [
  {
    id: "personal",
    label: "Personal",
  },
  {
    id: "company",
    label: "Company",
  },
  {
    id: "travel",
    label: "Travel",
  },
  {
    id: "idea",
    label: "Idea",
  },
];

function CategoryList(props) {
  const { selectedCategoryId, setSelectedCategoryId } = useContext(AppContext);
  const data = props.countCategory;
  return (
    <div className="categories">
      <h3 className="title-category">Categories</h3>
      <div className="categories-main">
        {CATEGORIES_ITEMS.map((category) => {
          return (
            <div
              key={category.id}
              className={`category-item ${
                selectedCategoryId === category.id ? "active" : ""
              }`}
              onClick={() => setSelectedCategoryId(category.id)}
            >
              <p>{category.label}</p>
              <p>{data[category.id]}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryList;

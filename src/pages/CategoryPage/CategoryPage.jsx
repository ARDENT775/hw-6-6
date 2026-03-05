import { useEffect } from "react";
import { useParams } from "react-router-dom";
import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";
import Loader from "../../components/Loader/Loader";
import { useCategoryStore } from "../../store/store";

const CategoryPage = () => {
  const { category } = useParams();

  const loading = useCategoryStore(s => s.loading);
  const fetchByCategory = useCategoryStore(s => s.fetchByCategory);

  useEffect(() => {
    fetchByCategory(category);
  }, [category, fetchByCategory]);

  if (loading) return <Loader />;

  return (
    <main>
      <CategoryComponent category={category} />
    </main>
  );
};

export default CategoryPage;
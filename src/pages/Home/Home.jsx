import { useEffect } from "react";
import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";
import { useCategoryStore } from "../../store/store";
import Loader from "../../components/Loader/Loader";

const Home = () => {
  const categories = useCategoryStore((s) => s.categories);
  const loading = useCategoryStore((s) => s.loading);
  const getCategories = useCategoryStore((s) => s.getCategories);

  useEffect(() => {
    if (categories.length === 0) getCategories();
  }, [getCategories, categories.length]);

  if (loading) return <Loader />;

  return (
    <main>
      {categories.map((item) => (
        <CategoryComponent key={item} category={item} limit={4} />
      ))}
    </main>
  );
};

export default Home;
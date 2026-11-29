import { useEffect, useState } from "react";
import Article from "../../components/articles/Articles";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import Footer from "../../components/footer/Footer";
import { Link } from "react-router-dom";
import Spinner from "../../components/spinner/Spinner";

function Home() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get("http://localhost:8000/articles")
      .then((result) => {
        console.log(result.data);

        setArticles(result.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
      });
  }, []);

  return (
    <div>
      <Navbar />

      <div className="p-2">
        <h2 className="font-bold text-2xl">New Article</h2>

        {isLoading ? (
          <Spinner />
        ) : (
          <div className="flex justify-between flex-wrap gap-8 p-6">
            {articles.map((result) => (
              <Link to={`/articles/${result.id}`} className="w-1/5">
                <Article article={result} />
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
export default Home;

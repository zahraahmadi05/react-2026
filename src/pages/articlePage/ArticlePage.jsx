import { useParams } from "react-router-dom";
import Footer from "../../components/footer/Footer";
import Navbar from "../../components/navbar/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

function ArticlePage() {
  const [article, setArticle] = useState({});
  const params = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:8000/articles/${params.id}`)
      .then((result) => {
        setArticle(result.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h1 className="text-2xl text-black font-bold">{article.title}</h1>
        <div className="flex gap-8 mt-4">
          <span className="text-lg text-blue-700 font-medium">
            Date {article.date}
          </span>
          <span className="text-lg text-blue-700 font-medium">
            Author: {article.author}
          </span>
          <span className="text-lg text-blue-700 font-medium">
            Reading Time: {article.readingTime}mins
          </span>
        </div>
        <p className="text-lg text-amber-950 font-bold">{article.content}</p>
      </div>
      <Footer />
    </div>
  );
}

export default ArticlePage;

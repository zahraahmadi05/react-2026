import { useState } from "react";
import Footer from "../../components/footer/Footer";
import Navbar from "../../components/navbar/Navbar";

function CreateArticle() {
  const [article, setArticle] = useState({
    title: "",
    date: "",
  });

  const [newArticle, setNewArticle] = useState("");

  const changeArticle = (e) => {
    setNewArticle(e.target.name, e.target.value);

    switch (e.target.name) {
      case "title":
        setArticle({
          title: e.target.value,
        });
        break;
      case "date":
        setArticle({
          date: e.target.value,
        });
        break;
      default:
        break;
    }
  };

  return (
    <>
      <Navbar />

      <div>
        <div className="p-4">
          <h1 className="text-2xl text-red-950 font-bold">Create An Article</h1>
        </div>

        <div className="p-6">
          <label className="block text-left text-2xl font-bold">Title</label>
          <input
            name="title"
            onChange={changeArticle}
            type="text"
            className="p-6 border-2 border-blue-600 w-300 rounded-2xl mt-4"
          />
        </div>

        <div className="p-6">
          <label className="block text-left text-2xl font-bold">Date</label>
          <input
            name="date"
            onChange={changeArticle}
            type="text"
            className="p-6 border-2 border-blue-600 w-300 rounded-2xl mt-4"
          />
        </div>

        <Footer />
      </div>
    </>
  );
}

export default CreateArticle;

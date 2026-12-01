import { useState } from "react";
import Footer from "../../components/footer/Footer";
import Navbar from "../../components/navbar/Navbar";
import Input from "../../components/inputs/Inputs";
import Textarea from "../../components/textArea/TextArea";
import axios from "axios";

function CreateArticle() {
  const [article, setArticle] = useState({
    title: "",
    image: "",
    date: "",
    author: "",
    readingTime: "",
    message: "",
  });

  const [newArticle, setNewArticle] = useState("");

  const changeArticle = (e) => {
    setArticle((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const changeArticleMessage = (e) => {
    setArticle((prevState) => ({
      ...prevState,
      message: e.target.value,
    }));
  };

  const createNewArticle = () => {
    axios.post("http://localhost:8000/articles", {
      id: 9,
      title: article.title,
      image: article.image,
      readingTime: article.readingTime,
      date: article.date,
      author: article.author,
      content: article.message,
    });
  };

  return (
    <>
      <Navbar />

      <div>
        <div className="p-4">
          <h1 className="text-2xl text-red-950 font-bold">Create An Article</h1>
        </div>

        <Input
          label="Title"
          name="title"
          handleChange={changeArticle}
          type="text"
        />
        <Input
          label="Date"
          name="date"
          handleChange={changeArticle}
          type="date"
        />
        <Input
          label="Author"
          name="author"
          handleChange={changeArticle}
          type="text"
        />
        <Input
          label="Reading Time"
          name="readingTime"
          handleChange={changeArticle}
          type="number"
        />

        <Textarea label="Content" handleChange={changeArticleMessage} />

        <div className="text-left p-4">
          <button
            onClick={createNewArticle}
            className="bg-blue-100 text-amber-950 rounded-2xl text-2xl p-2"
          >
            Create Article
          </button>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default CreateArticle;

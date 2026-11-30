import { useState } from "react";
import Footer from "../../components/footer/Footer";
import Navbar from "../../components/navbar/Navbar";
import Input from "../../components/inputs/Inputs";
import Textarea from "../../components/textArea/TextArea";

function CreateArticle() {
  const [article, setArticle] = useState({
    title: "",
    date: "",
    author: "",
    readingTime: "",
  });

  const [newArticle, setNewArticle] = useState("");

  const changeArticle = (e) => {
    setArticle((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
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

        <Textarea />

        <Footer />
      </div>
    </>
  );
}

export default CreateArticle;

import js from "./../../assets/imgs/js.jpg";

function Article(props) {
  return (
    <div className="h-[370px] bg-amber-400 shadow-2xl rounded-2xl">
      <img src={js} />
      <div className="ml-2 p-2">
        <h3 className="text-white text-2xl">{props.article.title}</h3>
        <span className="text-red-800 text-lg">
          {props.article.readingTime}minute read
        </span>
      </div>
    </div>
  );
}

export default Article;

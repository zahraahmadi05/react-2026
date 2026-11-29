import { Link } from "react-router-dom";

function Navbar() {
  let title = "First React Touch";

  return (
    <div className="p-2 text-center border border-gray-400 h-16 flex items-center justify-start gap-10 text-blue-700 text-lg">
      <h3 className="font-bold text-2xl text-red-800">{title}</h3>
      <ul className="flex gap-8 cursor-pointer font-medium">
        <li>
          <Link to="/articles">Articles</Link>
        </li>
        <li>
          <Link to="/newarticles">New Article</Link>
        </li>
        <li>
          <Link to="/about">About React</Link>
        </li>
        <li>
          <Link to="/create-article">Create An Article</Link>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;

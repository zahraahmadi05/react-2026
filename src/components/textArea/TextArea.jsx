function Textarea(props) {
  return (
    <div className="p-6">
      <label className="block text-left text-2xl font-bold">
        {props.label}
      </label>
      <textarea
        onChange={props.handleChange}
        className="w-300 h-[200px] border-2 border-blue-600 rounded-2xl mt-4 text-2xl font-medium text-amber-400"
      ></textarea>
    </div>
  );
}

export default Textarea;

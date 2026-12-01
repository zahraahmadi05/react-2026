function Input(props) {
  return (
    <div className="p-6">
      <label className="block text-left text-2xl font-bold">
        {props.label}
      </label>
      <input
        name={props.name}
        onChange={props.handleChange}
        type={props.type}
        className="p-6 border-2 border-blue-600 w-300 rounded-2xl mt-4 text-2xl font-medium text-amber-400"
      />
    </div>
  );
}

export default Input;

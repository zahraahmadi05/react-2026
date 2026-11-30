function Textarea() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Content</h1>

      <input
        type="text"
        name="content"
        className="p-6 border-2 border-blue-600 w-300 rounded-2xl mt-4 has-[100px]:"
      />
    </div>
  );
}

export default Textarea;

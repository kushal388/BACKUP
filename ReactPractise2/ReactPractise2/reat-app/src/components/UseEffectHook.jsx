import React, { useEffect, useState } from "react";

const UseEffectHook = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 2000);
  }, []);

  // ------
  const [data, setData] = useState(null);
  const [userId, setUserId] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );
        if (!response.ok) throw new Error("Network response is not ok  ");
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error("Fetch Error:", err);
        setData({ err: "Failed to fetch user data." });
      }
    };
    fetchData();
  }, [userId]);

  return (
    <>
      <div className="p-4">
        <h1 className="font-bold text-2xl ">WHAT IS USEEFFECT HOOK?</h1>
        <div className="text-xl text-purple-600">
          <p>
            UseEffect hook in React is used to perform side effects in
            functional component.
          </p>
          <p className="text-orange-500">
            1.UseEffect( ) is called after component renders ex:side effects.
          </p>
          <p className="text-yellow-600">
            2.UseEffect( ) accepts two paramaters: The Effect function and a
            dependency array.
          </p>
          <p className="text-gray-700">
            3.Dependency array means is any dependency value changes,the code
            inside useEffect( ) function will be executed again.
          </p>
          <p className="text-sky-800">
            4.An empty array [ ] indicates that the effect should only run once.
          </p>
        </div>
      </div>

      {/* part-1 */}
      <div className="p-4 ">
        <h1 className="text-2xl font-bold">Example 1:Render Counter </h1>
        <p className="text-xl">
          I have rendered <strong className="text-blue-600">{count}</strong>{" "}
          times!{" "}
        </p>
      </div>

      {/* part-1 */}
      <div className="p-4 ">
        <h1 className="text-2xl font-bold">
          Example 2:Fetching Data from an API{" "}
        </h1>
        <label className="font-bold">User Id:</label>
        <input
          type="number"
          value={userId}
          onChange={(e) => setUserId(Number(e.target.value))}
          className="text-xl font-bold text-orange-600"
        />
        <h2 className="font-bold">User Details:</h2>
        {data ? (
          <pre>
            {JSON.stringify(data, null, 2)}
            {`
This is some preformatted text.
    Indentation and line breaks
are preserved!
`}x
          </pre>
        ) : (
          <p className="text-green-500 text-xl">Loading user data...</p>
        )}
      </div>
    </>
  );
};

export default UseEffectHook;

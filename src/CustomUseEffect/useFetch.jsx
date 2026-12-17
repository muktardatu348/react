import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 useEffect(() => {
  setLoading(true);
setError("");
  const controller = new AbortController();

  fetch(url, {
    signal: controller.signal
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }
      return res.json();
    })
    .then((result) => setData(result))
    .catch((err) => {
      if (err.name !== "AbortError") {
        setError(err.message);
      }
    })
    .finally(() => setLoading(false));

  return () => {
    controller.abort();
  };


}, [url]);

  return { data, loading, error };
}
export default useFetch;

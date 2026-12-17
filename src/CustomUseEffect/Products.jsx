import useFetch from "./useFetch";

function Products() {
  const { data, loading, error } = useFetch(
    "https://fakestoreapi.com/products",
  );
  if (loading) return (<h1>Loading...</h1>);
  if (error) return (<h1>Cant load data</h1>);
  return (
    <div>
      {data.map((product) => {
        return (
          <div key={product.id}>
            <h4>{product.title}</h4>
            <h4>{product.price}</h4>
          </div>
        );
      })}
    </div>
  );
}

export default Products;

import useFetch from "./useFetch";

function Users() {
const { data, loading, error } = useFetch(
  "https://jsonplaceholder.typicode.com/posts"
);
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Users</h1>

      {data.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default Users;
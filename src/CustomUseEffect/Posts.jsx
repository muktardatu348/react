import useFetch from "./useFetch"


function Posts() {
    const {data, loading, error} = useFetch("https://jsonplaceholder.typicode.com/posts");
    if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }


  return (
    <div>
      {
        data.map((user)=>(
            <h1 key={user.id}>
                title: {user.title}
            </h1>
        ))
      }
    </div>
  )
}

export default Posts

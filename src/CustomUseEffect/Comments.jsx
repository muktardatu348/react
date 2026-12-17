import useFetch from "./useFetch"

function Comments() {
    const {data, loading, error} = useFetch("https://jsonplaceholder.typicode.com/comments");
    if(loading){
        return <h1>Loading...</h1>
    }
    if(error){
        return <h1>cant load data</h1>
    }
    
  return (
    <div>
      {
        data.map((comment)=>{
            return(
            <h1 key={comment.id}>
                {comment.name}
            </h1>
        )})
      }
    </div>
    )
  
}

export default Comments

function App() {

  function showStudent(name, event) {
    console.log("Student:", name);
    console.log("Event:", event);
    console.log("Button:", event.target);
  }

  return (
    <button onClick={(event) => showStudent("Muktar", event)}>
      Show Student
    </button>
  );
}

export default App;
import RecipeList from "./components/RecipeList";
import recipes from "./recipes.json";


function App() {
  return (
    <div className="App">
        <RecipeList recipes={recipes}/>
    </div>
  );
}

export default App;

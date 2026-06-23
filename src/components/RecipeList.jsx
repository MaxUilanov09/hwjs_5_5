import styled from "styled-components";
import RecipeItem from "./RecipeItem";

const List = styled.ul`
    list-style: none;
    display: flex;
`

export default function RecipeList({recipes}) {
    return(<List>
        {recipes.map((product, idx) => <RecipeItem key={'recipe_' + idx} product={product}/>)}
    </List>)
}
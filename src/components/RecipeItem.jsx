import styled from 'styled-components';
import RecipeDesc from './RecipeDesc';
import RecipeDifficulty from './RecipeDifficulty';

const Item = styled.li`
    margin: 10px;
`

const Image = styled.img`
    width: 200px;
    height: 200px;
    border-radius: 25px;
    margin: 0 auto;
    padding: 0;
    display: block;
`;

const Title = styled.h4`
    color: black;
    text-align: center;
    margin: 10px auto;
`;

export default function RecipeItem({product}) {
    return(
    <Item>
        <Image src={product.image} alt={product.name}/>
        <Title>{product.name}</Title>
        <RecipeDesc time={product.time} servings={product.servings} calories={product.calories}/>
        <RecipeDifficulty difficulty={product.difficulty}/>
    </Item>
    )
}
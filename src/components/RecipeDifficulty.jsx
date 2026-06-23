import styled from "styled-components";


const DifficultyWrap = styled.div`
    display: flex;
    justify-content: space-around;
    background-color: #FFFFFF;
    margin: 10px auto;
    padding: 5px 20px;
    box-sizing: fit-content;
    max-width: 150px;
    border-radius: 10px;
    flex-wrap: wrap;
`;

const DifficultyText = styled.p`
    font-size: 10px;
    color: #222222;
    background-color: beige;
    margin: 0;
    padding: 6px;
    border-radius: 10px;
`;

const ActiveText = styled(DifficultyText)`
    color: #FFFFFF;
    background-color: #e05959;
`;

const DifficultyTitle = styled.h4`
    color: #000000;
    width: 100%;
    margin: 5px 0;
    padding: 0;
    text-align: center;
`

export default function RecipeDifficulty({difficulty}) {
    if (difficulty === 3) {
        difficulty = 2;
    }
    return(
    <DifficultyWrap>
        <DifficultyTitle>Difficulty</DifficultyTitle>
        {['Easy', 'Medium', 'Hard'].map((text, idx) => idx === difficulty ? <ActiveText>{text}</ActiveText> : <DifficultyText>{text}</DifficultyText>)}
    </DifficultyWrap>
        )
}
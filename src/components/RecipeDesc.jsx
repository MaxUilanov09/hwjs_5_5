import styled from "styled-components";
import { FaChartSimple, FaRegClock, FaChartPie } from 'react-icons/fa6';


const DescWrap = styled.div`
    display: flex;
    justify-content: space-around;
    background-color: #FFFFFF;
    margin: 10px auto;
    padding: 5px 20px;
    box-sizing: fit-content;
    border-radius: 10px;
`;

const DescText = styled.p`
    font-size: 12px;
    color: #222222;
    display: block;
    margin: 3px 4px;
    padding: 0;
`;

export default function RecipeDesc({time, servings, calories}) {
    let descArr = [
        [' time', time, <FaRegClock />],
        [' servings', servings, <FaChartPie />],
        [' calories', calories, <FaChartSimple />]
    ];
    return(<DescWrap>{descArr.map((decsItem, idx) => <DescText key={'desc_' + idx}>{decsItem[2]}{' ' + decsItem[1] + decsItem[0]}</DescText>)}</DescWrap>)
}
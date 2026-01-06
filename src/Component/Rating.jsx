import {IoMdStar} from "react-icons/io"

function Rating({value, max = 5}) {
    return (
        <div style={{ display: "flex", gap: "4px"}}>
            {Array.from({length: max}).map((_, index) => (
                <IoMdStar key={index} color={index < value ? "#f5c518" : "#ccc"} size={20} />
            ))}
        </div>
    );
}

export default Rating;
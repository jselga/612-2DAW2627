import { useState } from "react";

/**
 *
 * @param {{data:string [],onSelect:(element:string)=>void}} props
 * @returns
 */
function List({ data,onSelect }) {
const[index,setIndex]=useState(1);
  const handleClick = (i,element) => {
  setIndex(i)
  onSelect(element)
  };
  return (
    <>
      <ul className="list-group">
        {data.map((el, i) => (
          <li
            onClick={() => handleClick(i,el)}
            key={el}
            className={`list-group-item ${index == i ? 'active':''}`}
          >
            {" "}
            {el}
          </li>
        ))}
      </ul>
    </>
  );
}

export default List;

// import { useState } from "react";
// function Card({ id, image, name, info, price,removeTour }) {
//   const description = `${info.substring(0, 200)}....`;
//   const [readmore, setReadmore] = useState(false);
//   const readmoreHandler = () => {
//     setReadmore(!readmore);
//   };

//   return (
//     <div className="card">
//       <img src={image} className="" alt={name}></img>
//       <div className="tour-info">
//         <div className="tour-details">
//           <h4 className="tour-price">{price}</h4>
//           <h4 className="tour-name">{name}</h4>
//         </div>
//         <div className="description">
//           {description}
//           <span className="read-more" onClick={readmoreHandler}>
//             {readmore ? "show less" : "read more"}
//           </span>
//         </div>
//       </div>

//       <button className="btn-read" onClick={() => removeTour(id)}>
//         Not Interested
//       </button>
//     </div>
//   );
// }
// export default Card;
import { useState } from "react";

function Card({ id, image, name, info, price, removeTour }) {
  const [readmore, setReadmore] = useState(false);
  const description = `${info.substring(0, 200)}....`;

  const readmoreHandler = () => {
    setReadmore(!readmore);
  };

  return (
    <div className="card">
      <img src={image} alt={name} className="image" />
      <div className="tour-info">
        <div className="tour-details">
          <h4 className="tour-price">${price}</h4>
          <h4 className="tour-name">{name}</h4>
        </div>
        <div className="description">
          {readmore ? info : description}
          <span className="read-more" onClick={readmoreHandler}>
            {readmore ? " show less" : " Read More"}
          </span>
        </div>
      </div>

      <button
        className="btn-read"
        onClick={() => removeTour(id)}
      >
        Not Interested
      </button>
    </div>
  );
}

export default Card;

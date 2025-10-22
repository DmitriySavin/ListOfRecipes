import './Card.css';

export const Card = ({ recipes }) => {
  return (
    <>
      {recipes.map((recipe) => (
        <div key={recipe.name} className='card'>
          <img src={recipe.image} alt={recipe.name} className="card-img" />
          <h2 className="card-name">{recipe.name}</h2>
          <ul className="aspects">
            <li className="aspects-item">{recipe.time} </li>
            <li className="aspects-item">{recipe.servings} servings</li>
            <li className="aspects-item">{recipe.calories} calories</li>
          </ul>
          <div className="degree">
            <h3 className="degree-title">Difficulty</h3>
            <div className="degree-wrapper">
              <p className="degree-item">{recipe.difficulty.easy}</p>
              <p className="degree-item">{recipe.difficulty.medium}</p>
              <p className="degree-item">{recipe.difficulty.hard}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

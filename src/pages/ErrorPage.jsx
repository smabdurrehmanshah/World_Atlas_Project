import { NavLink, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();
  console.log(error);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }} className="content-details">
      <h1>Oops! error has been occured</h1>
      <h2 style={{ margin: "20px 0" }}>
        {error.status} - {error.statusText}
      </h2>
      {error && <p>{error.data}</p>}
      <NavLink to="/">
        <button>Go Home</button>
      </NavLink>
    </div>
  );
};

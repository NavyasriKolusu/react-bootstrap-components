import React from "react";

const MyComponent = () => {
  return (
    <div className="container mt-5 text-center">
      <h1 className="mb-3">My First React Component</h1>
      <p className="mb-4">Hello {10 + 8}</p>

      {/* Image Card */}
      <div className="card mx-auto mb-4 shadow" style={{ width: "20rem" }}>
        <img
          src="https://picsum.photos/300/200"
          className="card-img-top"
          alt="Nature"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title">Sample Card</h5>
          <p className="card-text">
            This is a simple Bootstrap card used inside a React functional
            component.
          </p>
          <button className="btn btn-primary">Learn More</button>
        </div>
      </div>

      {/* List Card */}
      <div className="card mx-auto shadow" style={{ width: "20rem" }}>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">First Item</li>
          <li className="list-group-item">Second Item</li>
          <li className="list-group-item">Third Item</li>
        </ul>
      </div>
    </div>
  );
};

export default MyComponent;
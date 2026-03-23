import Header from "../components/Header";

import "./NotFoundPage.css";

const NotFoundPage = ({ cart }) => {
  return (
    <>
      {/* You can choose whatever title and favicon you want. */}
      <title>404 Page Not Found</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

      <Header cart={cart} />

      {/* You can style this message however you want. */}
      <div className="not-found-message">Page not found</div>
    </>
  );
};

export default NotFoundPage;

 import data from "../assets/Layout/data";
import CardUi from "../assets/Layout/CardUi";
const Services = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          {data.map((ele) => {
            return (
              <div className="col-lg-4">
                <CardUi
                  image={ele.image}
                  title={ele.title}
                  para={ele.para}
                />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Services;

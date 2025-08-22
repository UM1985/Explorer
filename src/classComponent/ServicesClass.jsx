import { Component } from "react";
import data from "../assets/Layout/data";
import CardClass from "./CardClass";

class ServicesClass extends Component {
  render() {
    return (
      <>
        <div className="container">
          <div className="row">
            {data.map((ele) => {
              return (
                <div className="col-lg-4">
                  <CardClass image={ele.image} title={ele.title} para={ele.para} />
                </div>
              );
            })}
          </div>
        </div>
      </>
    );
  }
}

export default ServicesClass;

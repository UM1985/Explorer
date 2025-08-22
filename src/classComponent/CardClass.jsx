import { Component } from "react";
import defaultimage from "../assets/download.png"

class CardClass extends Component   {
    render(){
        return(
           <> 
           <div className="card shadow border-0 mt-4 bg-dark" >
               <img src={this.props.image || defaultimage} alt="" style={{ width: "300px", height: "200px", objectFit: "cover" }} className="mx-auto mt-4 "/>
               <div className="card-body text-light">
                   <h3 className="text-light ">{this.props.title || "Dummy Title"}</h3>
                   <p className="text-muted">{this.props.para || "Dummy para"}</p> 
               </div>
           </div>
           </> 
        )
    }
}

export default CardClass
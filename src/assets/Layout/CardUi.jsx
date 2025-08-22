import defaultimage from "../download.png"

const CardUi = (props) => {
  return (
    <>
<div className="card shadow border-0 mt-4 bg-dark" >
    <img src={props.image || defaultimage} alt="" style={{ width: "300px", height: "200px", objectFit: "cover" }} className="mx-auto mt-4 "/>
    <div className="card-body text-light">
        <h3 className="text-light ">{props.title || "Dummy Title"}</h3>
        <p className="text-muted">{props.para || "Dummy para"}</p> 
    </div>
</div>  
    </>
  )
}

export default CardUi